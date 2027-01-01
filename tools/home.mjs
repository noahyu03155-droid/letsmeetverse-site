// Front pages for 15 January 2027. Each locale has a complete WORDS entry in home.js.
import {readFileSync} from 'node:fs';
const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
export const homes = {
  en: ['English','EN','en_US'],
  'zh-Hans': ['简体中文','简','zh_CN'],
  'zh-Hant': ['繁體中文','繁','zh_TW'],
  es: ['Español','ES','es_ES'],
  ja: ['日本語','JA','ja_JP'],
  ko: ['한국어','KO','ko_KR'],
  ru: ['Русский','RU','ru_RU'],
  fr: ['Français','FR','fr_FR']
};
const script = read('home.js').replaceAll('\r\n','\n'), from = script.indexOf('const WORDS = '), to = script.indexOf('};\nconst LANG');
if (from<0 || to<0) throw Error('home.js has lost its table of words');
const words = new Function('return '+script.slice(from+14,to+1))();
const page = read('tools/home.html');
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll('\u00a0','&nbsp;');
export function home(lang,{root,canonical,hreflang,languages}) {
 const missing = Object.keys(words.en).filter(k=>!words[lang]?.[k]);
 if (missing.length) throw Error('home.js, '+lang+' lacks '+missing.join(', '));
 const word = key => { if (!words[lang][key]) throw Error('home.js has no word '+key); return esc(words[lang][key]); };
 const [own,short,oglocale] = homes[lang], given = {lang,root,canonical,hreflang,languages,own,short,oglocale,gap:lang.startsWith('zh') || lang==='ja'?'':' '};
 return page
  .replace('<b>11,654 km</b>',()=>'<b>'+new Intl.NumberFormat(lang).format(11654)+' '+word('km')+'</b>')
  .replace(/(<(\w+)[^>]*\sdata-w="(\w+)"[^>]*>)(<\/\2>)/g,(_,open,tag,key,close)=>open+(/class="name"/.test(open)?word(key).replace(/&nbsp;|\u00a0/g,' '):word(key))+close)   // phones put the two words of a big name on two lines
  .replace(/alt="" data-alt="(\w+)"/g,(_,key)=>`alt="${word(key)}" data-alt="${key}"`)
  .replace(/data-label="(\w+)" aria-label=""/g,(_,key)=>`data-label="${key}" aria-label="${word(key)}${key==='language'?' · '+own:''}"`)
  .replace(/\{\{(\w+)\}\}/g,(_,key)=>given[key]??word(key));
}
