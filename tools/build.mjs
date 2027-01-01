// Static Pages build. Run node tools/build.mjs from the website root.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {dirname} from 'node:path';
import {locales,route,labels,ui} from './copy.mjs';
import {forms} from './forms.mjs';
import {extras} from './extras.mjs';
import {validate} from './coverage.mjs';
import {homes,home as newHome} from './home.mjs';   // the front page of 15 January 2027, in the languages it speaks
const read = path => readFileSync(path,'utf8').trim();
const save = (p,value) => {mkdirSync(dirname(p),{recursive:true});writeFileSync(p,value.trim()+'\n')};
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const entries = JSON.parse(read('diary/entries.json'));
const archive = JSON.parse(read('diary/archive.json'));
validate();
const origin='https://letsmeetverse.com';
const routes=['','diary/','login/','early-access/','privacy/','terms/','delete-account/','404.html'];
const og=['en_US','zh_CN','zh_TW','es_ES','ja_JP','ko_KR','ru_RU','fr_FR'];
const icons={
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.3" ry="9.5"/><path d="M3 12h18"/>',
 down:'<path d="M6 9l6 6 6-6"/>',arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
 below:'<path d="M12 4v16m-7-7 7 7 7-7"/>',
 play:'<path fill="currentColor" d="M7 4.8q0-1.2 1.3-.5l12 7q1 .7 0 1.4l-12 7Q7 20.4 7 19.2Z"/>',
 pin:'<path d="M19.5 10c0 5.2-7.5 12-7.5 12S4.5 15.2 4.5 10a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.5"/>',
 next:'<path d="m9 5 7 7-7 7"/>',prev:'<path d="m15 5-7 7 7 7"/>',hamburger:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 close:'<path d="m5 5 14 14M5 19 19 5"/>',check:'<path d="m4 12 5 5L20 6"/>',
 sparkle:'<path stroke="none" fill="currentColor" d="M12 0C13.6 8.4 15.6 10.3 24 12 15.6 13.7 13.6 15.6 12 24 10.4 15.6 8.4 13.7 0 12 8.4 10.3 10.4 8.4 12 0Z"/>'
};
const svg=k=>`<svg aria-hidden="true" class="i i-${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</svg>`;
const assets='/assets/pier/';
const scene = (place, caption='')=>`<figure class="scene" aria-hidden="true">
<picture><source media="(max-width: 680px) and (orientation: portrait)" srcset="/assets/home/places/${place}-tall.webp">
<img src="/assets/home/places/${place}.webp" width="1920" height="1080" fetchpriority="high" alt=""></picture>
${caption?`<figcaption>${svg('pin')}${esc(caption)}</figcaption>`:''}</figure>`;
const topics=['all','buildings','interactions','characters','audio','ui','world','systems'];
const urls=[];
for (const [i,l] of locales.entries()) {
 const t={...ui[l],...forms[l],...extras[l],base:route(l)};
 const root=route(l);
 const date=iso=>`<time datetime="${iso}">${new Intl.DateTimeFormat(l,{dateStyle:'long',timeZone:'UTC'}).format(new Date(iso+'T12:00Z'))}</time>`;
 const account=Object.fromEntries(['busy','signed','created','changed','bad','pierInvite','pierKey','eawait','nametaken','name','failed'].map(k=>[k,t[k]]));
 account.password=t.pwLength;
 const validity={missing:t.missing,name:t.name,password:t.pwLength,checkbox:t.check};
 const brand=`<a class="brand" href="${root}">LetsMeetVerse</a>`;
 const login=`<a class="login" href="${root}login/">${t.login}</a>`;
 const enter=`<a class="button" href="${root}#preregister">${t.join}${svg('arrow')}</a>`;
 const code=`<a class="invite" href="${root}login/#invite">${t.invite}${svg('next')}</a>`;
 const entry=(item,old=false)=>`<article${old?` data-topics="${item.tags.join(' ')}"`:` id="entry-${item.date}"`}${item.portrait?' class="portrait"':''}>${item.portrait?'<div>':''}${date(item.date)}<h2>${esc(item.title[l])}</h2>
${item.body[l].map(p=>`<p>${esc(p)}</p>`).join('\n')}${item.portrait?'</div>':''}
${item.film?`<figure><video preload="none" playsinline controls poster="${item.poster?assets+item.film:'/assets/home/places/'+(item.film==='after-rain'?'mong-kok':'santa-monica')+(item.portrait?'-tall':'')}.webp" src="${assets}${item.film}.mp4" aria-label="${esc(t.preview+' · '+item.title[l])}"></video><figcaption>${t.preview}</figcaption></figure>`:''}</article>`;
 const issueDate=new Intl.DateTimeFormat(l,{month:'short',day:'numeric',timeZone:'UTC'});
 const contents=entries.map(item=>`<a href="#entry-${item.date}" aria-label="${esc(item.title[l])}"><time datetime="${item.date}">${issueDate.format(new Date(item.date+'T12:00Z'))}</time><span>${esc(item.title[l])}</span></a>`).join('\n');
 const diary=`<div class="diary">
<div class="panorama folio">${scene('santa-monica')}<div class="wrap"><h1>${t.diary}</h1><p>${t.introDiary}</p></div></div>
<div class="journal">
<nav class="contents" aria-label="${t.diary}">${contents}
<a href="#archive" class="arch-link">${t.archive}${svg('below')}</a></nav>
<div class="prose">
<section id="entries">${entries.map(item=>entry(item)).join('\n')}</section>
<details id="archive"><summary>${t.archive} · ${archive.length} ${svg('down')}</summary>
<p>${t.history}</p>
<label for="topic">${t.pick}</label> <select id="topic">${t.topics.split(',').map((x,j)=>`<option value="${topics[j]}">${x}</option>`).join('')}</select>
<div id="older">${archive.map(item=>entry(item,true)).join('\n')}</div><p id="empty" hidden>${t.empty}</p></details></div>
</div></div>`;
 const structure=['places','diary','login','early','privacy','terms','delete','lost'];
 for (const [n,path] of routes.entries()) {
   const canonical=origin+root+path;
   const title=n===0?`LetsMeetVerse · ${t.genre}`:`${t[structure[n]]} · LetsMeetVerse`;
   const isLegal=n>=4&&n<=6;
   const policy=isLegal?read(`tools/${path.slice(0,-1)}.${l}.html.inc`):'';
   const desc=[t.tag,t.introDiary,t.instructions,t.opening+' '+t.intro][n] || (isLegal?policy.match(/<p>(.*?)<\/p>/)[1].replace(/<[^>]+>/g,''):t.lostBody);
   const name=t[structure[n]];
   const nav=`<a href="${root}#places"${!n?' aria-current="page"':''}>${t.places}</a><a href="${root}diary/"${n===1?' aria-current="page"':''}>${t.diary}</a><a href="${root}early-access/"${n===3?' aria-current="page"':''}>${t.early}</a>`;
   const hrefs=locales.map((v,j)=>`<link rel="alternate" hreflang="${v}" href="${origin}${route(v)}${path}">`).join('\n');
   const languages=locales.map((v,j)=>`<a data-lang="${v}" href="${route(v)}${path}" hreflang="${v}" lang="${v}" title="${esc(t.langNames.split(',')[j])}"${l===v?' aria-current="true"':''}>${labels[j]}${l===v?svg('check'):''}</a>`).join('\n');
   let body;

   if (n===1) body=diary;
   if (n===2) body=`<div class="account panorama">${scene('mong-kok',t.mk)}<div class="wrap">${read('tools/account.html.inc').replace(/\{\{(\w+)\}\}/g,(_,k)=>esc(t[k])).replace(/\{(terms|privacy)\}/g,(_,k)=>`<a href="${root}${k}/">${esc(t[k])}</a>`)}</div></div>`;
   if (isLegal) body=`<div class="paper">
<article class="prose legal">${policy}</article>
<aside class="editions">
${scene(n===5?'mong-kok':'santa-monica')}
<nav aria-label="${t.nav}">${[4,5,6].map(k=>`<a href="${root}${routes[k]}"${n===k?' aria-current="page"':''}>${t[structure[k]]}${svg(n===k?'sparkle':'next')}</a>`).join('\n')}</nav>
</aside>
</div>`;
   if (n===3 || n===7) body=`<section class="standalone panorama">
${n===7?scene('mong-kok',t.mk):scene('santa-monica',t.sm)}
<div class="wrap"><div class="kicker">${n===7?'404':`<i></i>${t.dev}`}</div><h1>${name}</h1><p>${n===7?t.lostBody:t.opening+' '+t.intro+' '+t.instructions}</p><div class="actions">${n===7?`<a class="button" href="${root}">${t.home}${svg('arrow')}</a>`:enter+code}</div></div></section>`;
   if(n!==7)urls.push(canonical);
   const html=!n?newHome(l,{root,canonical,hreflang:hrefs+`\n<link rel="alternate" hreflang="x-default" href="${origin}/">`,languages:locales.map((v,j)=>`<a data-lang="${v}" href="${route(v)}" hreflang="${v}" lang="${v}"${l===v?' aria-current="true"':''}>${labels[j]}</a>`).join('')}):`<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#121026">
${n===7?'<meta name="robots" content="noindex">':''}
<link rel="canonical" href="${canonical}">
${hrefs}
<link rel="alternate" hreflang="x-default" href="${origin}/${path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="LetsMeetVerse">
<meta property="og:locale" content="${og[i]}">
<meta property="og:url" content="${canonical}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${origin}/assets/home/og.jpg">
<meta property="og:image:alt" content="${t.sm}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${origin}/assets/home/og.jpg">
<meta name="twitter:image:alt" content="${t.sm}">
<link rel="icon" href="/assets/home/icon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/home/icon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/home/icon-180.png">
<link rel="preload" href="/assets/home/fonts/barlow-condensed-latin-800-italic.woff2" as="font" type="font/woff2" crossorigin>
<script src="/assets/pier/site.js"></script>
<link rel="stylesheet" href="/fonts/cjk.css">
<link rel="stylesheet" href="/night.css">
<script type="application/json" id="words">${JSON.stringify(n===2?{lang:l,account,validity}:{lang:l}).replaceAll('<','\\u003c')}</script>
<script defer src="${assets}coast.js"></script>
${n===2?'<script defer src="/assets/pier/account.js"></script>':n===1?'<script defer src="/diary/diary.js"></script>':''}
<script defer src="/hit.js"></script>
</head>
<body class="inside" data-page="${structure[n]}">
<div class="flurry" aria-hidden="true"></div>
<a class="skip" href="#main">${t.main}</a>
<header class="masthead"><div class="wrap bar">${brand}<nav aria-label="${t.nav}">${nav}</nav>
<div class="tools">
<details id="language"><summary aria-label="${t.language} · ${labels[i]}">${svg('globe')}<span class="full">${labels[i]}</span><span class="abbr">${homes[l][1]}</span>${svg('down')}</summary>
<div class="options">${languages}</div></details>
${n===2?`<a class="login" href="${root}#preregister">${t.join}</a>`:login}<details id="menu"><summary aria-label="${t.nav}">${svg('hamburger')}</summary><div class="options">${nav}<a href="${root}login/">${t.login}</a></div></details>
</div></div></header>
<main id="main">${body}</main>
<footer class="wrap">${brand}<div class="links">${nav}<a href="${root}login/">${t.login}</a></div>
<div class="links"><a href="${root}privacy/">${t.privacy}</a><a href="${root}terms/">${t.terms}</a><a href="${root}delete-account/">${t.delete}</a></div>
<small>© 2026 LetsMeetVerse</small></footer>
</body></html>`;
   if (/undefined|\{\{/.test(html)) throw Error(canonical);
   save((root+path+(path.endsWith('/')||!path?'index.html':'')).slice(1),html);
 }
}
save('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u=>`  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>`);
console.log('Built',locales.length*routes.length,'localized pages');
