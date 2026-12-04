// Run from the evidence checkout. Only read-only requests reach the account service.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { createHash } = require('node:crypto');
const { chromium } = require('playwright-core');
const apex = 'https://letsmeetverse.com', www = 'https://www.letsmeetverse.com', api = 'https://play.letsmeetverse.com';
const evidence = 'docs/review/neon-live-1204';
fs.mkdirSync(evidence, { recursive: true });
const sums = data => createHash('sha256').update(data).digest('hex');

async function check() {
  for (const origin of [apex, www]) {
    for (const [path, local] of [['/', 'index.html'], ['/login/', 'login/index.html']]) {
      const res = await fetch(origin + path + '?rev=16251441', {signal:AbortSignal.timeout(20000)});
      assert.equal(res.status, 200, origin + path);
      assert.ok([apex,www].includes(new URL(res.url).origin));
      assert.equal(sums(Buffer.from(await res.arrayBuffer())), sums(fs.readFileSync(local)), origin + path);
      console.log(origin + path, 'matches staged HTML;', res.url);
    }
    for (const endpoint of ['/api/prereg','/api/register','/api/login']) {
      const res = await fetch(api + endpoint,{method:'OPTIONS',headers:{Origin:origin,
        'Access-Control-Request-Method':'POST','Access-Control-Request-Headers':'content-type'}});
      assert.ok(res.ok);
      assert.equal(res.headers.get('access-control-allow-origin'),origin);
      assert.match(res.headers.get('access-control-allow-methods'),/POST/i);
      assert.match(res.headers.get('access-control-allow-headers'),/content-type/i);
      console.log(endpoint,'accepts the website origin',origin);
    }
  }
  const health = await fetch(api + '/healthz');
  assert.ok(health.ok && (await health.json()).ok);
  const game = await fetch(api + '/');
  assert.ok(game.ok && /<html|<!doctype html/i.test(await game.text()));
  const chrome = await chromium.launch({executablePath:process.env.CHROME_BIN || '/usr/bin/google-chrome',headless:true});
  try {
    for (const [width,height] of [[1440,900],[390,844]]) {
      const ctx = await chrome.newContext({viewport:{width,height},deviceScaleFactor:1,isMobile:width===390,
        hasTouch:width===390,locale:'en-US',reducedMotion:'reduce'});
      const page = await ctx.newPage();
      const seen = [];
      await ctx.route('**/*',async route => {
        const req=route.request(), target=new URL(req.url());
        if(req.method()==='POST') {
          if(target.origin===api && ['/api/prereg','/api/register'].includes(target.pathname)) {
            seen.push({path:target.pathname,body:req.postDataJSON()});
          }
          await route.abort(); return;
        }
        await route.continue();
      });
      for(const [view,path] of [['home','/'],['login','/login/']]) {
        const res=await page.goto(apex+path,{waitUntil:'load'});
        assert.equal(res.status(),200);
        assert.equal(sums(await res.body()),sums(fs.readFileSync(view==='home'?'index.html':'login/index.html')));
        await page.evaluate(async()=>{await document.fonts.ready;await Promise.all(Array.from(document.images,i=>i.decode()))});
        assert.equal(await page.evaluate(()=>innerWidth===document.documentElement.scrollWidth),true);
        assert.equal(await page.locator('a[href*="play.letsmeetverse.com"], a[href*="/archive/"]').count(),0);
        await page.screenshot({path:evidence+'/'+view+'-'+width+'.png',animations:'disabled'});
        if(view==='home' && width===1440) {
          const cfg=await page.evaluate(async root=>{const r=await fetch(root+'/api/prereg/config');return {ok:r.ok,countType:typeof (await r.json()).n}},api);
          assert.deepEqual(cfg,{ok:true,countType:'number'});
          await page.locator('#reg-email').fill('release-check@example.invalid');
          await page.locator('[data-prereg] button').click();
          await page.waitForFunction(()=>!document.querySelector('[data-prereg] button').disabled);
          assert.ok(seen.some(r=>r.path==='/api/prereg' && r.body.email==='release-check@example.invalid' && r.body.src==='site'));
        }
      }
      if(width===1440) {
        await page.goto(apex+'/login/#invite');
        const form=page.locator('form[data-account=invite]');
        await form.locator('#register-code').fill('review-only');
        await form.locator('#register-email').fill('release-check@example.invalid');
        await form.locator('[type=checkbox]').check();
        await form.locator('[type=submit]').click();
        await form.locator('#register-user').fill('review_only');
        await form.locator('#register-name').fill('Review');
        await form.locator('#register-password').fill('review-only-password');
        await form.locator('[type=submit]').click();
        await page.waitForFunction(()=>!document.querySelector('form[data-account=invite] [type=submit]').disabled);
        assert.ok(seen.some(r=>r.path==='/api/register' && r.body.code==='review-only' && r.body.email==='release-check@example.invalid'));
      }
      await ctx.close();
    }
  } finally { await chrome.close(); }
  console.log('Verified public pages, all four production screenshots, list configuration and form destinations; test form writes intercepted.');
}
check().catch(e=>{console.error(e);process.exitCode=1});
