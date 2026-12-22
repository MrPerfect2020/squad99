(function(){
var $=function(i){return document.getElementById(i)},fe=function(n){return n.toLocaleString('en-US')},f=function(v){if(v<1000)return String(Math.round(v));var U=['K','M','B','T','Q'],i=-1,x=v;while(x>=1000&&i<4){x/=1000;i++}var p=parseFloat(x.toPrecision(3));if(p>=1000&&i<4){p=parseFloat((p/1000).toPrecision(3));i++}return p+U[i]};
var L=window.L||function(k,v){return k.replace(/\{(\w+)\}/g,function(m,x){return v&&v[x]!==undefined?v[x]:m})};
var host=$('apcparts');if(!host)return;
var IC=window.APC_IC||{Turret:'assets/apc-turret.webp',Engine:'assets/apc-engine.webp','Front Ram':'assets/apc-ram.webp',Hull:'assets/apc-hull.webp','Armour Plate':'assets/apc-plate.webp',Wheels:'assets/apc-wheels.webp'};
var AL=[15,40,70,90,0,0,0,0,60,80,100,110,130,160,220,230,250,260,280,300,320,340,360,430,460,500,520,540,560,580,600,620,640,660,680,700,720,740,760,780,800,800,800,800,800,800,800,800,800,800,800,800,800,800,800,800,800,800,900,1000,1100,1200,1300,1400,1500,1600],BL=[0,0,0,0,40,50,60,70,30,40,50,55,65,80,40,40,45,45,50,50,55,55,60,70,80,90,100,110,120,130,140,150,160,170,180,190,200,210,220,230,240,250,260,270,280,290,300,310,320,330,340,350,360,370,380,390,400,410,450,500,550,600,650,700,750,800],MAX=66,NM=['Turret','Engine','Front Ram','Hull','Armour Plate','Wheels'],P=[];
function clamp(v){v=parseInt(v,10);if(isNaN(v))v=0;return Math.max(0,Math.min(MAX,v))}
function mkIn(id){var i=document.createElement('input');i.type='number';i.id=id;i.min=0;i.max=MAX;i.value=0;i.setAttribute('inputmode','numeric');i.addEventListener('input',calc);return i}
NM.forEach(function(n,k){var d=document.createElement('div');d.className='part';var h=document.createElement('h4');var r=document.createElement('div');r.className='row';
var a=document.createElement('div'),b=document.createElement('div'),la=document.createElement('label'),lb=document.createElement('label'),c=mkIn('apcc'+k),t=mkIn('apct'+k),e=document.createElement('p');
la.htmlFor=c.id;lb.htmlFor=t.id;e.className='bad';a.appendChild(la);a.appendChild(c);b.appendChild(lb);b.appendChild(t);r.appendChild(a);r.appendChild(b);var ph=document.createElement('div');ph.className='ph';var im=document.createElement('img');im.className='pi';im.alt='';im.src=IC[n];ph.appendChild(im);ph.appendChild(h);d.appendChild(ph);d.appendChild(r);d.appendChild(e);host.appendChild(d);P.push({n:n,h:h,la:la,lb:lb,c:c,t:t,e:e})});
function labels(){P.forEach(function(p){p.h.textContent=L(p.n);p.la.textContent=L('Current level');p.lb.textContent=L('Target level')})}
function rows(){var tb=$('apcrows');tb.textContent='';for(var l=0;l<MAX;l++){var tr=document.createElement('tr');[[L('Lv. {a} → {b}',{a:l,b:l+1}),0],[f(AL[l]),1],[f(BL[l]),1]].forEach(function(c){var td=document.createElement('td');td.textContent=c[0];if(c[1])td.className='n';tr.appendChild(td)});tb.appendChild(tr)}}
function calc(){
var ta=0,tb=0,any=false,bd=$('apcbd');bd.textContent='';
P.forEach(function(p){var a=clamp(p.c.value),b=clamp(p.t.value);p.e.textContent=b<a?L('Target level must be higher than current.'):'';
if(b>a){any=true;var x=0,y=0;for(var l=a;l<b;l++){x+=AL[l];y+=BL[l]}ta+=x;tb+=y;
var tr=document.createElement('tr');[[L(p.n),0],[L('Lv. {a} → {b}',{a:a,b:b}),0],[f(x),1],[f(y),1]].forEach(function(c){var td=document.createElement('td');td.textContent=c[0];if(c[1])td.className='n';tr.appendChild(td)});bd.appendChild(tr)}});
$('apcA').textContent=f(ta);$('apcB').textContent=f(tb);$('apcA').title=fe(ta);$('apcB').title=fe(tb);$('apcm').textContent=any?'':L('No parts are set to upgrade yet.')}
$('apcap').addEventListener('click',function(){var a=clamp($('apcf').value),b=clamp($('apcto').value);P.forEach(function(p){p.c.value=a;p.t.value=b});calc()});
$('apcrs').addEventListener('click',function(){P.forEach(function(p){p.c.value=0;p.t.value=0});$('apcf').value=0;$('apcto').value=MAX;calc()});
if(window.I18N)I18N.onChange(function(){labels();rows();calc()});
labels();rows();calc();
})();