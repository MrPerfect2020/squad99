(function(){
'use strict';
var GROUPS=[
{name:'Europe',cities:[['Stockholm','Sweden','Europe/Stockholm'],['London','United Kingdom','Europe/London'],['Berlin','Germany','Europe/Berlin'],['Paris','France','Europe/Paris'],['Madrid','Spain','Europe/Madrid'],['Rome','Italy','Europe/Rome'],['Lisbon','Portugal','Europe/Lisbon'],['Oslo','Norway','Europe/Oslo'],['Helsinki','Finland','Europe/Helsinki'],['Warsaw','Poland','Europe/Warsaw'],['Amsterdam','Netherlands','Europe/Amsterdam'],['Istanbul','Türkiye','Europe/Istanbul'],['Kyiv','Ukraine','Europe/Kyiv'],['Moscow','Russia','Europe/Moscow']]},
{name:'North America',cities:[['New York','United States','America/New_York'],['Chicago','United States','America/Chicago'],['Denver','United States','America/Denver'],['Los Angeles','United States','America/Los_Angeles'],['Toronto','Canada','America/Toronto'],['Vancouver','Canada','America/Vancouver'],['Mexico City','Mexico','America/Mexico_City']]},
{name:'South America',cities:[['São Paulo','Brazil','America/Sao_Paulo'],['Buenos Aires','Argentina','America/Argentina/Buenos_Aires'],['Santiago','Chile','America/Santiago'],['Bogotá','Colombia','America/Bogota'],['Lima','Peru','America/Lima']]},
{name:'Asia',cities:[['Kolkata','India','Asia/Kolkata'],['Shanghai','China','Asia/Shanghai'],['Tokyo','Japan','Asia/Tokyo'],['Seoul','South Korea','Asia/Seoul'],['Manila','Philippines','Asia/Manila'],['Jakarta','Indonesia','Asia/Jakarta'],['Bangkok','Thailand','Asia/Bangkok'],['Singapore','Singapore','Asia/Singapore'],['Hanoi','Vietnam','Asia/Ho_Chi_Minh'],['Karachi','Pakistan','Asia/Karachi'],['Kuala Lumpur','Malaysia','Asia/Kuala_Lumpur']]},
{name:'Oceania',cities:[['Sydney','Australia','Australia/Sydney'],['Perth','Australia','Australia/Perth'],['Auckland','New Zealand','Pacific/Auckland']]},
{name:'Africa & Middle East',cities:[['Johannesburg','South Africa','Africa/Johannesburg'],['Cairo','Egypt','Africa/Cairo'],['Lagos','Nigeria','Africa/Lagos'],['Casablanca','Morocco','Africa/Casablanca'],['Riyadh','Saudi Arabia','Asia/Riyadh'],['Dubai','United Arab Emirates','Asia/Dubai'],['Jerusalem','Israel','Asia/Jerusalem']]}
];
var MAP_CITIES=[['Los Angeles',34.05,-118.24],['New York',40.71,-74.01],['São Paulo',-23.55,-46.63],['London',51.51,-0.13],['Stockholm',59.33,18.07],['Johannesburg',-26.20,28.04],['Dubai',25.20,55.27],['Kolkata',22.57,88.36],['Tokyo',35.68,139.69],['Sydney',-33.87,151.21],['Auckland',-36.85,174.76]];
var SERVER_UTC_OFFSET_MINUTES=-120;
var localZone=Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC';
var current=new Date(),live=true,mode='server',formatters=Object.create(null),cityEntries=[];
var $=function(id){return document.getElementById(id)};
function formatter(zone,kind){
var key=zone+'.'+kind;
if(!formatters[key]){
var options=kind==='clock'?{hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}:
kind==='parts'?{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}:
{weekday:'short',month:'short',day:'numeric',year:'numeric'};
formatters[key]=new Intl.DateTimeFormat('en-GB',Object.assign({timeZone:zone},options));
}
return formatters[key];
}
function partsAt(date,zone){
var parts=formatter(zone,'parts').formatToParts(date),result={};
parts.forEach(function(part){if(part.type!=='literal')result[part.type]=Number(part.value)});
return result;
}
function offsetAt(date,zone){
var part=partsAt(date,zone),rounded=Math.floor(date.getTime()/1000)*1000;
return Math.round((Date.UTC(part.year,part.month-1,part.day,part.hour,part.minute,part.second)-rounded)/60000);
}
function formatOffset(minutes){
var sign=minutes<0?'-':'+',absolute=Math.abs(minutes);
return 'UTC'+sign+String(Math.floor(absolute/60)).padStart(2,'0')+':'+String(absolute%60).padStart(2,'0');
}
function formatTimeDifference(minutes){
var sign=minutes<0?'-':'+',absolute=Math.abs(minutes);
return sign+String(Math.floor(absolute/60)).padStart(2,'0')+':'+String(absolute%60).padStart(2,'0');
}
function serverTimeDate(date){
return new Date(date.getTime()+SERVER_UTC_OFFSET_MINUTES*60000);
}
function dayDifference(date,zone){
var local=partsAt(date,zone),server=serverTimeDate(date),localDay=Date.UTC(local.year,local.month-1,local.day),serverDay=Date.UTC(server.getUTCFullYear(),server.getUTCMonth(),server.getUTCDate());
return Math.round((localDay-serverDay)/86400000);
}
function isDaylight(date,latitude,longitude){
// Estimate solar elevation so map markers follow seasonal sunrise and sunset.
var year=date.getUTCFullYear(),yearStart=Date.UTC(year,0,1),dayOfYear=Math.floor((Date.UTC(year,date.getUTCMonth(),date.getUTCDate())-yearStart)/86400000)+1;
var utcMinutes=date.getUTCHours()*60+date.getUTCMinutes()+date.getUTCSeconds()/60;
var gamma=2*Math.PI/365*(dayOfYear-1+(utcMinutes/60-12)/24),cos=Math.cos,sin=Math.sin;
var equation=229.18*(.000075+.001868*cos(gamma)-.032077*sin(gamma)-.014615*cos(2*gamma)-.040849*sin(2*gamma));
var declination=.006918-.399912*cos(gamma)+.070257*sin(gamma)-.006758*cos(2*gamma)+.000907*sin(2*gamma)-.002697*cos(3*gamma)+.00148*sin(3*gamma);
var solarMinutes=((utcMinutes+equation+4*longitude)%1440+1440)%1440;
var hourAngle=(solarMinutes/4-180)*Math.PI/180,lat=latitude*Math.PI/180;
var elevationSine=sin(lat)*sin(declination)+cos(lat)*cos(declination)*cos(hourAngle);
return elevationSine>Math.sin(-.833*Math.PI/180);
}
function dayLabel(difference){
if(difference===0)return '';
if(difference===1)return 'NEXT DAY';
if(difference===-1)return 'PREVIOUS DAY';
return (difference>0?'+':'')+difference+' DAYS';
}
function makeCityCards(){
var root=$('st-world');
GROUPS.forEach(function(group){
var section=document.createElement('section');
section.className='st-region';
var heading=document.createElement('h5');
heading.textContent=group.name;
var grid=document.createElement('div');
grid.className='st-cities';
group.cities.forEach(function(city){
var card=document.createElement('article');
card.className='st-city';
card.dataset.search=(city[0]+' '+city[1]+' '+group.name).toLowerCase();
var heading=document.createElement('h6');
heading.textContent=city[0];
var country=document.createElement('span');
country.className='st-city-country';
country.textContent=city[1];
var time=document.createElement('strong');
time.className='st-city-time';
var offset=document.createElement('span');
offset.className='st-city-offset';
var day=document.createElement('span');
day.className='st-day-change';
card.appendChild(heading);
card.appendChild(country);
card.appendChild(time);
card.appendChild(offset);
card.appendChild(day);
grid.appendChild(card);
cityEntries.push({name:city[0],country:city[1],card:card,time:time,offset:offset,day:day,zone:city[2]});
});
section.appendChild(heading);
section.appendChild(grid);
root.appendChild(section);
});
}
function makeMapNodes(){
var root=$('st-map-nodes');
MAP_CITIES.forEach(function(location){
var city=cityEntries.find(function(entry){return entry.name===location[0]});
if(!city)return;
var button=document.createElement('button');
button.type='button';
button.className='st-map-node';
if(location[2]>150)button.classList.add('is-edge-right');
button.style.left=((location[2]+180)/360*100)+'%';
button.style.top=((90-location[1])/180*100)+'%';
button.dataset.latitude=location[1];
button.dataset.longitude=location[2];
button.setAttribute('aria-label','Jump to '+city.name+', '+city.country+' clock');
var marker=document.createElement('span');
marker.className='st-map-marker';
var label=document.createElement('span');
label.className='st-map-name';
label.textContent=city.name;
button.appendChild(marker);
button.appendChild(label);
button.addEventListener('click',function(){
if($('st-search').value){$('st-search').value='';$('st-search').dispatchEvent(new Event('input'))}
city.card.scrollIntoView({block:'center'});
});
root.appendChild(button);
city.mapButton=button;
});
}
function inputDateTime(){
var date=$('st-date').value,time=$('st-time').value;
if(!date||!time)return null;
var parsed=new Date(date+'T'+time+(mode==='server'?':00Z':':00'));
if(mode==='server')parsed=new Date(parsed.getTime()-SERVER_UTC_OFFSET_MINUTES*60000);
return Number.isNaN(parsed.getTime())?null:parsed;
}
function dateInputValue(date,zone){
var part=partsAt(date,zone);
return String(part.year).padStart(4,'0')+'-'+String(part.month).padStart(2,'0')+'-'+String(part.day).padStart(2,'0');
}
function timeInputValue(date,zone){
var part=partsAt(date,zone);
return String(part.hour).padStart(2,'0')+':'+String(part.minute).padStart(2,'0');
}
function updateControls(){
var displayDate=mode==='server'?serverTimeDate(current):current,zone=mode==='server'?'UTC':localZone;
if(document.activeElement!==$('st-date'))$('st-date').value=dateInputValue(displayDate,zone);
if(document.activeElement!==$('st-time'))$('st-time').value=timeInputValue(displayDate,zone);
$('st-date-label').textContent=mode==='server'?'Server date (ST)':'Your local date';
$('st-time-label').textContent=mode==='server'?'Server time (ST)':'Your local time';
$('st-mode-server').setAttribute('aria-pressed',mode==='server'?'true':'false');
$('st-mode-local').setAttribute('aria-pressed',mode==='local'?'true':'false');
$('st-go-live').setAttribute('aria-pressed',live?'true':'false');
$('st-go-live').textContent=live?'LIVE':'Use current time';
$('st-live-label').textContent=live?'LIVE SERVER TIME':'SELECTED SERVER TIME';
}
function update(){
if(live)current=new Date();
updateControls();
$('st-clock').textContent=formatter('UTC','clock').format(serverTimeDate(current));
$('st-server-date').textContent=formatter('UTC','date').format(serverTimeDate(current));
$('st-local-clock').textContent=formatter(localZone,'clock').format(current);
$('st-local-zone').textContent=localZone;
var localOffset=offsetAt(current,localZone),difference=localOffset-SERVER_UTC_OFFSET_MINUTES;
$('st-local-difference').textContent=formatTimeDifference(difference)+' from Server Time'+(dayDifference(current,localZone)?' · '+dayLabel(dayDifference(current,localZone)):'');
cityEntries.forEach(function(city){
city.time.textContent=formatter(city.zone,'clock').format(current);
city.offset.textContent=formatOffset(offsetAt(current,city.zone));
var label=dayLabel(dayDifference(current,city.zone));
city.day.textContent=label;
city.day.hidden=!label;
if(city.mapButton){
var isDay=isDaylight(current,Number(city.mapButton.dataset.latitude),Number(city.mapButton.dataset.longitude));
city.mapButton.classList.toggle('is-day',isDay);
city.mapButton.classList.toggle('is-night',!isDay);
city.mapButton.title=city.name+': '+formatter(city.zone,'clock').format(current)+' · '+(isDay?'daylight':'night');
}
});
}
function setManual(date){
live=false;
current=date;
$('st-status').textContent='';
update();
}
function onInputChange(){
live=false;
var parsed=inputDateTime();
if(!parsed){$('st-status').textContent='Enter a valid date and time.';updateControls();return}
current=parsed;
$('st-status').textContent='';
update();
}
function setMode(next){
if(mode===next)return;
mode=next;
$('st-status').textContent='';
update();
}
makeCityCards();
makeMapNodes();
update();
$('st-mode-server').addEventListener('click',function(){setMode('server')});
$('st-mode-local').addEventListener('click',function(){setMode('local')});
[$('st-date'),$('st-time')].forEach(function(input){input.addEventListener('input',onInputChange);input.addEventListener('change',onInputChange)});
$('st-back').addEventListener('click',function(){setManual(new Date((live?Date.now():current.getTime())-15*60000))});
$('st-forward').addEventListener('click',function(){setManual(new Date((live?Date.now():current.getTime())+15*60000))});
$('st-go-live').addEventListener('click',function(){live=true;$('st-status').textContent='Showing the live server clock.';update()});
document.querySelectorAll('[data-hour]').forEach(function(button){
button.addEventListener('click',function(){
var date=serverTimeDate(current),hour=Number(button.dataset.hour);
setManual(new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth(),date.getUTCDate(),hour,0,0)-SERVER_UTC_OFFSET_MINUTES*60000));
});
});
$('st-search').addEventListener('input',function(){
var query=$('st-search').value.trim().toLowerCase();
var visibleRegions=0;
document.querySelectorAll('.st-region').forEach(function(region){
var visible=0;
region.querySelectorAll('.st-city').forEach(function(card){var match=card.dataset.search.indexOf(query)>=0;card.hidden=!match;if(match)visible++});
region.hidden=!visible;
if(visible)visibleRegions++;
});
$('st-no-results').hidden=visibleRegions>0;
});
$('st-copy').addEventListener('click',async function(){
var serverNow=serverTimeDate(current);
var text=formatter('UTC','date').format(serverNow)+' '+timeInputValue(serverNow,'UTC')+' ST ('+formatOffset(SERVER_UTC_OFFSET_MINUTES)+')';
var copied=false;
if(navigator.clipboard&&navigator.clipboard.writeText){
try{await navigator.clipboard.writeText(text);copied=true}catch(error){copied=false}
}
if(!copied){
var field=document.createElement('textarea');
field.value=text;
field.style.position='fixed';
field.style.opacity='0';
document.body.appendChild(field);
field.select();
copied=document.execCommand('copy');
field.remove();
}
$('st-status').textContent=copied?'Server time copied.':'Copy failed. Select the server time and copy it manually.';
});
window.setInterval(update,1000);
})();
