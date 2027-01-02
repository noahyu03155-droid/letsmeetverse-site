import {readFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {locales,ui,labels} from './copy.mjs';
import {forms} from './forms.mjs';
import {extras} from './extras.mjs';
import assert from 'node:assert/strict';
export const names = [
 'Citrus Moon','Ember Kernel','Cloud Drift',
 'Brine & Bread','Tidelark','Kite Arcade','Surf Club','Ocean Avenue',
 'Heron & Ember','Ga La Uncle',
 'LetsMeetVerse','Santa Monica','Hong Kong','Seabreeze Pier','Third Street','Mong Kok','Bellwater','Wonder Island','Bluff Park','Pearl Carousel','Finwake','Four Corners','LA Coin','Coastline Studios','Palm Fortune','Lucky Palms','Palm Motors','Home Shop','Jiwoo','Marcus','Lupe','Hank','Kiran','Layla','Keoni','Imani','Sungmin','Roxy','Nora Karaoke','Star Karaoke','Mirador','Form Space','Level Up Arcade','Side B Records','Curb Skate Supply','Sol Citrus','Side A Records','Stem & Story','Shift Cycle Works','Wilshire','Marquee','Coastline','Foundry','Silverwave Hall','Central Commons Market','Ironcourt','Jade Clock'
];
// Hosting, sign-in providers, platform names and addresses may appear only in policy notices.
export const disclosures = ['Google','Apple','Railway','GitHub Pages','iOS','Android','letsmeetverse.com','hello@letsmeetverse.com'];
const root=new URL('../',import.meta.url);
const read=path=>readFileSync(new URL(path,root),'utf8');
const value=s=>typeof s==='string'&&s.trim()!=='' && !/undefined|\{\{|\uFFFD/.test(s);
export function dictionary(l){
 const out={...ui[l],...forms[l],...extras[l],selfName:labels[locales.indexOf(l)]};
 for(const multi of ['langNames','topics']){
  const parts=out[multi].split(',');
  assert.equal(parts.length,8);
  parts.forEach((v,i)=>out[multi+'.'+i]=v);
 }
 for(const p of ['privacy','terms','delete-account']){
  const html=read('tools/'+p+'.'+l+'.html.inc');
  for(const [i,[,tag,inner]] of Array.from(html.matchAll(/<(h1|h2|p|li)\b[^>]*>(.*?)<\/\1>/g)).entries()){
   out[p+'.'+i+'.'+tag]=inner.replace(/<[^>]+>/g,'').trim();
  }
 }
 for(const file of ['entries','archive']){
  const entries=JSON.parse(read('diary/'+file+'.json'));
  assert(entries.length>0);
  for(const [i,item] of entries.entries()){
   const k=file+'.'+i;
   if(i)assert(item.date<=entries[i-1].date && (file==='archive'||item.date!==entries[i-1].date),k+' date');
   assert.equal(new Date(item.date).toISOString().split('T')[0],item.date);
   assert(item.body[l]?.length && Array.isArray(item.body[l]) && item.body[l].every(value),k+' '+l+' body');
   out[k+'.title']=item.title[l];
   out[k+'.body']=item.body[l].join('\n');
   if(item.film){
    assert(/^[a-z0-9-]+$/.test(item.film));
    if(item.portrait)assert(existsSync(new URL('assets/pier/'+item.film+'-cover.webp',root)),k+' landscape cover');
    for(const ext of ['mp4','webp'])assert(existsSync(new URL('assets/pier/'+item.film+'.'+ext,root)),k+' media');
   }
  }
 }
 return out;
}
export function validate(){
 const en=dictionary('en'), rows=[];
 for(const lang of locales){
   const localized=dictionary(lang);
   assert.deepEqual(Object.keys(localized).sort(),Object.keys(en).sort(),lang+' keys');
   const allowed=[];
   for(const [key,v] of Object.entries(localized)){
     assert(value(v),lang+' '+key+' empty');
     if(lang!=='en' && v.trim().normalize()===en[key].trim().normalize()){
       const contact=/^(privacy|terms)\./.test(key) && v==='hello@letsmeetverse.com';
       assert(names.includes(v)||contact,lang+' '+key+' identical: '+v);
       allowed.push([key,v]);
     }
   }
   rows.push({lang,keys:Object.keys(localized).length,missing:0,empty:0,unapprovedCopies:0,allowed,coverage:'100%'});
 }
 return rows;
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(JSON.stringify(validate(),null,2));
