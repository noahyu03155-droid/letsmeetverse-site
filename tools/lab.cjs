const {chromium}=require('playwright'), path=require('path'), fs=require('fs'), http=require('http');
const root=path.resolve(__dirname,'..');
module.exports=async function lab(test){
 const server = http.createServer((req,res)=>{
  let url=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
  let file=path.join(root,url);
  if(url.endsWith('/')) file=path.join(file,'index.html')
  const reject=()=>{res.writeHead(404);res.end()}
  if(!file.startsWith(root+path.sep)||url.includes('/.')||!fs.existsSync(file))return reject()
  const stats=fs.statSync(file);
  if(stats.isDirectory()){res.writeHead(301,{'Location':url+'/'});res.end();return}
  let size=stats.size;
  const mime={'.js':'text/javascript; charset=utf-8','.css':'text/css','.json':'application/json','.html':'text/html; charset=utf-8','.woff2':'font/woff2','.jpg':'image/jpeg','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.mp4':'video/mp4'}[path.extname(file)]
  let hdr={'Accept-Ranges':'bytes','Content-Type':mime || 'application/octet-stream','Cache-Control':'no-store'}
  let range=req.headers.range && req.headers.range.match(/bytes=(\d+)-(\d*)/);
  const start=range?Number(range[1]):0,end=range&&range[2]?Math.min(+range[2],size-1):size-1;
  hdr['Content-Length']=end-start+1;
  if(range)hdr['Content-Range']='bytes '+start+'-'+end+'/'+size;
  res.writeHead(range?206:200,hdr);
  let stream=fs.createReadStream(file,{start,end});
  stream.pipe(res);res.on('close',()=>stream.destroy())
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const base='http://127.0.0.1:'+server.address().port;
 let browser;
 try{
 const chrome=process.env.CHROME_PATH||'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
 browser=await chromium.launch({executablePath:fs.existsSync(chrome)?chrome:undefined,headless:true,args:['--disable-background-networking','--disable-extensions']});
 const make=async(width,height,options={})=>{
  const ctx=await browser.newContext({viewport:{width,height},locale:'en-US',isMobile:width<600,hasTouch:width<600,...options});
  const errors=[],requests=[];
  await ctx.route('**/*',async r=>{
   const url=r.request().url();
   if(url.startsWith(base+'/'))return r.continue();
   requests.push([url,r.request().method()]);
   if(url==='https://play.letsmeetverse.com/api/prereg/config')return r.fulfill({json:{n:0},headers:{'Access-Control-Allow-Origin':'*'}});
   errors.push('unexpected '+url);return r.abort();
  })
  let page=await ctx.newPage()
  page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
  page.setDefaultTimeout(5500)
  const go=async(url='/')=>{await page.goto(base+url);await page.evaluate(()=>document.fonts.ready)};
  return {ctx,page,errors,requests,go};
 };
 await test(make,base,browser);
 }finally{if(browser)await browser.close();server.close()}
};
