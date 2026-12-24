(function(){
var $=function(i){return document.getElementById(i)};
var L=window.L||function(k,v){return k.replace(/\{(\w+)\}/g,function(m,x){return v&&v[x]!==undefined?v[x]:m})};
var host=$('armboard');if(!host)return;
var IC=window.ARM_ICONS||{armory:'assets/armory.webp',capital:'assets/capital.webp',logo:'assets/logo.webp'};
var PAL=['#3b82b8','#a07a6e','#c0504d','#6d4db3','#2e9e6b','#d4891f','#1c9aa3','#d6619a','#8fbf2a','#e0d03a','#5fb7e8','#4e5fd1','#b23fb2','#e0704a','#4ed1a1','#9aa0a6'];
var AL=[['SQ99',4],['NOVA',0],['BL99',1],['MOM',2],['MTS_',3],['AxY',5],['C&G',6]].map(function(a){return{t:a[0],c:PAL[a[1]],custom:false}});
var slots=['','','','','','','',''],cur=1,FS='Teko,Impact,"Segoe UI","Hiragino Sans","Yu Gothic","Malgun Gothic","Microsoft YaHei","Noto Sans Arabic",Arial,sans-serif';
function find(t){t=String(t).toLowerCase();for(var i=0;i<AL.length;i++)if(AL[i].t.toLowerCase()===t)return AL[i];return null}
try{var sv=JSON.parse(localStorage.getItem('sq99arm')||'null');if(sv){(sv.c||[]).forEach(function(a){if(a&&a.t&&/^#[0-9a-f]{6}$/i.test(a.c)&&!find(a.t))AL.push({t:String(a.t).slice(0,10),c:a.c,custom:true})});if(sv.s&&sv.s.length===8)slots=sv.s.map(function(s){var a=s&&find(s);return a?a.t:''})}}catch(e){}
function save(){try{localStorage.setItem('sq99arm',JSON.stringify({c:AL.filter(function(a){return a.custom}).map(function(a){return{t:a.t,c:a.c}}),s:slots}))}catch(e){}}
function hex(h,s,l){s/=100;l/=100;var k=function(n){return(n+h/30)%12},a=s*Math.min(l,1-l),f=function(n){var v=l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return('0'+Math.round(v*255).toString(16)).slice(-2)};return'#'+f(0)+f(8)+f(4)}
function nextColor(){var used=AL.map(function(a){return a.c.toLowerCase()});for(var i=0;i<PAL.length;i++)if(used.indexOf(PAL[i])<0)return PAL[i];var n=AL.length;return hex((n*47)%360,62,52)}
var TC={},TU={};
var imgA=new Image(),imgC=new Image();imgA.onload=function(){render()};imgA.src=IC.armory;imgC.src=IC.capital;
function tc(col){if(TC[col])return TC[col];try{var w=imgA.naturalWidth,h=imgA.naturalHeight,c=document.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');x.drawImage(imgA,0,0);var d=x.getImageData(0,0,w,h),p=d.data,R=parseInt(col.substr(1,2),16),G=parseInt(col.substr(3,2),16),B=parseInt(col.substr(5,2),16);
for(var i=0;i<p.length;i+=4){if(!p[i+3])continue;var l=(p[i]*.299+p[i+1]*.587+p[i+2]*.114)/255,k=.4+.8*l;p[i]=Math.min(255,R*k);p[i+1]=Math.min(255,G*k);p[i+2]=Math.min(255,B*k)}x.putImageData(d,0,0);TC[col]=c}catch(e){TC[col]=imgA}return TC[col]}
function tu(col){if(!TU[col]){var c=tc(col);try{TU[col]=c.toDataURL?c.toDataURL():IC.armory}catch(e){TU[col]=IC.armory}}return TU[col]}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function render(){host.textContent='';
[7,6,5,8,0,4,1,2,3].forEach(function(n){
if(!n){var cp=el('div','cap'),ci=el('img');ci.alt='';ci.src=IC.capital;cp.appendChild(ci);cp.appendChild(el('span','',L('Capital')));host.appendChild(cp);return}
var a=slots[n-1]&&find(slots[n-1]),b=el('button',a?'arm':'arm empty');b.type='button';b.setAttribute('aria-label',L('Armory {n}',{n:n})+(a?' - '+a.t:''));
var at=el('span','at',a?a.t:'');if(a)at.style.color=a.c;
var im=el('img');im.alt='';im.src=imgA.naturalWidth?tu(a?a.c:'#ececec'):IC.armory;
b.appendChild(at);b.appendChild(im);b.appendChild(el('span','nn',String(n)));
b.addEventListener('click',function(){openPop(n)});host.appendChild(b)})}
function closePop(){$('armpop').hidden=true}
function choose(t){slots[cur-1]=t;save();render();closePop()}
function removeAl(t){AL=AL.filter(function(a){return a.t!==t});slots=slots.map(function(s){return s===t?'':s});save();render();openPop(cur)}
function openPop(n){cur=n;var p=$('armpop');p.textContent='';var box=el('div','pbox');box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');p.appendChild(box);
box.appendChild(el('h4','',L('Select alliance')+' · '+L('Armory {n}',{n:n})));
var chips=el('div','chips');AL.forEach(function(a){var c=el('button','chip'+(slots[n-1]===a.t?' on':''));c.type='button';var dot=el('i');dot.style.background=a.c;c.appendChild(dot);c.appendChild(el('span','',a.t));
if(a.custom){var x=el('span','x','✕');x.setAttribute('role','button');x.setAttribute('aria-label',L('Remove alliance'));x.addEventListener('click',function(e){e.stopPropagation();removeAl(a.t)});c.appendChild(x)}
c.addEventListener('click',function(){choose(a.t)});chips.appendChild(c)});box.appendChild(chips);
var cl=el('button','btn ghost sm',L('Clear armory'));cl.type='button';cl.addEventListener('click',function(){choose('')});box.appendChild(cl);
box.appendChild(el('h4','pad',L('Add alliance')));
var row=el('div','padd'),inp=el('input');inp.type='text';inp.maxLength=10;inp.placeholder=L('Alliance tag');inp.id='armtag';inp.setAttribute('autocomplete','off');
var ad=el('button','btn sm',L('Add'));ad.type='button';var er=el('p','bad','');
function add(){var v=inp.value.trim().slice(0,10);if(!v)return;if(find(v)){er.textContent=L('This alliance is already in the list.');return}
AL.push({t:v,c:nextColor(),custom:true});choose(v)}
ad.addEventListener('click',add);inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();add()}});
row.appendChild(inp);row.appendChild(ad);box.appendChild(row);box.appendChild(er);
var cs=el('button','btn ghost sm',L('Close'));cs.type='button';cs.addEventListener('click',closePop);var act=el('div','pact');act.appendChild(cs);box.appendChild(act);
p.hidden=false}
$('armpop').addEventListener('click',function(e){if(e.target===this)closePop()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!$('armpop').hidden)closePop()});
$('armrs').addEventListener('click',function(){slots=['','','','','','','',''];save();render();$('armout').hidden=true});
function draw(done){var lg=new Image(),run=function(){if(!imgA.naturalWidth||!imgC.naturalWidth)return;
var W=1000,H=1040,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
var g=x.createRadialGradient(500,540,60,500,540,760);g.addColorStop(0,'#5d5632');g.addColorStop(1,'#37321c');x.fillStyle=g;x.fillRect(0,0,W,H);
for(var i=0;i<7000;i++){x.fillStyle='rgba(0,0,0,'+(Math.random()*.08)+')';x.fillRect(Math.random()*W,Math.random()*H,2,2)}
x.fillStyle='rgba(8,6,6,.94)';x.fillRect(0,0,W,84);x.fillStyle='#e0201b';x.fillRect(0,81,W,3);
var lw=0;if(lg.naturalWidth){var lh=66;lw=lh*lg.naturalWidth/lg.naturalHeight;x.drawImage(lg,16,9,lw,lh)}
x.textBaseline='middle';x.textAlign='left';x.font='700 44px '+FS;var tx=16+lw+14;x.fillStyle='#e7e4e0';x.fillText('SQUAD ',tx,44);var sw=x.measureText('SQUAD ').width;x.fillStyle='#e0201b';x.fillText('99',tx+sw,44);
x.textAlign='right';x.fillStyle='#b9b4ae';x.font='600 30px '+FS;x.fillText(L('Armory Planner'),W-22,44);
var XS=[190,500,810],YS=[262,540,818],POS={7:[0,0],6:[1,0],5:[2,0],8:[0,1],4:[2,1],1:[0,2],2:[1,2],3:[2,2]};
var iw=175,ih=iw*imgA.naturalHeight/imgA.naturalWidth;
x.textAlign='center';x.lineJoin='round';
function txt(s,px,py,col,size){x.font='700 '+size+'px '+FS;x.lineWidth=7;x.strokeStyle='rgba(0,0,0,.78)';x.strokeText(s,px,py);x.fillStyle=col;x.fillText(s,px,py)}
for(var n=1;n<=8;n++){var cx=XS[POS[n][0]],cy=YS[POS[n][1]],a=slots[n-1]&&find(slots[n-1]);
x.save();x.shadowColor='rgba(0,0,0,.65)';x.shadowBlur=8;x.shadowOffsetY=4;x.drawImage(tc(a?a.c:'#ececec'),cx-iw/2,cy-ih/2,iw,ih);x.restore();
if(a)txt(a.t,cx,cy-ih/2-26,a.c,44);txt(String(n),cx,cy+ih/2+30,'#c7ccd4',40)}
var cw=240,chh=cw*imgC.naturalHeight/imgC.naturalWidth;x.save();x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=10;x.shadowOffsetY=5;x.drawImage(imgC,500-cw/2,515-chh/2,cw,chh);x.restore();
txt(L('Capital'),500,515+chh/2+32,'#e2e6ec',40);
x.textAlign='center';x.font='400 17px Barlow,Arial,sans-serif';x.fillStyle='rgba(255,255,255,.72)';x.fillText(L('Unofficial fan tool. Dark War: Survival is a trademark of its owner.'),500,H-24);
done(c)};
lg.onload=run;lg.onerror=run;lg.src=IC.logo}
$('armdl').addEventListener('click',function(){draw(function(c){
try{var u=c.toDataURL('image/png');$('armimg').src=u;$('armout').hidden=false;$('armhint').textContent=L('If the download does not start, press and hold (or right-click) the image to save it.');
c.toBlob(function(b){if(!b)return;try{var url=URL.createObjectURL(b),a=document.createElement('a');a.href=url;a.download='SQ99-armory-plan.png';document.body.appendChild(a);a.click();document.body.removeChild(a);setTimeout(function(){URL.revokeObjectURL(url)},4000)}catch(e){}},'image/png')}catch(e){}})});
if(window.I18N)I18N.onChange(function(){render();if(!$('armpop').hidden)openPop(cur);if(!$('armout').hidden)$('armhint').textContent=L('If the download does not start, press and hold (or right-click) the image to save it.')});
render();
})();