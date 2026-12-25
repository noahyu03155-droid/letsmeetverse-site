// The front page of 31 December 2026. tools/build.mjs asks for it in the languages below; the others keep the page they have.
// To move a language over: add its words to the table in home.js, its line here, and run node tools/build.mjs.
import {readFileSync} from 'node:fs';
const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
export const homes = {en:['English','EN','en_US'],'zh-Hans':['简体中文','简','zh_CN'],'zh-Hant':['繁體中文','繁','zh_TW']};
const script = read('home.js'), from = script.indexOf('const WORDS = '), to = script.indexOf('};\nconst LANG');
if (from<0 || to<0) throw Error('home.js has lost its table of words');
const words = new Function('return '+script.slice(from+14,to+1))();
const page = read('tools/home.html');
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll('\u00a0','&nbsp;');
export function home(lang,{root,canonical,hreflang,languages}) {
 const missing = Object.keys(words.en).filter(k=>!words[lang]?.[k]);
 if (missing.length) throw Error('home.js, '+lang+' lacks '+missing.join(', '));
 const word = key => { if (!words[lang][key]) throw Error('home.js has no word '+key); return esc(words[lang][key]); };
 const [own,short,oglocale] = homes[lang], given = {lang,root,canonical,hreflang,languages,own,short,oglocale,gap:lang.startsWith('zh')?'':' '};
 return page
  .replace(/(<(\w+)[^>]*\sdata-w="(\w+)"[^>]*>)(<\/\2>)/g,(_,open,tag,key,close)=>open+word(key)+close)
  .replace(/alt="" data-alt="(\w+)"/g,(_,key)=>`alt="${word(key)}" data-alt="${key}"`)
  .replace(/data-label="(\w+)" aria-label=""/g,(_,key)=>`data-label="${key}" aria-label="${word(key)}${key==='language'?' · '+own:''}"`)
  .replace(/\{\{(\w+)\}\}/g,(_,key)=>given[key]??word(key));
}
