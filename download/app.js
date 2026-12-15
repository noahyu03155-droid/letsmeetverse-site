import {languages,native,words} from './words.js';

function match(value){
  const v=value?.toLowerCase();
  if(!v)return;
  if(/^zh(?:-|$)/.test(v))return /^zh-(hant|tw|mo|hk)/.test(v)?'zh-Hant':'zh-Hans';
  return languages.find(l=>l===v.split('-')[0]);
}

const picker=document.querySelector('#locale');
const photo=document.querySelector('#scene');
const buttons=document.querySelectorAll('[data-light]');
const url=new URL(location.href);
let preferred;
try{preferred=localStorage.getItem('lmv_lang')}catch{}
let lang=match(url.searchParams.get('lang'))||match(preferred)||match(navigator.language)||'en';
let light='dusk';

function lightMode(value){
  light=value;
  photo.alt=words[lang][light+'Alt'];
  const src='/assets/pier/'+light+'.webp';
  if(photo.getAttribute('src')!==src)photo.src=src;
  for(const button of buttons)button.setAttribute('aria-pressed',String(button.dataset.light===value));
}

function translate(){
  const copy=words[lang];
  document.documentElement.lang=lang;
  document.title=copy.download+' · LetsMeetVerse';
  picker.value=lang;
  picker.setAttribute('aria-label',copy.language);
  document.querySelector('#home').href=lang==='en'?'/':'/'+lang+'/';
  for(const item of document.querySelectorAll('[data-t]'))item.textContent=copy[item.dataset.t];
  const size=new Intl.NumberFormat(lang,{style:'unit',unit:'megabyte',maximumFractionDigits:1});
  for(const item of document.querySelectorAll('[data-bytes]'))item.textContent=size.format(Number(item.dataset.bytes)/1000000);
  lightMode(light);
}

picker.replaceChildren(...languages.map((l,i)=>new Option(native[i],l)));
picker.addEventListener('change',()=>{
  lang=picker.value;
  history.replaceState(null,'',location.pathname+'?lang='+lang);
  translate();
});
for(const button of buttons)button.onclick=()=>lightMode(button.dataset.light);
translate();
