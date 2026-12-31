const $=id=>document.getElementById(id);
const GIF_DURATION=6560;
const TIME_ZONE='America/Argentina/Buenos_Aires';
let snapped=false,gifStarted=false,targetTime=nextArgentinaMidnight();
function nextArgentinaMidnight(){
  const parts=new Intl.DateTimeFormat('en-CA',{timeZone:TIME_ZONE,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const get=t=>Number(parts.find(p=>p.type===t).value);
  return Date.UTC(get('year'),get('month')-1,get('day')+1,3,0,0);
}
function startGif(){
  if(gifStarted||snapped)return;
  gifStarted=true;
  $('snapGif').src='iron-man-snap%20(1).gif';
  $('snap').classList.remove('hidden');
  $('snap').classList.add('preparing');
}
function playSound(){
  try{const C=window.AudioContext||window.webkitAudioContext;if(C){const c=new C(),o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.setValueAtTime(950,c.currentTime);o.frequency.exponentialRampToValueAtTime(180,c.currentTime+.13);g.gain.setValueAtTime(.22,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.18);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.19)}}catch(e){}
}
function doSnap(){
  if(snapped)return;
  if(!gifStarted)startGif();
  snapped=true;
  $('countdown').classList.add('hidden');
  $('snap').classList.remove('hidden','preparing');
  $('subtitle').textContent='NO HAY VUELTA ATRÁS';
  $('manual').classList.add('hidden');
  document.querySelector('.hint').classList.add('hidden');
  document.title='SNAP!';
  playSound();
}
function tick(){
  if(snapped)return;
  const ms=targetTime-Date.now();
  if(ms<=0){doSnap();return}
  if(ms<=GIF_DURATION)startGif();
  const h=Math.floor(ms/3600000),m=Math.floor(ms%3600000/60000),s=Math.floor(ms%60000/1000);
  $('hours').textContent=String(h).padStart(2,'0');
  $('minutes').textContent=String(m).padStart(2,'0');
  $('seconds').textContent=String(s).padStart(2,'0');
}
$('manual').addEventListener('click',doSnap);
document.addEventListener('keydown',e=>{if(e.ctrlKey&&e.key.toLowerCase()==='a'){e.preventDefault();doSnap()}});
const initialDelay=targetTime-Date.now()-GIF_DURATION;
if(initialDelay>0)setTimeout(startGif,initialDelay);else startGif();
tick();setInterval(tick,25);
