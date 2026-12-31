/* Six original 2:1 repository cards. No network requests or live Github updates.
   Run with Node, playwright and macOS PingFang/Helvetica fonts. Set BROWSER_CHANNEL
   to a Chrome channel if the downloaded Chromium is unavailable. */
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'../..');
const directory=path.join(root,'assets/social');
const data=JSON.parse(fs.readFileSync(path.join(root,'docs/profile-display.json'),'utf8'));
const g18=JSON.parse(fs.readFileSync(path.join(root,'docs/decisions/g18.json'),'utf8'));
const vermilion='#e13a14',ink='#1b1d1b',faint='#d2cec3',paper='#f5f2e9',quiet='#68685f';
const line=(x,y,u,v,c=faint,w=1)=>'<path d="M'+x+' '+y+' L'+u+' '+v+'" stroke="'+c+'" stroke-width="'+w+'" fill="none"/>';
const type=(x,y,s,size=20,c=quiet,anchor='start',weight=500,f='Menlo, monospace')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" font-family="'+f+'" font-size="'+size+'" font-weight="'+weight+'" fill="'+c+'">'+s+'</text>';
const sans=(x,y,s,size,c,anchor,weight=650)=>type(x,y,s,size,c,anchor,weight,'Helvetica Neue, Arial, PingFang SC, sans-serif');
const circle=(x,y,r=7,c=ink,b=paper,sw=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+b+'" stroke-width="'+sw+'"/>';
const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
const draw=n=>fn=>Array.from({length:n},(_,i)=>fn(i)).join('');
function evalGraph(){
 const x=[65,267,469],ys=g18.runs.map(v=>267-66*(v-1));
 const edge=(i)=>x.map((u,k)=>(u+i*1.5*(k-1))+','+(ys[k]+i*1.7)).join(' ');
 return draw(4)(i=>line(0,69+66*i,534,69+66*i))+
 draw(22)(i=>'<polyline points="'+edge(i)+'" stroke="'+vermilion+'" stroke-width="'+(i?1.7:7)+'" opacity="'+(1-i/30)+'" fill="none"/>')+
 x.map((u,k)=>circle(u,ys[k],k===1?13:10,k===1?vermilion:ink)+sans(u,ys[k]-21,g18.runs[k],60,k===1?vermilion:ink,'middle',750)).join('')+
 type(0,347,'G18   /   COHERENCE',19)+type(534,347,'OUT OF 5',19,ink,'end');
}
function trace(){
 let part='';
 for(const [i,y] of [87,231].entries()){
  part+=type(0,y-43,i?'02  /  RECOVERY':'01  /  DIRECT',18)+line(0,y,534,y)+line(15,y,169,y,ink,5)+circle(15,y,10)+circle(169,y,12,vermilion);
  if(i)part+=line(186,y,496,y,vermilion,5)+circle(347,y,9,ink)+circle(501,y,15,ink)+type(347,y+40,'ID',18,ink,'middle');
  else part+=draw(21)(j=>line(190+14*j,y,196+14*j,y,quiet,2))+circle(501,y,15,paper,ink,3)+sans(501,y+7,'?',22,ink,'middle');
  part+=type(0,y+40,'WRITE',18,ink)+type(169,y+40,'TIMEOUT',18,vermilion,'middle')+type(534,y+40,i?'VERIFIED':'UNKNOWN',18,ink,'end');
 }
 return part+type(0,347,'T102   /   SCRIPTED REPLAY',19)+type(534,347,'1 WRITE EACH',19,ink,'end');
}
function margin(){
 const z=155;
 return line(0,z,534,z,ink,2)+type(9,z-13,'0',20,ink)+rect(88,67,138,88,ink)+rect(315,z,138,112,vermilion)+sans(157,48,'+0.44',52,ink,'middle')+sans(384,314,'−0.56',52,vermilion,'middle')+
 type(157,z+32,'BASE',17,quiet,'middle')+type(384,z-16,'+¥0.01 EACH',17,ink,'middle')+type(0,347,'Δ GROSS PROFIT   /   CNY',18)+type(534,347,'100 ORDERS',18,ink,'end');
}
function growth(){
 const a=395;
 return type(0,29,'OBSERVED',17,quiet)+sans(-4,113,'p = 0.0492',86,ink,'start',700)+
 draw(49)(i=>line(16+i*10.3,182,16+i*10.3,182+(i%8===0?37:17),ink,i%8?1:2))+
 line(16,182,511,182,ink,2)+line(a,158,a,238,vermilion,6)+circle(a,182,10,vermilion)+
 type(16,259,'0.04',18,quiet)+type(428,259,'0.05',18,ink,'middle')+line(428,168,428,230,ink,3)+
 rect(0,299,132,56,vermilion)+type(66,337,'HOLD',27,paper,'middle',700)+type(534,337,'CHECK THE GUARDRAILS',19,ink,'end');
}
function sources(){
 return draw(6)(i=>{
  const x=11+i*43,y=34+i*21;
  return '<g transform="translate('+x+' '+y+') rotate('+(i-2)*3+' 100 90)">'+rect(0,0,171,182,paper)+'<rect x="0" y="0" width="171" height="182" fill="'+(i===5?vermilion:paper)+'" stroke="'+(i===5?vermilion:ink)+'" stroke-width="2"/>'+type(16,33,'0'+(6-i),20,i===5?paper:ink)+draw(5)(k=>line(16,76+17*k,k===4?110:150,76+17*k,i===5?paper:ink,2))+'</g>';
 })+type(539,91,'6 → 1',32,vermilion,'end',700)+type(534,214,'?',118,ink,'end',650)+type(0,347,'ONE SOURCE LEFT',19)+type(534,347,'INSUFFICIENT',19,ink,'end');
}
function filing(){
 return type(0,25,'F05  /  ORIGINAL',18)+sans(0,102,'1.2 亿',76,ink)+line(0,130,534,130)+type(0,170,'SUMMARY',18)+sans(0,250,'12 亿',76,vermilion)+
 draw(10)(i=>rect(303+(i%5)*41,Math.floor(i/5)*40+175,34,34,vermilion))+rect(303,55,34,34,ink)+
 type(0,347,'FICTIONAL FILING',19)+type(534,347,'10×',33,ink,'end',700);
}
const covers=[
 ['llm-output-eval','Eval Lab','同一篇日记，为什么第二次只得了 1 分？','Model evaluation','历史评分',evalGraph],
 ['AndyZhang666666.github.io','Agent &amp; RAG','工单超时，还能跟客户说写好了吗？','Agent recovery','工单回放',trace],
 ['bundle-lab','Bundle Lab','每单多花一分钱，套餐还赚钱吗？','Pricing','模拟订单',margin],
 ['growth-experiment-lab','Growth Lab','p 值已经小于 0.05，为什么还要等？','A/B testing','合成实验',growth],
 ['grounded-choice','Grounded Choice','只剩一份经验，还能推荐这台扫地机吗？','Decision support','模拟材料',sources],
 ['filing-eval','Filing Eval','少了一个小数点，还是少了两票反对？','Fact checking','虚构公告',filing]
];
function html(i){
 const [,title,q,category,tag,drawGraph]=covers[i];
 const loc=q.indexOf('，')+1;
 return '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><style>*{box-sizing:border-box}body{width:1280px;height:640px;background:'+paper+';margin:0;color:'+ink+';font-family:"Helvetica Neue",Arial,"PingFang SC",sans-serif;padding:72px}.rail{display:flex;justify-content:space-between;align-items:center;font:500 20px Menlo,monospace;letter-spacing:.02em}.rail b{font:700 23px "Helvetica Neue",Arial;letter-spacing:-.03em}.rail.top{padding-bottom:21px;border-bottom:2px solid}.logo{width:37px;height:20px;display:inline-block;background:linear-gradient(90deg,'+vermilion+' 0 19%,transparent 19% 28%,'+vermilion+' 28% 47%,transparent 47% 56%,'+vermilion+' 56% 75%,transparent 75%);transform:skewX(-21deg);margin:0 5px 0 4px}.main{height:399px;display:grid;grid-template-columns:575px 1fr;gap:27px;align-items:center}svg{width:534px;overflow:visible}.rail.low{border-top:1px solid '+ink+';padding-top:20px;font-size:18px}.label{font:600 16px Menlo,monospace;letter-spacing:.1em;text-transform:uppercase;color:#aa310f}h1{font-size:'+(i===4?65:76)+'px;letter-spacing:-.058em;font-weight:720;margin:18px 0 21px;line-height:1.08;white-space:nowrap}p{font-size:34px;margin:0;line-height:1.46;letter-spacing:-.035em;font-weight:520}.rail small{font-size:18px;color:'+quiet+'}</style><div class="rail top"><b><i class="logo"></i>Andy Zhang</b><span>PRODUCT STUDIES &nbsp; / &nbsp; 0'+(i+1)+'</span></div><div class="main"><section><div class="label">'+category+'</div><h1>'+title+'</h1><p>'+q.slice(0,loc)+'<br>'+q.slice(loc)+'</p></section><svg viewBox="0 0 534 366" xmlns="http://www.w3.org/2000/svg">'+drawGraph()+'</svg></div><div class="rail low"><span>github.com/AndyZhang666666</span><small>'+tag+' &nbsp; / &nbsp; '+['ARCHIVE','SANDBOX','SIMULATION','SIMULATION','EXAMPLE','EXAMPLE'][i]+'</small></div></html>';
}
(async()=>{
 assert.deepEqual(covers.map(c=>c[0]),data.proposed.order);
 fs.mkdirSync(directory,{recursive:true});
 const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||undefined});
 try{
 const page=await browser.newPage({viewport:{width:1280,height:640},deviceScaleFactor:1});
 await page.route('**/*',route=>route.abort());
 for(let i=0;i<covers.length;i++){
   await page.setContent(html(i));await page.evaluate(()=>document.fonts.ready);
   const fits=await page.evaluate(()=>document.querySelector('h1').scrollWidth<=575 && document.body.scrollWidth===1280 && document.body.scrollHeight===640);
   assert(fits,covers[i][0]);
   const file=path.join(directory,covers[i][0]+'.png');
   await page.screenshot({path:file,animations:'disabled'});
   assert(fs.statSync(file).size<1000000);
   console.log(covers[i][0],fs.statSync(file).size);
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
