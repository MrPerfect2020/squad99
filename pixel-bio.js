var CORE=(function(){
var W=306,H=34,PXW=2.012821,ROW=2.0148,V0=11.95;
var FX={W:'#fff9f2',K:'#2a1d2e',R:'#e5484d',G:'#43a77a',Y:'#ffd36b',B:'#4a90d9',N:'#8a5a3b',P:'#ffa6c1',C:'#8fd8f2',S:'#f6cfa8',Z:'#aab2bd',O:'#f29a3c',T:'#d9a066',V:'#3a2f4d',U:'#5b4a78',F:'#f3e8f1',Q:'#c9702a',E:'#6be37a'};
var PAL=[
{n:'Midnight',b0:'#1b2240',b1:'#2d3a6b',b2:'#fff3b0',b3:'#8fa6ee',M:'#5b7fd6',L:'#a9c4ff',D:'#1c2a55',A:'#ffd36b',nm:'#fff7e0',sp:['#fff9f2','#ffe29c','#a9c4ff']},
{n:'Rose',b0:'#4a1f3d',b1:'#7a3566',b2:'#ffd1e3',b3:'#f08bb4',M:'#ee6c9a',L:'#ffc2d9',D:'#5b1f43',A:'#ffe08a',nm:'#fff0f5',sp:['#fff9f2','#ffcfde','#ffe29c']},
{n:'Mint',b0:'#183f37',b1:'#245d54',b2:'#ffdc82',b3:'#d8ecf6',M:'#43a77a',L:'#bfe8d0',D:'#245d54',A:'#f36682',nm:'#ffdc82',sp:['#fff9f2','#ff8f9b','#ffe29c']},
{n:'Gold',b0:'#3b2a14',b1:'#6b4a1d',b2:'#ffe9a8',b3:'#f0c15a',M:'#e6a93c',L:'#ffe29c',D:'#5a3a12',A:'#e8584a',nm:'#fff1c9',sp:['#fff9f2','#ffe29c','#ffb86b']},
{n:'Sky',b0:'#17406b',b1:'#2c6aa3',b2:'#e8f6ff',b3:'#8fcdf5',M:'#4fa8e8',L:'#bfe3ff',D:'#123a5e',A:'#ffd36b',nm:'#ffffff',sp:['#ffffff','#bfe3ff','#ffe29c']},
{n:'Lavender',b0:'#2f2150',b1:'#54408f',b2:'#e6dcff',b3:'#b49af0',M:'#9a7ae6',L:'#d7c8ff',D:'#35255f',A:'#ff9bd0',nm:'#fdf7ff',sp:['#fff9f2','#e6dcff','#ff9bd0']},
{n:'Coral',b0:'#4a1d1d',b1:'#8a3a2f',b2:'#ffd9c2',b3:'#ff9d80',M:'#ff7a5c',L:'#ffc2a8',D:'#5a1f1a',A:'#ffd36b',nm:'#fff2e6',sp:['#fff9f2','#ffd9c2','#ffe29c']},
{n:'Mono',b0:'#1e1e22',b1:'#3a3a42',b2:'#e8e8ec',b3:'#8a8a98',M:'#9a9aa8',L:'#d9d9e2',D:'#2a2a30',A:'#ffffff',nm:'#ffffff',sp:['#ffffff','#d9d9e2','#bdbdc8']}];
var FONT={A:'01110,10001,10001,11111,10001,10001,10001',B:'11110,10001,10001,11110,10001,10001,11110',C:'01110,10001,10000,10000,10000,10001,01110',D:'11110,10001,10001,10001,10001,10001,11110',E:'11111,10000,10000,11110,10000,10000,11111',F:'11111,10000,10000,11110,10000,10000,10000',G:'01110,10001,10000,10111,10001,10001,01111',H:'10001,10001,10001,11111,10001,10001,10001',I:'01110,00100,00100,00100,00100,00100,01110',J:'00111,00010,00010,00010,00010,10010,01100',K:'10001,10010,10100,11000,10100,10010,10001',L:'10000,10000,10000,10000,10000,10000,11111',M:'10001,11011,10101,10101,10001,10001,10001',N:'10001,11001,10101,10011,10001,10001,10001',O:'01110,10001,10001,10001,10001,10001,01110',P:'11110,10001,10001,11110,10000,10000,10000',Q:'01110,10001,10001,10001,10101,10010,01101',R:'11110,10001,10001,11110,10100,10010,10001',S:'01111,10000,10000,01110,00001,00001,11110',T:'11111,00100,00100,00100,00100,00100,00100',U:'10001,10001,10001,10001,10001,10001,01110',V:'10001,10001,10001,10001,10001,01010,00100',W:'10001,10001,10001,10101,10101,11011,10001',X:'10001,10001,01010,00100,01010,10001,10001',Y:'10001,10001,01010,00100,00100,00100,00100',Z:'11111,00001,00010,00100,01000,10000,11111','0':'01110,10001,10011,10101,11001,10001,01110','1':'00100,01100,00100,00100,00100,00100,01110','2':'01110,10001,00001,00010,00100,01000,11111','3':'11110,00001,00001,01110,00001,00001,11110','4':'00010,00110,01010,10010,11111,00010,00010','5':'11111,10000,11110,00001,00001,10001,01110','6':'00110,01000,10000,11110,10001,10001,01110','7':'11111,00001,00010,00100,01000,01000,01000','8':'01110,10001,10001,01110,10001,10001,01110','9':'01110,10001,10001,01111,00001,00010,01100','-':'00000,00000,00000,11111,00000,00000,00000','_':'00000,00000,00000,00000,00000,00000,11111','.':'00000,00000,00000,00000,00000,00000,00100','!':'00100,00100,00100,00100,00100,00000,00100',' ':'00000,00000,00000,00000,00000,00000,00000'};
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hs(t){var h=7;for(var i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);return h}
function line(s,x1,y1,x2,y2,c){var n=Math.max(Math.abs(x2-x1),Math.abs(y2-y1)),i;for(i=0;i<=n;i++){var x=x1+(x2-x1)*i/(n||1),y=y1+(y2-y1)*i/(n||1);s(x,y,c);s(x+1,y,c)}}
/* ---------- sprites (14x14) ---------- */
function mk(fn){var g=[],x,y;for(y=0;y<14;y++){g.push([]);for(x=0;x<14;x++)g[y].push('')}
var A={p:function(x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<14&&y<14)g[y][x]=c},
r:function(x,y,w,h,c){for(var j=0;j<h;j++)for(var i=0;i<w;i++)A.p(x+i,y+j,c)},
e:function(cx,cy,rx,ry,c){for(var y=0;y<14;y++)for(var x=0;x<14;x++){var dx=(x-cx)/rx,dy=(y-cy)/ry;if(dx*dx+dy*dy<=1)g[y][x]=c}},
c:function(cx,cy,r,c){A.e(cx,cy,r,r,c)},
t:function(x1,y1,x2,y2,x3,y3,c){var d=(y2-y3)*(x1-x3)+(x3-x2)*(y1-y3);for(var y=0;y<14;y++)for(var x=0;x<14;x++){var a=((y2-y3)*(x-x3)+(x3-x2)*(y-y3))/d,b=((y3-y1)*(x-x3)+(x1-x3)*(y-y3))/d,k=1-a-b;if(a>=-.03&&b>=-.03&&k>=-.03)g[y][x]=c}},
l:function(x1,y1,x2,y2,c){var n=Math.max(Math.abs(x2-x1),Math.abs(y2-y1)),i;for(i=0;i<=n;i++)A.p(x1+(x2-x1)*i/(n||1),y1+(y2-y1)*i/(n||1),c)}};
fn(A);var o=[];for(y=0;y<14;y++)for(x=0;x<14;x++)if(!g[y][x]&&((y>0&&g[y-1][x])||(y<13&&g[y+1][x])||(x>0&&g[y][x-1])||(x<13&&g[y][x+1])))o.push([x,y]);o.forEach(function(q){g[q[1]][q[0]]='D'});return g}
var MOT=[
['Cool',[
['Lion',function(a){a.c(7,7,6,'Q');a.c(7,7.6,4,'T');a.e(7,9.4,2.2,1.5,'F');a.p(5,6,'K');a.p(9,6,'K');a.r(6,8,2,1,'N');a.p(5,10,'K');a.p(9,10,'K')}],
['Tiger',function(a){a.c(2.5,3,1.7,'O');a.c(11.5,3,1.7,'O');a.c(7,7.5,5.4,'O');a.p(6,3,'K');a.p(8,3,'K');a.r(7,4,1,2,'K');a.r(1,7,2,1,'K');a.r(2,9,2,1,'K');a.r(11,7,2,1,'K');a.r(10,9,2,1,'K');a.e(7,9.6,2.6,1.8,'W');a.p(7,8,'P');a.p(5,6,'K');a.p(9,6,'K')}],
['Knight',function(a){a.c(7,6.5,5,'Z');a.r(2,8,10,4,'Z');a.r(3,6,8,2,'K');a.r(6,0,2,3,'R');a.p(5,1,'R');a.p(8,1,'R');a.p(4,4,'W');a.p(5,3,'W');a.r(5,10,4,1,'K');a.p(7,9,'K')}],
['Skull',function(a){a.c(7,6,4.8,'W');a.r(4,9,6,3,'W');a.r(4,5,2,3,'K');a.r(8,5,2,3,'K');a.p(7,8,'K');a.p(5,11,'K');a.p(7,11,'K');a.p(9,11,'K')}],
['Dragon',function(a){a.t(3,0,3,5,6,4,'Y');a.t(11,0,11,5,8,4,'Y');a.e(7,8,5.2,4,'G');a.e(7,10.3,2.8,2,'L');a.r(4,7,2,1,'Y');a.r(9,7,2,1,'Y');a.p(6,10,'K');a.p(8,10,'K');a.p(5,12,'W');a.p(9,12,'W');a.p(1,8,'A');a.p(12,8,'A')}],
['Wolf',function(a){a.t(2,0,2,6,6,4,'Z');a.t(12,0,12,6,8,4,'Z');a.e(7,8,5,4.2,'Z');a.p(3,3,'P');a.p(11,3,'P');a.e(7,10.2,2.8,2,'W');a.p(7,9,'K');a.p(5,7,'Y');a.p(9,7,'Y');a.r(6,4,2,2,'V')}],
['Panther',function(a){a.t(2,1,2,6,6,4,'V');a.t(12,1,12,6,8,4,'V');a.e(7,8,5,4.2,'V');a.e(7,10.2,2.4,1.6,'U');a.r(4,7,2,1,'E');a.r(9,7,2,1,'E');a.p(7,9,'P');a.p(3,3,'U');a.p(11,3,'U')}],
['Phoenix',function(a){a.t(0,2,7,9,2,12,'O');a.t(13,2,7,9,11,12,'O');a.t(2,4,7,9,3,10,'Y');a.t(11,4,7,9,10,10,'Y');a.c(7,8,2.2,'R');a.c(7,4.6,1.8,'R');a.p(7,1,'Y');a.p(6,2,'Y');a.p(8,2,'Y');a.p(7,6,'Y');a.p(6,4,'K');a.t(5,10,9,10,7,13,'Y')}]]],
['Treasure',[
['Butterfly',function(a){a.e(4,5,3,3,'A');a.e(10,5,3,3,'A');a.e(4.5,10,2.4,2.4,'M');a.e(9.5,10,2.4,2.4,'M');a.r(6,3,2,9,'D');a.p(5,1,'D');a.p(8,1,'D');a.p(6,2,'D');a.p(7,2,'D');a.p(4,5,'W');a.p(10,5,'W');a.p(4,10,'L');a.p(10,10,'L')}],
['Gem',function(a){a.r(4,2,6,1,'L');a.r(3,3,8,1,'L');a.r(2,4,10,1,'L');a.r(1,5,12,1,'M');a.r(2,6,10,1,'M');a.r(3,7,8,1,'M');a.r(4,8,6,1,'M');a.r(5,9,4,1,'M');a.r(6,10,2,1,'M');a.p(5,3,'W');a.p(4,4,'W');a.r(6,6,1,2,'L');a.p(7,10,'D')}],
['Berry',function(a){a.e(7,8.2,4.4,4.2,'R');a.r(3,3,8,2,'G');a.t(3,4,11,4,7,6,'G');a.r(7,1,1,3,'G');a.p(5,7,'Y');a.p(9,7,'Y');a.p(7,8,'Y');a.p(5,10,'Y');a.p(9,10,'Y');a.p(7,11,'Y');a.p(4,6,'P')}],
['Blade',function(a){for(var i=0;i<8;i++){a.p(11-i,2+i,'Z');a.p(10-i,2+i,'W')}a.p(12,1,'Z');a.p(11,1,'Z');a.l(2,7,6,11,'Y');a.l(4,10,2,12,'N');a.p(1,13,'Y');a.p(2,13,'Y')}],
['Bow',function(a){a.e(5,7,5.5,6,'N');a.e(6.4,7,4.4,5.2,'');a.l(5,1,5,13,'W');a.l(3,7,12,7,'Y');a.p(12,6,'Z');a.p(12,8,'Z');a.p(3,6,'R');a.p(3,8,'R')}],
['Wand',function(a){for(var i=0;i<8;i++){a.p(3+i,12-i,'N');a.p(4+i,12-i,'N')}a.p(11,3,'Y');a.p(10,3,'Y');a.p(12,3,'Y');a.p(11,2,'Y');a.p(11,4,'Y');a.p(8,2,'W');a.p(13,6,'W');a.p(9,5,'W')}],
['Pearl',function(a){a.c(7,7,5,'Z');a.c(6.4,6.4,4.4,'F');a.c(5,5,1.4,'W');a.p(9,9,'P')}],
['Wing key',function(a){a.t(5,5,0,2,1,8,'W');a.t(5,7,0,5,2,10,'F');a.t(8,5,13,2,12,8,'W');a.t(8,7,13,5,11,10,'F');a.c(7,3,2.4,'Y');a.c(7,3,1,'');a.r(6,5,2,7,'Y');a.r(8,9,2,1,'Y');a.r(8,11,3,1,'Y')}]]],
['Xmas',[
['Santa',function(a){a.c(7,8.5,3.6,'S');a.t(3,6,11,6,9,1,'R');a.r(3,5,8,2,'W');a.c(10,1.2,1.2,'W');a.e(7,10.8,3.5,2.6,'W');a.p(6,8,'K');a.p(8,8,'K');a.p(7,9,'P')}],
['Tree',function(a){a.t(7,1,2,6,12,6,'G');a.t(7,4,1,9,13,9,'G');a.t(7,7,1,12,13,12,'G');a.r(6,12,2,2,'N');a.p(7,0,'Y');a.p(5,5,'R');a.p(9,8,'Y');a.p(4,10,'B');a.p(10,11,'R');a.p(7,7,'W')}],
['Reindeer',function(a){a.l(5,5,3,1,'N');a.l(3,3,1,2,'N');a.l(8,5,10,1,'N');a.l(10,3,12,2,'N');a.e(2.6,6,1.6,.9,'T');a.e(11.4,6,1.6,.9,'T');a.e(7,8.5,3.6,4,'T');a.p(5,8,'K');a.p(9,8,'K');a.c(7,11.2,1.4,'R')}],
['Snowman',function(a){a.c(7,10,3.4,'W');a.c(7,5,2.6,'W');a.r(5,1,4,1,'K');a.r(4,2,6,1,'K');a.p(6,4,'K');a.p(8,4,'K');a.p(7,5,'O');a.p(8,5,'O');a.r(5,7,4,1,'R');a.p(7,9,'K');a.p(7,11,'K')}],
['Gift',function(a){a.r(2,6,10,7,'R');a.r(1,4,12,3,'P');a.r(6,4,2,9,'Y');a.c(5,2.5,1.7,'Y');a.c(9,2.5,1.7,'Y');a.p(7,3,'Y')}],
['Candy',function(a){a.e(6,4,3.8,3.6,'W');a.e(6,4,1.6,1.6,'');a.r(1,5,5,3,'');a.r(9,4,2,9,'W');for(var y=3;y<13;y+=3){a.p(9,y,'R');a.p(10,y+1,'R')}a.p(3,2,'R');a.p(8,2,'R')}]]],
['Birthday',[
['Cake',function(a){a.r(2,8,10,4,'P');a.r(2,6,10,2,'W');a.p(3,8,'W');a.p(6,9,'W');a.p(10,9,'W');a.r(4,3,1,3,'B');a.r(7,3,1,3,'Y');a.r(10,3,1,3,'G');a.p(4,2,'O');a.p(7,2,'O');a.p(10,2,'O')}],
['Royal cake',function(a){a.r(1,9,12,4,'P');a.r(3,6,8,3,'W');a.r(5,4,4,2,'P');a.r(5,2,4,2,'Y');a.p(5,1,'Y');a.p(7,1,'Y');a.p(9,1,'Y');a.p(6,3,'R');a.p(8,3,'B');a.p(3,11,'W');a.p(10,11,'W')}],
['Balloons',function(a){a.c(4,4,2.8,'R');a.c(10,4,2.8,'B');a.c(7,6.5,2.8,'Y');a.l(4,7,7,13,'Z');a.l(10,7,7,13,'Z');a.l(7,9,7,13,'Z');a.p(3,3,'W');a.p(9,3,'W');a.p(6,5,'W')}],
['Gift box',function(a){a.r(2,6,10,7,'B');a.r(1,4,12,3,'C');a.r(6,4,2,9,'P');a.c(5,2.5,1.7,'P');a.c(9,2.5,1.7,'P');a.p(7,3,'P')}],
['Cupcake',function(a){a.r(2,8,10,1,'P');a.r(3,9,8,1,'A');a.r(3,10,8,1,'P');a.r(4,11,6,1,'A');a.r(4,12,6,1,'P');a.r(3,6,8,2,'W');a.c(7,5,3,'W');a.p(7,2,'W');a.c(7,2,1.2,'R');a.p(5,6,'R');a.p(9,6,'B');a.p(7,5,'Y');a.p(6,4,'G')}],
['Party popper',function(a){a.t(1,13,2,7,8,12,'Y');a.p(3,11,'R');a.p(5,10,'B');a.p(4,12,'R');a.l(8,6,12,2,'R');a.l(9,7,13,5,'B');a.p(8,3,'R');a.p(10,4,'B');a.p(6,2,'G');a.p(11,1,'Y');a.p(12,8,'P');a.p(9,9,'C')}]]],
['Dino',[
['T. rex',function(a){a.e(8,5.5,4,3.2,'G');a.r(6,8,7,2,'G');a.r(1,5,5,7,'G');a.p(8,10,'W');a.p(10,10,'W');a.p(12,10,'W');a.p(7,4,'Y');a.p(12,4,'K');a.r(5,11,2,1,'G');a.r(2,10,3,2,'L')}],
['Pteranodon',function(a){a.t(0,3,6,7,4,10,'M');a.t(13,3,8,7,10,10,'M');a.e(7,8,1.6,2.6,'O');a.l(7,5,7,1,'O');a.p(8,2,'R');a.p(8,3,'R');a.p(7,6,'K')}],
['Triceratops',function(a){a.e(7,6,5.6,5,'A');a.c(7,8,3.6,'G');a.t(3,6,4,1,5,7,'W');a.t(11,6,10,1,9,7,'W');a.p(7,9,'W');a.p(5,7,'K');a.p(9,7,'K')}],
['Brachiosaurus',function(a){a.e(5,10,4,2.6,'G');a.r(9,3,2,7,'G');a.e(11,2.4,1.8,1.3,'G');a.p(11,2,'K');a.r(2,11,1,2,'G');a.r(7,11,1,2,'G');a.l(1,10,0,12,'G')}],
['Dino egg',function(a){a.e(7,7.5,4,5.2,'W');a.r(4,5,2,2,'G');a.r(8,9,2,2,'G');a.p(8,4,'G');a.p(6,2,'K');a.p(7,3,'K');a.p(8,2,'K')}],
['Cave person',function(a){a.r(3,3,8,3,'N');a.r(2,5,2,4,'N');a.r(10,5,2,4,'N');a.c(7,8,3.6,'S');a.p(6,8,'K');a.p(8,8,'K');a.r(10,2,3,1,'W');a.p(9,1,'W');a.p(9,3,'W');a.p(7,10,'N')}]]],
['Ice Age',[
['Penguin',function(a){a.e(7,8,3.8,5,'K');a.e(7,9.4,2.5,3.8,'W');a.p(5,5,'W');a.p(9,5,'W');a.t(6,6,8,6,7,8,'O');a.r(4,13,3,1,'O');a.r(8,13,3,1,'O');a.p(6,5,'K')}],
['Polar bear',function(a){a.c(3,3.5,1.6,'W');a.c(11,3.5,1.6,'W');a.p(3,4,'P');a.p(11,4,'P');a.c(7,8,4.6,'W');a.e(7,9.6,2.2,1.6,'F');a.p(7,9,'K');a.p(5,7,'K');a.p(9,7,'K')}],
['Mammoth',function(a){a.e(2.5,7,2,3.4,'N');a.e(11.5,7,2,3.4,'N');a.e(7,6,5,5,'N');a.r(6,8,2,5,'N');a.l(4,10,2,13,'W');a.l(10,10,12,13,'W');a.p(5,6,'K');a.p(9,6,'K');a.p(7,1,'Q')}],
['Seal',function(a){a.e(6,9,5.6,3.2,'Z');a.c(10.5,6.5,2.6,'Z');a.t(3,11,1,13,5,13,'Z');a.p(11,6,'K');a.p(12,7,'K');a.p(13,8,'W');a.e(6,10,3,1.6,'F')}],
['Saber-tooth',function(a){a.c(2.5,3,1.7,'T');a.c(11.5,3,1.7,'T');a.c(7,7.5,5.2,'T');a.p(5,6,'K');a.p(9,6,'K');a.p(7,8,'P');a.r(5,9,1,4,'W');a.r(9,9,1,4,'W');a.p(3,5,'N');a.p(11,5,'N');a.p(7,3,'N');a.p(7,4,'N')}]]]];
var CACHE={};
function spr(ci,ii){var k=ci+'.'+ii;return CACHE[k]||(CACHE[k]=mk(MOT[ci][1][ii][1]))}
function col(t,p){return t?(p[t]||FX[t]||null):null}
/* ---------- backgrounds ---------- */
var BG=[
['Moon',function(s,p,R){var i,x,y;for(i=0;i<85;i++)s(R()*W,R()*H,i%5?p.b3:p.b2);for(i=0;i<6;i++){x=8+R()*(W-16);y=3+R()*(H-8);s(x,y,p.b2);s(x-1,y,p.b2);s(x+1,y,p.b2);s(x,y-1,p.b2);s(x,y+1,p.b2)}
for(y=0;y<8;y++)for(x=0;x<8;x++){if(Math.hypot(x-3.5,y-3.5)<=3.7&&Math.hypot(x-5.3,y-2.8)>3.1)s(150+x,y,p.b2)}
for(x=0;x<W;x++){var h=Math.round(3+2*Math.sin(x/17)+Math.sin(x/5.3));for(y=H-h;y<H;y++)s(x,y,p.b1)}}],
['Bubbles',function(s,p,R){var i,a;for(i=0;i<18;i++){var cx=R()*W,cy=3+R()*(H-6),r=2+R()*4;for(a=0;a<6.283;a+=.1)s(cx+r*Math.cos(a),cy+r*Math.sin(a),p.b3);s(cx-r*.5,cy-r*.5,p.b2);s(cx-r*.5+1,cy-r*.5,p.b2)}for(i=0;i<80;i++)s(R()*W,R()*H,i%3?p.b1:p.b3)}],
['Ribbon',function(s,p,R){var x,k,i;for(x=0;x<W;x++){var y1=17+8*Math.sin(x/22),y2=17+8*Math.sin(x/22+2.3);for(k=-2;k<=1;k++)s(x,y1+k,p.b1);for(k=-1;k<=1;k++)s(x,y2+k,p.b3);s(x,y2-2,p.b2)}for(i=0;i<50;i++)s(R()*W,R()*H,p.b2)}],
['Storm',function(s,p,R){var x,y,i;for(x=0;x<W;x++){var h=Math.round(3+2*Math.sin(x/7)+Math.sin(x/2.7+1)+(x%29<4?1:0));for(y=0;y<=h;y++)s(x,y,y==h?p.b3:p.b1)}
for(i=0;i<70;i++){x=R()*W;y=8+R()*(H-10);s(x,y,p.b3);s(x-1,y+1,p.b3)}
[[74,24],[236,18]].forEach(function(q){var X=q[0],Y=q[1];line(s,X+4,7,X,Y-8,p.A);line(s,X,Y-8,X+5,Y-8,p.A);line(s,X+5,Y-8,X-2,Y+6,p.A)})}],
['City',function(s,p,R){var x=0,y,i;while(x<W){var w=7+Math.floor(R()*9),h=6+Math.floor(R()*9),c=R()<.5?p.b1:p.D;for(i=0;i<w&&x+i<W;i++)for(y=H-h;y<H;y++)s(x+i,y,c);for(var wx=x+2;wx<x+w-1;wx+=3)for(var wy=H-h+2;wy<H-1;wy+=3)if(R()<.5)s(wx,wy,p.A);x+=w+(R()<.4?1:0)}for(i=0;i<45;i++)s(R()*W,R()*14,i%4?p.b3:p.b2)}],
['Christmas',function(s,p,R){var x,y,i,Lc=['#e5484d','#ffd36b','#43a77a','#4a90d9'];for(x=0;x<W;x++)s(x,0,p.b1);for(x=3;x<W;x+=9){var c=Lc[(x/9|0)%4];s(x,1,c);s(x,2,c)}
for(x=0;x<W;x++){var h=Math.round(2+1.3*Math.sin(x/9)+.8*Math.sin(x/3.1));for(y=H-h-1;y<H;y++)s(x,y,p.b3)}for(i=0;i<70;i++)s(R()*W,3+R()*(H-8),'#fff9f2')}],
['Birthday',function(s,p,R){var x,y,i,Cc=[p.A,p.M,p.L,p.b3];for(x=0;x<W;x++)s(x,0,p.b1);for(var f=0;f<39;f++){var x0=f*8,c=Cc[f%4];for(y=1;y<=4;y++)for(x=x0+y-1;x<=x0+7-y;x++)s(x,y,c)}
var K=[p.A,p.M,p.L,p.b3,p.b2,'#fff9f2'];for(i=0;i<60;i++)s(R()*W,6+R()*(H-7),K[i%6])}],
['Magma',function(s,p,R){var x,y,i;for(x=0;x<W;x++){var hh=Math.round(1+1.2*Math.sin(x/6)+Math.sin(x/17)*1.5);for(y=0;y<=hh;y++)s(x,y,p.b1)}
for(x=0;x<W;x++){var t=H-6+Math.round(1.6*Math.sin(x/11)+Math.sin(x/4.3));s(x,t-1,'#ffd36b');for(y=t;y<H;y++)s(x,y,y<t+2?'#f29a3c':'#e5484d')}
for(i=0;i<55;i++)s(R()*W,6+R()*18,i%3?'#f29a3c':'#ffd36b')}],
['Ice Age',function(s,p,R){var x,y,i;for(x=3;x<W;x+=6+Math.floor(R()*4)){var h=3+Math.floor(R()*6);for(y=0;y<h;y++){var w=Math.max(0,Math.round(2*(1-y/h)));for(var k=-w;k<=w;k++)s(x+k,y,p.b3);s(x,y,y<h-1?p.b2:p.b3)}}
for(x=0;x<W;x++){var hh=Math.round(2+Math.sin(x/10)*1.2+Math.sin(x/3.7)*.7);for(y=H-hh-1;y<H;y++)s(x,y,p.b2)}for(i=0;i<60;i++)s(R()*W,5+R()*(H-9),i%3?p.b3:p.b2)}]];
/* ---------- compose ---------- */
function compose(o){
var pal=PAL[o.pal],cells=[],x,y;for(y=0;y<H;y++){cells.push([]);for(x=0;x<W;x++)cells[y].push(null)}
var set=function(x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<W&&y<H)cells[y][x]=c};
var nm=String(o.name||'').toUpperCase().replace(/[^A-Z0-9 \-_.!]/g,'').slice(0,14),nw=Math.max(0,nm.length*12-2),x0=Math.round((W-nw)/2),y0=10;
BG[o.bg][1](set,pal,rng(hs(BG[o.bg][0])));
if(nm.length)for(y=7;y<=26;y++)for(x=x0-4;x<=x0+nw+3;x++)if(x>=0&&x<W)cells[y][x]=null;
var sp=spr(o.mot[0],o.mot[1]);
[[18,false],[W-18-28,true]].forEach(function(q){for(var j=0;j<14;j++)for(var i=0;i<14;i++){var t=sp[j][q[1]?13-i:i];if(!t)continue;var c=col(t,pal);for(var u=0;u<2;u++)for(var v=0;v<2;v++)set(q[0]+i*2+u,3+j*2+v,c)}});
var tm={},tl=[];
for(var ci=0;ci<nm.length;ci++){var gl=(FONT[nm[ci]]||FONT[' ']).split(',');for(var gy=0;gy<7;gy++)for(var gx=0;gx<5;gx++)if(gl[gy][gx]==='1')for(var u=0;u<2;u++)for(var v=0;v<2;v++){var cx=x0+ci*12+gx*2+u,cy=y0+gy*2+v;tm[cx+','+cy]=1;tl.push([cx,cy])}}
tl.forEach(function(q){if(!tm[(q[0]+1)+','+(q[1]+1)])set(q[0]+1,q[1]+1,pal.D)});
tl.forEach(function(q){set(q[0],q[1],pal.nm)});
var R2=rng(hs('sp'+BG[o.bg][0])),spk=[],tries=0;
while(spk.length<9&&tries++<400){var sx=3+Math.floor(R2()*(W-6)),sy=2+Math.floor(R2()*(H-5));
if(sx>x0-8&&sx<x0+nw+8&&sy>5&&sy<28)continue;if((sx>14&&sx<50)||(sx>W-50&&sx<W-14))continue;spk.push([sx,sy,pal.sp[spk.length%3]])}
var cand=[],seen={};tl.forEach(function(q){[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var k=(q[0]+d[0])+','+(q[1]+d[1]);if(!tm[k]&&!seen[k]){seen[k]=1;cand.push([q[0]+d[0],q[1]+d[1]])}})});
cand.sort(function(a,b){return a[0]-b[0]||a[1]-b[1]});var st=Math.max(1,Math.ceil(cand.length/36)),glow=cand.filter(function(c,i){return i%st===0});
return{cells:cells,pal:pal,spk:spk,glow:glow,name:nm}}
/* ---------- encode (TextMeshPro rich text) ---------- */
function fx(v){var t=v.toFixed(1);return t.replace(/\.0$/,'')}
function px(c){return fx(2+PXW*c)}
function vo(r){return fx(V0-ROW*r)}
function encode(res,o){
var b=res.pal.b0,out='<size=16><font-weight=400><voffset=-19px><pos=306px><mark='+b+'FF padding="1300,1300,135,135"><#00000000>8</color></mark></voffset></font-weight></size><align=left><font-weight=800><size=3.522436><mspace=2.012821px><'+b+'><voffset=20px><pos=618px>8</voffset>';
for(var y=0;y<H;y++){var by={},ord=[];for(var x=0;x<W;){var c=res.cells[y][x];if(!c){x++;continue}var e=x;while(e+1<W&&res.cells[y][e+1]===c)e++;if(!by[c]){by[c]=[];ord.push(c)}by[c].push([x,e-x+1]);x=e+1}
if(!ord.length)continue;out+='<voffset='+vo(y)+'px>';ord.forEach(function(c){out+='<'+c.toLowerCase()+'>';by[c].forEach(function(r){out+='<pos='+px(r[0])+'px>'+new Array(r[1]+1).join('8')});out+='</color>'});out+='</voffset>'}
out+='<voffset=-57px><pos=-8px>8</voffset></color></mspace></size></font-weight>';
var sf=[0,2,4][o.spark],gf=[0,2,4][o.glow];
if((sf&&res.spk.length)||(gf&&res.glow.length)){out+='<size=6><mspace=3.85px>';
if(sf)res.spk.forEach(function(q){out+='<'+q[2].toLowerCase()+'><voffset='+vo(q[1])+'px><pos='+px(q[0])+'px><sprite anim="11,16,'+sf+'" tint=1></voffset></color>'});
if(gf&&res.glow.length){out+='<size=4.2><#fff9ed>';res.glow.forEach(function(q){out+='<voffset='+vo(q[1])+'px><pos='+px(q[0])+'px><sprite anim="11,16,'+gf+'" tint=1></voffset>'});out+='</color></size>'}
out+='</mspace></size>'}
return out+'</align>'}
return{W:W,H:H,PAL:PAL,BG:BG,MOT:MOT,spr:spr,col:col,compose:compose,encode:encode,FX:FX}})();
if(typeof module!=='undefined'&&module.exports)module.exports=CORE;
(function(){
if(typeof document==='undefined')return;
var $=function(i){return document.getElementById(i)},cv=$('pbprev');if(!cv)return;
var L=window.L||function(k,v){return k.replace(/\{(\w+)\}/g,function(m,x){return v&&v[x]!==undefined?v[x]:m})};
var C=CORE,st={name:'SQ99',bg:0,cat:0,mot:0,pal:0,glow:1,spark:1},res,code='',phase=1;
try{var sv=JSON.parse(localStorage.getItem('sq99pb')||'null');if(sv)Object.keys(st).forEach(function(k){if(sv[k]!==undefined)st[k]=sv[k]})}catch(e){}
function cl(v,n){v=parseInt(v,10);return isNaN(v)?0:Math.max(0,Math.min(n-1,v))}
function fix(){st.bg=cl(st.bg,C.BG.length);st.cat=cl(st.cat,C.MOT.length);st.mot=cl(st.mot,C.MOT[st.cat][1].length);st.pal=cl(st.pal,C.PAL.length);st.glow=cl(st.glow,3);st.spark=cl(st.spark,3);st.name=String(st.name).slice(0,14)}
fix();
var ctx=cv.getContext('2d');cv.width=C.W;cv.height=C.H;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function opts(){return{name:st.name,bg:st.bg,mot:[st.cat,st.mot],pal:st.pal,glow:st.glow,spark:st.spark}}
function draw(){var x,y;ctx.fillStyle=res.pal.b0;ctx.fillRect(0,0,C.W,C.H);
for(y=0;y<C.H;y++)for(x=0;x<C.W;x++){var v=res.cells[y][x];if(v){ctx.fillStyle=v;ctx.fillRect(x,y,1,1)}}
if(st.spark)res.spk.forEach(function(q){ctx.fillStyle=q[2];ctx.fillRect(q[0],q[1],1,1);if(phase)[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){ctx.fillRect(q[0]+d[0],q[1]+d[1],1,1)})});
if(st.glow){ctx.fillStyle='#fff9ed';ctx.globalAlpha=phase?.9:.3;res.glow.forEach(function(q){ctx.fillRect(q[0],q[1],1,1)});ctx.globalAlpha=1}}
function thumbs(){var g=$('pbgrid'),pal=C.PAL[st.pal];g.textContent='';C.MOT[st.cat][1].forEach(function(m,i){var b=el('button','pbtile');b.type='button';b.setAttribute('aria-label',m[0]);var c=document.createElement('canvas');c.width=14;c.height=14;var x=c.getContext('2d'),sp=C.spr(st.cat,i);
for(var j=0;j<14;j++)for(var k=0;k<14;k++){var t=sp[j][k];if(t){x.fillStyle=C.col(t,pal);x.fillRect(k,j,1,1)}}
b.appendChild(c);b.appendChild(el('span','',m[0]));b.addEventListener('click',function(){st.mot=i;upd()});g.appendChild(b)})}
function mark(){[].forEach.call($('pbgrid').children,function(b,i){b.className='pbtile'+(i===st.mot?' on':'')});[].forEach.call($('pbpal').children,function(b,i){b.className='pbsw'+(i===st.pal?' on':'')});
['glow','spark'].forEach(function(k){[].forEach.call($('pb'+k).children,function(b,i){b.className=i===st[k]?'on':''})})}
function segs(){[['glow','pbglow'],['spark','pbspark']].forEach(function(a){var h=$(a[1]);h.textContent='';['Off','Slow','Normal'].forEach(function(n,i){var b=el('button','',L(n));b.type='button';b.addEventListener('click',function(){st[a[0]]=i;upd()});h.appendChild(b)})})}
function upd(){fix();var o=opts();res=C.compose(o);code=C.encode(res,o);$('pbcode').value=code;$('pbcount').textContent=L('{n} characters',{n:code.length.toLocaleString('en-US')});draw();thumbs();mark();
try{localStorage.setItem('sq99pb',JSON.stringify(st))}catch(e){}}
$('pbname').value=st.name;$('pbname').addEventListener('input',function(){st.name=this.value;upd()});
var bs=$('pbbg');C.BG.forEach(function(b,i){var o=el('option','',b[0]);o.value=i;bs.appendChild(o)});bs.value=st.bg;bs.addEventListener('change',function(){st.bg=+this.value;upd()});
var cs=$('pbcat');C.MOT.forEach(function(g,i){var o=el('option','',g[0]);o.value=i;cs.appendChild(o)});cs.value=st.cat;cs.addEventListener('change',function(){st.cat=+this.value;st.mot=0;upd()});
var pp=$('pbpal');C.PAL.forEach(function(p,i){var b=el('button','pbsw');b.type='button';b.title=p.n;b.setAttribute('aria-label',p.n);[p.b0,p.M,p.nm].forEach(function(c){var d=el('i');d.style.background=c;b.appendChild(d)});b.addEventListener('click',function(){st.pal=i;upd()});pp.appendChild(b)});
segs();
var cp=$('pbcopy');function done(){cp.textContent=L('Copied!');setTimeout(function(){cp.textContent=L('Copy code')},1600)}
function fb(){var t=$('pbcode');t.focus();t.select();try{document.execCommand('copy')}catch(e){}done()}
cp.addEventListener('click',function(){try{navigator.clipboard.writeText(code).then(done,fb)}catch(e){fb()}});
$('pbrand').addEventListener('click',function(){var r=function(n){return Math.floor(Math.random()*n)};st.bg=r(C.BG.length);st.cat=r(C.MOT.length);st.mot=r(C.MOT[st.cat][1].length);st.pal=r(C.PAL.length);st.glow=r(3);st.spark=r(3);bs.value=st.bg;cs.value=st.cat;upd()});
setInterval(function(){if(!cv.offsetParent||!(st.glow||st.spark)||!res)return;phase^=1;draw()},500);
if(window.I18N)I18N.onChange(function(){segs();cp.textContent=L('Copy code');$('pbrand').textContent=L('Random');$('pbcount').textContent=L('{n} characters',{n:code.length.toLocaleString('en-US')});mark()});
upd();
})();
