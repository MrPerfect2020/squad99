(function(){
var $=function(i){return document.getElementById(i)},fe=function(n){return n.toLocaleString('en-US')},f=function(v){if(v<1000)return String(Math.round(v));var U=['K','M','B','T','Q'],i=-1,x=v;while(x>=1000&&i<4){x/=1000;i++}var p=parseFloat(x.toPrecision(3));if(p>=1000&&i<4){p=parseFloat((p/1000).toPrecision(3));i++}return p+U[i]};
var L=window.L||function(k,v){return k.replace(/\{(\w+)\}/g,function(m,x){return v&&v[x]!==undefined?v[x]:m})};
function parse(s){s=s.trim().toLowerCase().replace(/,/g,'');var m=s.match(/^(\d*\.?\d+)\s*([kmb]?)$/);if(!m)return null;return Math.round(parseFloat(m[1])*({k:1e3,m:1e6,b:1e9}[m[2]]||1))}
var SEG=[[1,1,500],[2,2,800],[3,3,1100],[4,4,1700],[5,5,2100],[6,6,2600],[7,7,3300],[8,8,4000],[9,9,4700],[10,10,5700],[11,11,6800],[12,12,8200],[13,13,9800],[14,14,11800],[15,15,14200],[16,16,17000],[17,17,20000],[18,18,24000],[19,19,29000],[20,22,45000],[23,26,114000],[27,29,373000],[30,32,910000],[33,35,2300000],[36,38,4270000],[39,41,6870000],[42,44,10970000],[45,47,18100000],[48,50,24000000],[51,53,30300000],[54,56,38700000],[57,59,49700000],[60,62,65000000],[63,65,81700000],[66,68,98300000],[69,71,115000000],[72,74,131700000],[75,77,148300000],[78,80,169000000],[81,83,208300000],[84,86,250000000],[87,89,291700000],[90,99,250000000],[100,109,275000000],[110,119,300000000],[120,129,350000000],[130,139,400000000],[140,149,450000000],[150,159,500000000],[160,169,550000000],[170,179,600000000],[180,189,650000000],[190,199,700000000]],FC=[];SEG.forEach(function(s){for(var l=s[0];l<=s[1];l++)FC[l]=s[2]});
var SC=[0,10,10,20,20,30,30,40,40,60,80,120,160,200,240,280,320,360,400,460,520,580,640,700,760,820,900,1000,1100,1200];
function mk(o){
var A=$(o.p+'f');if(!A)return;
var B=$(o.p+'t'),H=$(o.p+'h'),R=$(o.p+'r'),S=$(o.p+'s'),X=$(o.p+'x'),TB=$(o.p+'b'),C=o.C,M=o.max;
function rows(){TB.textContent='';for(var l=1;l<M;l++){var tr=document.createElement('tr');[[L('Lv. {a} → {b}',{a:l,b:l+1}),0],[f(C[l]),1]].forEach(function(c){var td=document.createElement('td');td.textContent=c[0];if(c[1])td.className='n';tr.appendChild(td)});TB.appendChild(tr)}}
function calc(){
var a=parseInt(A.value,10),b=parseInt(B.value,10),u=L(o.unit);S.className='';X.className='';X.textContent='';
if(!(a>=1&&b<=M&&a<b)){R.textContent='0';S.textContent=L('Enter a start level from 1 to {x} and a higher target level up to {m}.',{x:M-1,m:M});S.className='bad';return}
var t=0;for(var l=a;l<b;l++)t+=C[l];
R.textContent=f(t);R.title=fe(t);S.textContent=L('{n} {u} needed for Lv. {a} → {b}.',{n:f(t),u:u,a:a,b:b});
var raw=H.value.trim();if(!raw)return;var h=parse(raw);
if(h===null){X.textContent=L('Could not read the amount. Use a number like {e}.',{e:o.ex});X.className='bad';return}
if(h>=t){X.textContent=L('You have enough, with {n} {u} left over.',{n:f(h-t),u:u})}
else{var lv=a,left=h;while(lv<M&&C[lv]<=left){left-=C[lv];lv++}X.textContent=L('Short by {n} {u}. You can reach Lv. {r} (from Lv. {a}).',{n:f(t-h),u:u,r:lv,a:a});X.className='bad'}
}
[A,B,H].forEach(function(e){e.addEventListener('input',calc)});
if(window.I18N)I18N.onChange(function(){rows();calc()});
rows();calc();
}
mk({p:'l',C:FC,max:200,unit:'Food',ex:'2.5B'});mk({p:'s',C:SC,max:30,unit:'Skill Books',ex:'5000'});
})();