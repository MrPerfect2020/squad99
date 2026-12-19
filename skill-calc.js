(function(){
var C=[0,10,10,20,20,30,30,40,40,60,80,120,160,200,240,280,320,360,400,460,520,580,640,700,760,820,900,1000,1100,1200],MAX=30;
var $=function(i){return document.getElementById(i)},f=function(n){return n.toLocaleString('en-US')};
function parse(s){s=s.trim().toLowerCase().replace(/,/g,'');var m=s.match(/^(\d*\.?\d+)\s*([kmb]?)$/);if(!m)return null;return Math.round(parseFloat(m[1])*({k:1e3,m:1e6,b:1e9}[m[2]]||1))}
var tb=$('sb');for(var l=1;l<MAX;l++){var tr=document.createElement('tr');[['Lv. '+l+' \u2192 '+(l+1),0],[f(C[l]),1]].forEach(function(c){var td=document.createElement('td');td.textContent=c[0];if(c[1])td.className='n';tr.appendChild(td)});tb.appendChild(tr)}
function calc(){
var a=parseInt($('sf').value,10),b=parseInt($('st').value,10),r=$('sr'),s=$('ss'),x=$('sx');s.className='';x.textContent='';
if(!(a>=1&&b<=MAX&&a<b)){r.textContent='0';s.textContent='Enter a start level from 1 to 29 and a higher target level up to 30.';s.className='bad';return}
var t=0;for(var l=a;l<b;l++)t+=C[l];
r.textContent=f(t);s.textContent=f(t)+' Skill Books for '+(b-a)+' upgrade'+(b-a>1?'s':'')+' (Lv. '+a+' \u2192 '+b+').';
var raw=$('sh').value.trim();if(!raw)return;var h=parse(raw);
if(h===null){x.textContent='Could not read the amount. Use a number like 5000.';x.className='bad';return}
if(h>=t){x.textContent='You have enough, with '+f(h-t)+' Skill Books left over.'}
else{var lv=a,left=h;while(lv<MAX&&C[lv]<=left){left-=C[lv];lv++}
x.textContent='Short by '+f(t-h)+' Skill Books. Your books take this skill from Lv. '+a+' to Lv. '+lv+'.';x.className='bad'}
}
['sf','st','sh'].forEach(function(i){$(i).addEventListener('input',calc)});calc();
})();