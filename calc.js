
(function(){
var SEG=[[1,1,500],[2,2,800],[3,3,1100],[4,4,1700],[5,5,2100],[6,6,2600],[7,7,3300],[8,8,4000],[9,9,4700],[10,10,5700],[11,11,6800],[12,12,8200],[13,13,9800],[14,14,11800],[15,15,14200],[16,16,17000],[17,17,20000],[18,18,24000],[19,19,29000],[20,22,45000],[23,26,114000],[27,29,373000],[30,32,910000],[33,35,2300000],[36,38,4270000],[39,41,6870000],[42,44,10970000],[45,47,18100000],[48,50,24000000],[51,53,30300000],[54,56,38700000],[57,59,49700000],[60,62,65000000],[63,65,81700000],[66,68,98300000],[69,71,115000000],[72,74,131700000],[75,77,148300000],[78,80,169000000],[81,83,208300000],[84,86,250000000],[87,89,291700000],[90,99,250000000],[100,109,275000000],[110,119,300000000],[120,129,350000000],[130,139,400000000],[140,149,450000000],[150,159,500000000],[160,169,550000000],[170,179,600000000],[180,189,650000000],[190,199,700000000]];
var C=[];SEG.forEach(function(s){for(var l=s[0];l<=s[1];l++)C[l]=s[2]});
var $=function(i){return document.getElementById(i)},f=function(n){return n.toLocaleString('en-US')};
function short(n){return n>=1e9?(n/1e9).toFixed(2)+'B':n>=1e6?(n/1e6).toFixed(2)+'M':n>=1e3?(n/1e3).toFixed(1)+'K':String(n)}
function parse(s){s=s.trim().toLowerCase().replace(/,/g,'');var m=s.match(/^(\d*\.?\d+)\s*([kmb]?)$/);if(!m)return null;return Math.round(parseFloat(m[1])*({k:1e3,m:1e6,b:1e9}[m[2]]||1))}
var tb=$('lb');for(var l=1;l<200;l++){var tr=document.createElement('tr');[['Lv. '+l+' \u2192 '+(l+1),0],[f(C[l]),1]].forEach(function(c){var td=document.createElement('td');td.textContent=c[0];if(c[1])td.className='n';tr.appendChild(td)});tb.appendChild(tr)}
function calc(){
var a=parseInt($('lf').value,10),b=parseInt($('lt').value,10),r=$('lr'),s=$('ls'),x=$('lx');s.className='';x.textContent='';
if(!(a>=1&&b<=200&&a<b)){r.textContent='0';s.textContent='Enter a start level from 1 to 199 and a higher target level up to 200.';s.className='bad';return}
var t=0;for(var l=a;l<b;l++)t+=C[l];
r.textContent=f(t);s.textContent=short(t)+' Food for '+(b-a)+' upgrade'+(b-a>1?'s':'')+' (Lv. '+a+' \u2192 '+b+').';
var raw=$('lh').value.trim();if(!raw)return;var h=parse(raw);
if(h===null){x.textContent='Could not read the Food amount. Use numbers like 800000000 or 2.5B.';x.className='bad';return}
if(h>=t){x.textContent='You have enough, with '+f(h-t)+' Food left over.'}
else{var lv=a,left=h;while(lv<200&&C[lv]<=left){left-=C[lv];lv++}
x.textContent='Short by '+f(t-h)+' Food. Your Food takes this hero from Lv. '+a+' to Lv. '+lv+'.';x.className='bad'}
}
['lf','lt','lh'].forEach(function(i){$(i).addEventListener('input',calc)});calc();
})();
