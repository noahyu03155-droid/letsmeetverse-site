// Static language links are authoritative. Keep old bookmarks and localized error pages usable.
(() => {
 const lang=document.documentElement.lang;
 const choices=['en','zh-Hans','zh-Hant','es','ja','ko','ru','fr'];
 const exact=s=>choices.find(l=>l.toLowerCase()===s?.toLowerCase());
 const pick=s=>exact(s)||(/^zh-(tw|hk|mo|hant)/i.test(s)?'zh-Hant':/^zh/i.test(s)?'zh-Hans':exact(s?.split('-')[0]));
 const prefix=l=>l==='en'?'/':'/'+l+'/';
 const url=new URL(location.href);
 const first=url.pathname.split('/')[1];
 const pathLang=exact(first);
 const canonical=document.querySelector('link[rel="canonical"]').getAttribute('href');
 const route=new URL(canonical).pathname.slice(prefix(lang).length);
 const query=pick(url.searchParams.get('lang'));
 let saved;
 try { saved=exact(localStorage.getItem('lmv_lang')); } catch {}
 const next=query || (location.hash==='#zh'?'zh-Hans':route==='404.html'&&url.pathname!==prefix(lang)+route?pathLang||saved||pick(navigator.language):null);
 if(next&&next!==lang){
   url.pathname=prefix(next)+route;
   url.searchParams.delete('lang');
   if(url.hash==='#zh')url.hash='';
   location.replace(url.href);
 }
})();
