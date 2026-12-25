// Local Chromium only. No live accounts, registration or analytics calls.
const fs=require('node:fs'), path=require('node:path'), lab=require('./lab.cjs');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
const out=path.resolve(process.argv[2] || '../review-'+Date.now());
const routes=['','diary/','login/','early-access/','privacy/','terms/','delete-account/','404.html'];
const views=[['desktop',1440,900],['phone',390,844]];
const write=(file,data)=>fs.writeFileSync(path.join(out,file),JSON.stringify(data,null,2)+'\n',{flag:'wx'});
const normalize=s=>s.normalize('NFKC').replace(/\s+/g,' ').trim();
const sentences=s=>s.split(/[\n.!?]+/).map(x=>normalize(x).toLowerCase()).filter(x=>x.match(/[a-z]+/g)?.length>=3);
const localFile=p=>path.join(root,p,p.endsWith('/')?'index.html':'');
const flags=[], rows=[];
const cache=new Map();
function checkLink(url,flag){
 const u=new URL(url);
 if(u.protocol==='mailto:')return;
 const file=localFile(u.pathname);
 if(!fs.existsSync(file))return flag('broken link '+u.pathname);
 if(!u.hash)return;
 if(/\/login\/$/.test(u.pathname)&&['#invite','#login'].includes(u.hash))return;
 if(!cache.has(file))cache.set(file,fs.readFileSync(file,'utf8'));
 if(!cache.get(file).includes('id="'+u.hash.slice(1)+'"'))flag('missing anchor '+u.pathname+u.hash);
}
async function snapshot(){
 const list=s=>[...document.querySelectorAll(s)];
 if(document.querySelector('#archive'))document.querySelector('#archive').open=true;
 for(const i of document.images)i.loading='eager';
 await Promise.all([...document.images].map(i=>i.decode()));
 await document.fonts.ready;
 const strings=[document.title,document.body.innerText];
 for(const e of list('body *:not(script,style,svg)')){
   for(const a of ['title','placeholder','aria-label','alt','data-description','data-place'])if(e.getAttribute(a))strings.push(e.getAttribute(a));
   const wordmark=e.closest('a.brand b,.hero h1');
   if(wordmark)strings.push(wordmark.textContent);
   else for(const n of e.childNodes)if(n.nodeType===3&&n.textContent.trim())strings.push(n.textContent);
 }
 for(const m of list('meta'))if(/(^|:)(title|description|alt|site_name)$/.test(m.name||m.getAttribute('property')))strings.push(m.content);
 const {signup,slides,account,validity}=JSON.parse(document.querySelector('#words').textContent);
 for(const v of [signup,account,validity])if(v)strings.push(...Object.values(v));
 if(slides)for(const slide of slides)strings.push(...slide.slice(1));
 const links=list('a[href],script[src],img[src],video[src],link[href]').map(a=>a.href||a.src);
 const alts=Object.fromEntries(list('link[rel=alternate]').map(a=>[a.hreflang,a.href]));
 const menu=Object.fromEntries(list('a[data-lang]').map(a=>[a.dataset.lang,a.pathname]));
 const canonical=document.querySelector('link[rel=canonical]').href;
 const og=key=>document.querySelector('meta[property="og:'+key+'"]').content;
 const tw=key=>document.querySelector('meta[name="twitter:'+key+'"]').content;
 const meta=og('url')===canonical&&[og,tw].every(f=>f('title')===document.title&&f('image:alt')&&f('description')===document.querySelector('meta[name=description]').content);
 const clipped=list('.bar,.bar>a,.tools,.actions,.card,.pitch,.panel,button,.invite,footer').some(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+2);
 return {strings:[...new Set(strings)],links,alts,canonical,menu,meta,lang:document.documentElement.lang,clipped,
   width:document.documentElement.scrollWidth,cards:list('[data-film]').length,archive:list('#older article').length,
   analytics:!!document.querySelector('script[src="/hit.js"]')};
}
async function inspectFonts(cdp,selector){
 const {root}=await cdp.send('DOM.getDocument');
 const {nodeId}=await cdp.send('DOM.querySelector',{nodeId:root.nodeId,selector});
 const {fonts}=await cdp.send('CSS.getPlatformFontsForNode',{nodeId});
 return fonts.map(({familyName,glyphCount,isCustomFont})=>({familyName,glyphCount,isCustomFont}));
}
lab(async(make,base,browser)=>{
 const {validate,dictionary,names,disclosures}=await import('./coverage.mjs');
 const {locales,route}=await import('./copy.mjs');
 const {homes}=await import('./home.mjs');
 const expectedArchive=JSON.parse(fs.readFileSync(path.join(root,'diary/archive.json'))).length;
 fs.mkdirSync(out);
 write('coverage.json',validate());
 const fonts=JSON.parse(execFileSync(process.env.PYTHON||'python',['-B',path.join(__dirname,'fonts.py')],{encoding:'utf8'}));
 write('fonts.json',fonts);
 const en=new Set(Object.values(dictionary('en')).flatMap(sentences));
 for(const [surface,width,height] of views){
  const {ctx,page,errors,go}=await make(width,height);
  const cdp=await ctx.newCDPSession(page);
  await cdp.send('DOM.enable');await cdp.send('CSS.enable');
  let videos=0;
  page.on('request',req=>{if(req.url().includes('.mp4'))videos++});
  for(const lang of locales){
   for(const routeName of routes){
    if(!routeName&&homes[lang])continue;   // the new front page has its own test, tools/home-check.cjs
    const url=route(lang)+routeName;
    const start=flags.length;
    const flag=reason=>flags.push({surface,url,reason});
    videos=0;
    await go(url);
    const s=await page.evaluate(snapshot);
    if(s.width>width||s.clipped)flag('overflow or clipping '+s.width);
    if(s.lang!==lang||!s.analytics||!s.meta||s.canonical!=='https://letsmeetverse.com'+url)flag('head or language');
    for(const v of [...locales,'x-default']){
     const target=route(v==='x-default'?'en':v)+routeName;
     if(s.alts[v]!=='https://letsmeetverse.com'+target||(v!=='x-default'&&s.menu[v]!==target))flag('language link '+v);
    }
    s.links.forEach(h=>checkLink(h,flag));
    if(videos)flag('video fetched before playback');
    const policy=['privacy/','terms/','delete-account/'].includes(routeName);
    const allowed=[...names,...(policy?disclosures:[])].sort((a,b)=>b.length-a.length);
    let face;
    if(!routeName){
     if(s.cards!==4)flag('place count');
     face=await inspectFonts(cdp,'.pitch p');
     const regional={'zh-Hans':'SC','zh-Hant':'TC',ja:'JP',ko:'KR'}[lang];
     if(!face.length||face.some(f=>!f.isCustomFont||/LastResort|fallback/i.test(f.familyName))||
        (regional&&!face.some(f=>f.familyName.includes(regional))))flag('webfont '+JSON.stringify(face));
     await page.screenshot({fullPage:true,type:'jpeg',quality:93,path:path.join(out,'home-'+lang+'-'+surface+'.jpg')});
     await page.locator('form[data-prereg]').evaluate(f=>f.requestSubmit());
     if(!await page.locator('#reg-result').innerText())flag('missing e-mail validation');
     await page.locator('#language summary').click();
     const box=await page.locator('#language .options').boundingBox();
     if(!box||box.x<0||box.x+box.width>width+1)flag('switcher outside viewport');
     await page.keyboard.press('Escape');
    }
    if(routeName==='diary/'&&s.archive!==expectedArchive)flag('archive');
    if(routeName==='login/'){
     for(const id of ['login','invite']){
      await page.locator('#tab-'+id).click();
      await page.locator('[data-account="'+id+'"]').evaluate(f=>f.requestSubmit());
      if(!await page.locator('#account-status').innerText())flag('account validation '+id);
      s.strings.push(await page.locator('main').innerText());
     }
    }
    const found=new Set();
    for(let value of s.strings){
     if(!value)continue;
     if(/\bundefined\b|\bNaN\b|\{\{|\uFFFD|\u25A1/.test(value)||/santa\s+monica\s+date\s+night/i.test(value))found.add('invalid '+value.slice(0,80));
     if(lang==='en'){sentences(value).forEach(x=>en.add(x));continue}
     if(['fr','es'].includes(lang)){
      for(const sentence of sentences(value)){
       if(en.has(sentence)||/\b(the|this|these|that|with|your|you|our|they|when|their|from|about|which|where|please|will|would|are|and|sign up|log in|find out|read more|try again|learn more)\b/i.test(sentence))found.add('English? '+sentence.slice(0,125));
      }
     }else{
      let t=normalize(value).replace(/LetsMeet\s*Verse/g,'LetsMeetVerse');
      for(const name of allowed)t=t.replaceAll(name,'');
      for(const word of t.match(/[A-Za-z]+/g)||[])found.add('Latin '+word);
     }
    }
    found.forEach(flag);
    errors.splice(0).forEach(flag);
    rows.push({surface,url,lang,strings:s.strings.length,links:s.links.length,face,flags:flags.length-start});
   }
   console.log(surface,lang,'running flag count',flags.length);
  }
  await ctx.close();
 }
 write('scan.json',{browser:browser.version(),views,pages:rows.length,flags,flagCount:flags.length,allowList:names,policyOnly:disclosures,
  checks:['body.innerText, expanded archive, menus, dialog and hidden states','text nodes, descriptions, social tags, alt, aria, form messages','Latin runs on zh-Hans, zh-Hant, ja, ko, ru','English source sentences and common English markers on es, fr','canonical, alternate, assets, internal links, anchors, analytics script, layout, font faces, idle videos'],rows});
 console.log(rows.length,'renders',flags.length,'flags',flags.slice(0,10));
 if(flags.length)process.exitCode=1;
}).catch(e=>{console.error(e);process.exitCode=1});
