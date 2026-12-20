(function(){
var L=window.L||function(k,v){return k.replace(/\{(\w+)\}/g,function(m,x){return v&&v[x]!==undefined?v[x]:m})};
var C=[1,1,1,3,5,5,5,5,5,15,15,15,15,15,50,50,50,50,50,100,100,100,100,100,100],N=25,NS='http://www.w3.org/2000/svg',st={f:0,t:N},P={};
var $=function(i){return document.getElementById(i)},f=function(n){return n.toLocaleString('en-US')};
function lab(p){var s=Math.floor(p/5),k=p%5,w=function(n){return L(n===1?'{n} star':'{n} stars',{n:n})};
return p===0?L('No stars'):k===0?w(s)+(p===N?' '+L('(max)'):''):w(s)+' + '+k+'/5'}
function parse(s){s=s.trim().toLowerCase().replace(/,/g,'');var m=s.match(/^(\d*\.?\d+)\s*([kmb]?)$/);if(!m)return null;return Math.round(parseFloat(m[1])*({k:1e3,m:1e6,b:1e9}[m[2]]||1))}
function xy(r,d){var a=d*Math.PI/180;return (50+r*Math.cos(a)).toFixed(1)+','+(54+r*Math.sin(a)).toFixed(1)}
var LIM={f:[0,N-1],t:[1,N]};
function set(key,v){st[key]=Math.max(LIM[key][0],Math.min(LIM[key][1],v));paint()}
function build(key){var box=$('pk'+key),secs=[];
var mk=function(t,l,d){var b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-label',L(l));b.setAttribute('data-k',l);b.addEventListener('click',function(){set(key,st[key]+d)});return b};
box.appendChild(mk('\u2212','Remove one part',-1));
for(var s=0;s<5;s++){var svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('aria-hidden','true');
for(var k=0;k<5;k++){var i=(5-k)%5,pos=s*5+k+1,a=-90+72*i;
var g=document.createElementNS(NS,'polygon');g.setAttribute('points','50,54 '+xy(26,a-36)+' '+xy(46,a)+' '+xy(26,a+36));g.setAttribute('class','sec');
(function(pos){g.addEventListener('click',function(){set(key,st[key]===pos?pos-1:pos)})})(pos);svg.appendChild(g);secs[pos-1]=g}
box.appendChild(svg)}
box.appendChild(mk('+','Add one part',1));P[key]=secs}
function paint(){['f','t'].forEach(function(k){P[k].forEach(function(g,i){g.setAttribute('class',i<st[k]?'sec on':'sec')});$('pl'+k).textContent=lab(st[k])});calc()}
build('f');build('t');
var tb=$('gb');function rows(){tb.textContent='';for(var i=0;i<N;i++){var tr=document.createElement('tr');[[L('Star {s}, step {k} of 5',{s:Math.floor(i/5)+1,k:i%5+1}),0],[f(C[i]),1]].forEach(function(c){var td=document.createElement('td');td.textContent=c[0];if(c[1])td.className='n';tr.appendChild(td)});tb.appendChild(tr)}}rows();
function calc(){
var a=st.f,b=st.t,r=$('gr'),s=$('gs'),x=$('gx');s.className='';x.textContent='';
if(!(a<b)){r.textContent='0';s.textContent=L('Pick a target higher than the current stars.');s.className='bad';return}
var t=0;for(var i=a;i<b;i++)t+=C[i];
r.textContent=f(t);s.textContent=L('{n} fragments from {a} to {b}.',{n:f(t),a:lab(a),b:lab(b)});
var raw=$('gh').value.trim();if(!raw)return;var h=parse(raw);
if(h===null){x.textContent=L('Could not read the amount. Use a number like {e}.',{e:'120'});x.className='bad';return}
if(h>=t){x.textContent=L('You have enough, with {n} {u} left over.',{n:f(h-t),u:L('fragments')})}
else{var p=a,left=h;while(p<N&&C[p]<=left){left-=C[p];p++}
x.textContent=L('Short by {n} {u}. You can reach {r} (from {a}).',{n:f(t-h),u:L('fragments'),r:lab(p),a:lab(a)});x.className='bad'}
}
$('gh').addEventListener('input',calc);
if(window.I18N)I18N.onChange(function(){rows();document.querySelectorAll('.pk button').forEach(function(b){b.setAttribute('aria-label',L(b.getAttribute('data-k')))});paint()});
paint();
})();