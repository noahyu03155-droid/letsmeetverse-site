// Static Pages build. Run node tools/build.mjs from the website root.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {dirname} from 'node:path';
import {locales,route,labels,ui} from './copy.mjs';
import {forms} from './forms.mjs';
import {extras} from './extras.mjs';
import {validate} from './coverage.mjs';
import {homes,home as newHome} from './home.mjs';   // the front page of 31 December 2026, in the languages it speaks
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
const logo='LetsMeet<span>Verse</span>';
const topics=['all','buildings','interactions','characters','audio','ui','world','systems'];
const urls=[];
for (const [i,l] of locales.entries()) {
 const t={...ui[l],...forms[l],...extras[l],base:route(l)};
 const root=route(l);
 const date=iso=>`<time datetime="${iso}">${new Intl.DateTimeFormat(l,{dateStyle:'long',timeZone:'UTC'}).format(new Date(iso+'T12:00Z'))}</time>`;
 const places=[
   [t.sm,[
     ['pier-walk',t.pier,t.shopsText,t.wheelAlt,24],
     ['ocean-avenue',t.ocean,t.oceanText,t.oceanAlt,18],
     ['third',t.street,t.smText,t.thirdAlt,10]
   ]],
   [t.hk,[
     ['rain-walk',t.rain,t.rainText,t.rainAlt,14],
     ['hong-kong',t.mk,t.hkText,t.hkAlt,11]
   ]],
   ['Bellwater',[['bellwater','',t.waterText,t.waterAlt,29]]],
   ['Wonder Island',[['island',t.egg,t.isleText,t.isleAlt,12]]]
 ];
 const slides=[['dusk',t.pier,t.duskAlt],['ocean-avenue',t.ocean,t.oceanAlt],['rain-walk',t.hk,t.rainAlt],['third',t.street,t.thirdAlt],['hong-kong',t.mk,t.hkAlt],['bellwater','Bellwater',t.waterAlt],['island','Wonder Island',t.isleAlt],['day',t.pier,t.smAlt]];
 const account=Object.fromEntries(['busy','signed','created','bad','eacode','eawait','taken','emailtaken','nametaken','username','name','failed'].map(k=>[k,t[k]]));
 account.password=t.pwLength;
 const signup={sending:t.sending,done:t.done,already:t.already,bad:t.invalid,wait:t.eawait,net:t.failed,google:t.provider,n:t.total};
 const validity={missing:t.missing,email:t.invalid,username:t.username,name:t.name,password:t.pwLength,checkbox:t.check};
 const brand=`<a class="brand" href="${root}"><img width="38" height="33" src="${assets}heart.svg" alt=""><b>${logo}</b></a>`;
 const login=`<a class="login" href="${root}login/">${t.login}</a>`;
 const enter=`<a class="button" href="${root}#preregister">${t.join}${svg('arrow')}</a>`;
 const code=`<a class="invite" href="${root}login/#invite">${t.invite}${svg('next')}</a>`;
 const news=entries[0];
 const entry=(item,old=false)=>`<article${old?` data-topics="${item.tags.join(' ')}"`:''}${item.portrait?' class="portrait"':''}>${item.portrait?'<div>':''}${date(item.date)}<h2>${esc(item.title[l])}</h2>
${item.body[l].map(p=>`<p>${esc(p)}</p>`).join('\n')}${item.portrait?'</div>':''}
${item.film?`<figure><video preload="none" playsinline controls poster="${assets}${item.film}.webp" src="${assets}${item.film}.mp4" aria-label="${esc(t.preview+' · '+item.title[l])}"></video><figcaption>${t.preview}</figcaption></figure>`:''}</article>`;
 const card=([name,films])=>{
   const [key,label,body,alt,duration]=films[0];
   const watch=title=>esc([t.play,name,title].filter(Boolean).join(' · '));
   const more=films.slice(1,2).map(([k,title,,description,seconds])=>`<a class="more-film" href="${assets}${k}.mp4" data-more="${k}" aria-label="${watch(title)}">
<img loading="lazy" width="112" height="63" src="${assets}${k}.webp" alt="${esc(description)}">
<strong>${esc(title)}</strong><span>${svg('play')}0:${seconds}</span></a>`).join('');
   return `<article class="card">
<a class="poster" href="${assets}${key}.mp4" data-film="${key}" aria-label="${watch(label)}">
<img src="${assets}${key}.webp" alt="${esc(alt)}" width="800" height="450" loading="lazy">
<span class="timer">${svg('play')}0:${duration}</span>
<h3>${esc(name)}</h3>${label?`<span class="location">${esc(label)}</span>`:''}</a>
<p>${esc(body)}</p>${more}</article>`;
 };
 const home=`<section id="home" class="hero">
<div class="scene"><img id="view" src="${assets}dusk.webp" alt="${t.duskAlt}" width="1280" height="720" fetchpriority="high"></div>
<div class="wrap cover">
 <div class="pitch">
  <div class="kicker"><b></b>${t.genre} <i></i> ${t.dev}</div>
  <h1 dir="ltr">${logo}<span aria-hidden="true" class="stars">${svg('sparkle')}${svg('sparkle')}${svg('sparkle')}</span></h1>
  <p>${t.tag}</p>
  <div class="actions">${enter}<a class="secondary" href="#places">${t.browse}${svg('below')}</a></div>
 </div>
 <div class="controls"><span class="where">${svg('pin')}<span aria-live="polite">${t.pier}</span></span><button data-step="-1" aria-label="${t.prev}">${svg('prev')}</button><button data-step="1" aria-label="${t.next}">${svg('next')}</button></div>
</div></section>
<section class="wrap" id="places"><div class="heading"><h2>${t.section}</h2><span>${svg('sparkle')}${svg('sparkle')}</span><small>${t.preview}</small></div>
<div class="films">${places.map(card).join('\n')}</div></section>
<section class="wrap" id="diary">
<div class="post"><a href="${root}diary/" tabindex="-1" aria-hidden="true"><img loading="lazy" alt="" width="1000" height="562" src="${assets}${news.film||'third'}${news.portrait?'-cover':''}.webp"></a>
<div id="news"><div class="kicker">${t.diary} <i></i> ${date(news.date)}</div><h2>${esc(news.title[l])}</h2><p>${esc(news.body[l][0])}</p><a class="text-link" href="${root}diary/">${t.read}${svg('arrow')}</a></div></div></section>
<section id="preregister" class="prereg"><span id="signup"></span>
<div class="kicker">${svg('sparkle')} ${t.early} ${svg('sparkle')}</div>
<h2>${t.cta}</h2><p>${t.intro}</p>
<form data-prereg method="post" novalidate>
<label class="sr" for="reg-email">${t.email}</label>
<input id="reg-email" type="email" required name="email" placeholder="${t.email}" autocomplete="email" aria-describedby="reg-result">
<button class="button" type="submit">${t.join}${svg('arrow')}</button></form>
<label class="news-opt"><input type="checkbox" data-pr-news> ${t.opt}</label>
<p data-pr-msg id="reg-result" role="status"></p><small data-pr-count hidden></small>${code}</section>
<dialog aria-labelledby="film-title">
<div class="player-head"><div><h2 id="film-title"></h2><span>${t.preview}</span></div><button type="button" autofocus aria-label="${t.close}">${svg('close')}</button></div>
<video playsinline controls preload="none" aria-describedby="film-caption"></video>
<p id="film-caption"></p>
<div id="cuts">${places.map(([name,films])=>films.map(([key,label,description])=>`<button data-cut="${key}" data-place="${esc(name)}" data-description="${esc(description)}" hidden>${esc(label||name)}</button>`).join('')).join('')}</div>
<p id="plan" hidden>${t.coaster}</p>
</dialog>`;
 const diary=`<div class="prose diary"><h1>${t.diary}</h1><p>${t.introDiary}</p>
<section id="entries">${entries.map(item=>entry(item)).join('\n')}</section>
<details id="archive"><summary>${t.archive} · ${archive.length} ${svg('down')}</summary>
<p>${t.history}</p>
<label for="topic">${t.pick}</label> <select id="topic">${t.topics.split(',').map((x,j)=>`<option value="${topics[j]}">${x}</option>`).join('')}</select>
<div id="older">${archive.map(item=>entry(item,true)).join('\n')}</div><p id="empty" hidden>${t.empty}</p></details></div>`;
 const structure=['places','diary','login','early','privacy','terms','delete','lost'];
 for (const [n,path] of routes.entries()) {
   const canonical=origin+root+path;
   const title=n===0?`LetsMeetVerse · ${t.genre}`:`${t[structure[n]]} · LetsMeetVerse`;
   const isLegal=n>=4&&n<=6;
   const policy=isLegal?read(`tools/${path.slice(0,-1)}.${l}.html.inc`):'';
   const desc=[t.tag,t.introDiary,t.instructions,t.intro][n] || (isLegal?policy.match(/<p>(.*?)<\/p>/)[1].replace(/<[^>]+>/g,''):t.lostBody);
   const name=t[structure[n]];
   const nav=`<a href="${root}#places"${!n?' aria-current="page"':''}>${t.places}</a><a href="${root}diary/"${n===1?' aria-current="page"':''}>${t.diary}</a><a href="${root}early-access/"${n===3?' aria-current="page"':''}>${t.early}</a>`;
   const hrefs=locales.map((v,j)=>`<link rel="alternate" hreflang="${v}" href="${origin}${route(v)}${path}">`).join('\n');
   const languages=locales.map((v,j)=>`<a data-lang="${v}" href="${route(v)}${path}" hreflang="${v}"${l===v?' aria-current="true"':''}>${t.langNames.split(',')[j]}${l===v?svg('check'):''}</a>`).join('\n');
   let body;
   if (!n) body=home;
   if (n===1) body=diary;
   if (n===2) body=`<div class="account"><div class="wrap">${read('tools/account.html.inc').replace(/\{\{(\w+)\}\}/g,(_,k)=>esc(t[k]))}</div></div>`;
   if (isLegal) body=`<article class="prose legal">${policy}</article>`;
   if (n===3 || n===7) body=`<section class="standalone"><div class="wrap"><div class="kicker">${n===7?'404':t.dev}</div><h1>${name}</h1><p>${n===7?t.lostBody:t.intro+' '+t.instructions}</p><div class="actions">${n===7?`<a class="button" href="${root}">${t.home}</a>`:enter+code}</div></div></section>`;
   if(n!==7)urls.push(canonical);
   const html=!n&&homes[l]?newHome(l,{root,canonical,hreflang:hrefs+`\n<link rel="alternate" hreflang="x-default" href="${origin}/">`,languages:locales.map((v,j)=>`<a data-lang="${v}" href="${route(v)}" hreflang="${v}" lang="${v}"${l===v?' aria-current="true"':''}>${labels[j]}</a>`).join('')}):`<!doctype html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#100f22">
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
<meta property="og:image" content="${origin}${assets}share.jpg">
<meta property="og:image:alt" content="${t.duskAlt}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${origin}${assets}share.jpg">
<meta name="twitter:image:alt" content="${t.duskAlt}">
<link rel="icon" href="${assets}heart.svg" type="image/svg+xml">
<script src="/assets/pier/site.js"></script>
<link rel="stylesheet" href="/fonts/cjk.css">
<link rel="stylesheet" href="${assets}coast.css${n<2?'?v=1217':''}">
${n===2?'<link rel="stylesheet" href="/login/account.css">':''}
<script type="application/json" id="words">${JSON.stringify(!n?{lang:l,signup,slides}:n===2?{lang:l,account,validity}:{lang:l}).replaceAll('<','\\u003c')}</script>
<script defer src="${assets}coast.js${!n?'?v=1216':''}"></script>
${!n?'<script defer src="/assets/pier/prereg.js"></script>':n===2?'<script defer src="/assets/pier/account.js"></script>':n===1?'<script defer src="/diary/diary.js"></script>':''}
<script defer src="/hit.js"></script>
</head>
<body class="${!n?'landing':'inside'}">
<a class="skip" href="#main">${t.main}</a>
<header><div class="wrap bar">${brand}<nav aria-label="${t.nav}">${nav}</nav>
<div class="tools">
<details id="language"><summary aria-label="${t.language} · ${labels[i]}">${svg('globe')}<span>${labels[i]}</span>${svg('down')}</summary>
<div class="options">${languages}</div></details>
${login}<details id="menu"><summary aria-label="${t.nav}">${svg('hamburger')}</summary><div class="options">${nav}${login}</div></details>
</div></div></header>
<main id="main">${body}</main>
<footer class="wrap">${brand}<div>${nav}${login}</div>
<div><a href="${root}privacy/">${t.privacy}</a><a href="${root}terms/">${t.terms}</a><a href="${root}delete-account/">${t.delete}</a></div>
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
