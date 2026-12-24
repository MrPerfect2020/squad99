(function(){
'use strict';
var GLYPHS={
A:".##.|#..#|####|#..#|#..#",B:"###.|#..#|###.|#..#|###.",C:".###|#...|#...|#...|.###",D:"###.|#..#|#..#|#..#|###.",E:"####|#...|###.|#...|####",F:"####|#...|###.|#...|#...",G:".###|#...|#.##|#..#|.###",H:"#..#|#..#|####|#..#|#..#",I:"###|.#.|.#.|.#.|###",J:"..##|...#|...#|#..#|.##.",K:"#..#|#.#.|##..|#.#.|#..#",L:"#...|#...|#...|#...|####",M:"#...#|##.##|#.#.#|#...#|#...#",N:"#..#|##.#|##.#|#.##|#..#",O:".##.|#..#|#..#|#..#|.##.",P:"###.|#..#|###.|#...|#...",Q:".##.|#..#|#..#|#.#.|.#.#",R:"###.|#..#|###.|#.#.|#..#",S:".###|#...|.##.|...#|###.",T:"#####|..#..|..#..|..#..|..#..",U:"#..#|#..#|#..#|#..#|.##.",V:"#...#|#...#|#...#|.#.#.|..#..",W:"#...#|#...#|#.#.#|##.##|#...#",X:"#..#|#..#|.##.|#..#|#..#",Y:"#...#|.#.#.|..#..|..#..|..#..",Z:"####|...#|.##.|#...|####",
'0':".##.|#.##|##.#|#..#|.##.",'1':".#.|##.|.#.|.#.|###",'2':"###.|...#|.##.|#...|####",'3':"###.|...#|.##.|...#|###.",'4':"#..#|#..#|####|...#|...#",'5':"####|#...|###.|...#|###.",'6':".##.|#...|###.|#..#|.##.",'7':"####|...#|..#.|.#..|.#..",'8':".##.|#..#|.##.|#..#|.##.",'9':".##.|#..#|.###|...#|.##.",
' ':"..|..|..|..|..",'!':"#|#|#|.|#",'-':"...|...|###|...|..."
};
var PALETTES={
'SQUAD 99':['#ff4a2e','#070606','#8b1614'],
'Mint':['#98ffb3','#000000','#552542'],
'Blood red':['#ff3b3b','#140000','#5a1010'],
'Gold':['#ffd447','#1a1200','#6b4e00'],
'Ice blue':['#6fe3ff','#001020','#123c66'],
'Purple neon':['#d77bff','#0d0018','#3d1466'],
'Rainbow letters':['rainbow','#000000','#333355'],
'Toxic zombie':['#b6ff00','#0b1400','#2f4a00'],
'Fire':['#ff8a1f','#1c0500','#8a1c00'],
'Pink candy':['#ff6fb5','#22000f','#7a1548'],
'Black on gold':['#111111','#ffc83d','#8a5a00'],
'White on red':['#ffffff','#a80f18','#3a0005'],
'Ghost white':['#f2f2f2','#000000','#555555']
};
var RAINBOW=['#ff4d6d','#ffd447','#4dffb8','#4db8ff','#d77bff'];
var WIDTH=74, SPRITES=['13,16,','12,15,','11,14,'];
var OPTIONS={
fx:['Solid','Two-tone fade','Rainbow rows','Rainbow letters','3D shadow','Cut-out block','Candy stripes','Sparkle'],
back:['Plain','Polka dots','Diagonal lines','Checker','Side bars','Scan lines'],
frame:['Disco blinking','Disco wave','Solid','Checker','Dashes','Rainbow stripes','Dotted lights','Double line','No border']
};
var ids={style:'tgstyle',fg:'tgc0',bg:'tgc1',accent:'tgc2',text:'tgtext',lamp:'tglamp',fx:'tgfx',back:'tgback',frame:'tgframe',speed:'tgspeed',bright:'tgbright',view:'tgview',out:'tgout',info:'tginfo',random:'tgrand',copy:'tgcopy'};
function el(name){return document.getElementById(ids[name])}
function addOptions(select,values){values.forEach(function(value){select.add(new Option(value))})}
Object.keys(PALETTES).forEach(function(name){el('style').add(new Option(name))});
Object.keys(OPTIONS).forEach(function(key){addOptions(el(key),OPTIONS[key])});
function applyPalette(){
var colors=PALETTES[el('style').value];
el('fg').value=(colors[0]==='rainbow'?'#ffffff':colors[0]).toLowerCase();
el('bg').value=colors[1].toLowerCase();
el('accent').value=colors[2].toLowerCase();
if(colors[0]==='rainbow')el('fx').selectedIndex=3;
}
function makeRows(){
var mask=[[],[],[]],bad=[],allLines=el('text').value.toUpperCase().split('\n').map(function(line){return line.trim()}).filter(Boolean),lines=allLines.slice(0,3);
if(allLines.length>3)bad.push('Only the first 3 non-empty lines are shown.');
lines.forEach(function(line,index){
var glyphRows=['','','','',''];
for(var c=0;c<line.length;c++){
var glyph=GLYPHS[line[c]];
if(!glyph){if(bad.indexOf(line[c])<0)bad.push(line[c]);continue}
var parsed=glyph.split('|'),gap=glyphRows[0]?'.':'';
if(glyphRows[0].length+gap.length+parsed[0].length>68){bad.push('Line '+(index+1)+' is too long; remaining text was omitted.');break}
glyphRows=glyphRows.map(function(row,rowIndex){return row+gap+parsed[rowIndex]});
}
if(glyphRows[0])glyphRows.forEach(function(row){var offset=Math.floor((WIDTH-row.length)/2);mask.push(('.'.repeat(offset)+row).padEnd(WIDTH,'.'))});
mask.push([]);
});
var on=function(x,y){return Boolean(mask[y]&&mask[y][x]==='#')};
var lamp=el('lamp').selectedIndex,fx=el('fx').selectedIndex,back=el('back').selectedIndex;
var rows=mask.map(function(row,y){
return Array.from({length:WIDTH},function(_,x){
if(on(x,y)&&lamp&&(lamp!==2||!(on(x-1,y)&&on(x+1,y)&&on(x,y-1)&&on(x,y+1)))){
return '*'+[0,0,(x+y)%3,Math.floor(x/3)%3,Math.floor(Math.abs(x-WIDTH/2)/3)%3,(x*7+y*5)%3][lamp];
}
if(on(x,y)){
return [el('fg').value,y%6<3?el('fg').value:el('accent').value,RAINBOW[y%5],RAINBOW[Math.floor(x/5)%5],el('fg').value,el('bg').value,(x+y)%4<2?el('fg').value:el('accent').value,(x*7+y*3)%5?el('fg').value:'#ffffff'][fx];
}
if(fx===4&&on(x-1,y-1))return el('accent').value;
if(fx===5&&y>1&&y<mask.length-1&&x>1&&x<WIDTH-2)return el('fg').value;
return [false,x%4===0&&y%2===0,(x+y)%8===0,(Math.floor(x/2)+y)%2===0,x<3||x>WIDTH-4,y%2===0][back]?el('accent').value:el('bg').value;
});
});
return {rows:rows,bad:bad};
}
function makeCode(rows){
var fg=el('fg').value,bg=el('bg').value,accent=el('accent').value,fx=el('fx').selectedIndex,frame=el('frame').selectedIndex,speed=el('speed').value,bright=el('bright').checked;
var borderColors=Array.from({length:68},function(_,i){return [accent,accent,accent,i%4<2?accent:fg,i%6<4?accent:bg,RAINBOW[(i>>2)%5],i%2?bg:fg,accent,bg][frame]});
function run(items){
var output='';
for(var i=0;i<items.length;){
var animated=typeof items[i]==='string'&&items[i][0]==='*',j=i+1;
while(j<items.length&&(animated?(typeof items[j]==='string'&&items[j][0]==='*'):items[j]===items[i]))j++;
if(animated){
output+='<mark='+accent+'><color='+(bright?'#FFFFFF':fg)+'>'+items.slice(i,j).map(function(item){return '<sprite anim="'+SPRITES[Number(item[1])]+speed+'" tint=1>'}).join('')+'<color='+fg+'></mark>';
}else{
output+='<mark='+items[i]+'>'+'.'.repeat(j-i)+'</mark>';
}
i=j;
}
return output;
}
var strip='<mark='+bg+'>...</mark><mark='+accent+'>'+(bright?'<color=#FFFFFF>':'')+borderColors.map(function(_,index){return '<sprite anim="'+SPRITES[frame?Math.floor(index/6)%3:index%3]+speed+'" tint=1>'}).join('')+(bright?'<color='+fg+'>':'')+'</mark><mark='+bg+'>...</mark>';
var codeRows=rows.map(run);
if(frame!==8){
var extra=frame===7?[strip,strip]:[strip];
codeRows.splice(1,0,...extra);
codeRows.push(...extra,run(Array(WIDTH).fill(bg)));
}
return '<align=left><size=5><line-height=12.8><mspace=8><color='+fg+'>'+codeRows.join('\n');
}
var last,tick=0;
function paint(){
if(!last)return;
var canvas=el('view'),context=canvas.getContext('2d');
if(!context)throw new Error('Canvas is not supported in this browser.');
canvas.width=WIDTH*8;canvas.height=last.view.length*13;
last.view.forEach(function(row,y){
for(var x=0;x<WIDTH;x++){
var isStrip=row==='S',cell=isStrip?(x<3||x>70?last.bg:last.columns[x-3]):row[x];
context.fillStyle=cell||last.bg;
context.fillRect(x*8,y*13,8,13);
if(!isStrip&&cell&&cell[0]==='*'){
context.fillStyle=last.accent;
context.fillRect(x*8,y*13,8,13);
context.fillStyle=(Number(cell[1])+tick)%(last.lamp===1?2:3)?last.fg:'#ffffff';
context.globalAlpha=(Number(cell[1])+tick)%(last.lamp===1?2:3)===1?.35:1;
context.fillRect(x*8+1,y*13+2,6,9);
context.globalAlpha=1;
}
}
if(row==='S'&&last.frame<2){
for(var i=3;i<71;i++){
context.fillStyle=RAINBOW[((last.frame?Math.floor((i-3)/6):i)+tick)%5];
context.fillRect(i*8+1,y*13+3,6,7);
}
}
});
}
function draw(){
var result=makeRows(),rows=result.rows,frame=el('frame').selectedIndex;
el('out').value=makeCode(rows);
var notices=[];
if(result.bad.length)notices.push('Skipped: '+result.bad.join(', '));
if(el('out').value.length>20000)notices.push('TOO LONG: use shorter text or Sparkling edges.');
el('info').textContent=el('out').value.length.toLocaleString()+' / 20,000 characters'+(notices.length?' · '+notices.join(' · '):'');
var view=rows.slice();
if(frame!==8){
var strips=frame===7?['S','S']:['S'];
view.splice(1,0,...strips);
view.push(...strips,Array(WIDTH).fill(el('bg').value));
}
last={view:view,bg:el('bg').value,columns:Array.from({length:68},function(_,i){return [el('accent').value,el('accent').value,el('accent').value,i%4<2?el('accent').value:el('fg').value,i%6<4?el('accent').value:el('bg').value,RAINBOW[(i>>2)%5],i%2?el('bg').value:el('fg').value,el('accent').value,el('bg').value][frame]}),frame:frame,lamp:el('lamp').selectedIndex,fg:el('fg').value,accent:el('accent').value};
paint();
}
el('style').addEventListener('change',function(){applyPalette();draw()});
['text','fg','bg','accent','lamp','fx','back','frame','speed','bright'].forEach(function(name){el(name).addEventListener(name==='text'?'input':'change',draw)});
el('random').addEventListener('click',function(){
['style','fx','back','frame'].forEach(function(name){el(name).selectedIndex=Math.floor(Math.random()*el(name).options.length)});
var effect=el('fx').selectedIndex;
applyPalette();
el('fx').selectedIndex=effect;
draw();
});
el('copy').addEventListener('click',async function(){
var output=el('out'),copied=false;
if(navigator.clipboard&&navigator.clipboard.writeText){
try{await navigator.clipboard.writeText(output.value);copied=true}catch(error){copied=false}
}
if(!copied){
output.focus();
output.select();
copied=document.execCommand('copy');
}
el('info').textContent=copied?'Code copied to clipboard.':'Copy failed. Select the generated code and copy it manually.';
});
el('style').selectedIndex=0;
el('frame').selectedIndex=2;
applyPalette();
draw();
var reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
window.setInterval(function(){
if(document.hidden||reduceMotion.matches||!last||!(last.frame<2||last.lamp)){return}
tick++;
paint();
},400);
})();
