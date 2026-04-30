(function(){
"use strict";
const TEAMS = [
  {id:"csk", name:"CHENNAI SUPER KINGS", color:"#F9CD05", glow:"rgba(249,205,5,0.6)", titles:5, captain:"MS Dhoni / R Gaikwad", stadium:"M. A. Chidambaram", legacy:"The most consistent franchise in IPL history. Masters of the slow pitch and tactical brilliance under Thala.", moons:["ðŸ’›","ðŸ¦","ðŸ"]},
  {id:"mi", name:"MUMBAI INDIANS", color:"#004BA0", glow:"rgba(0,75,160,0.6)", titles:5, captain:"Hardik Pandya", stadium:"Wankhede Stadium", legacy:"The undisputed powerhouse. Known for unearthing generational talents and turning seasons around from the brink.", moons:["ðŸ’™","ðŸŒªï¸","ðŸ†"]},
  {id:"kkr", name:"KOLKATA KNIGHT RIDERS", color:"#3A225D", glow:"rgba(58,34,93,0.6)", titles:3, captain:"Shreyas Iyer", stadium:"Eden Gardens", legacy:"The team of mystery spinners and explosive power-hitters. A flair for the dramatic in the city of joy.", moons:["ðŸ’œ","ðŸŽ­","âš”ï¸"]},
  {id:"rcb", name:"ROYAL CHALLENGERS BENGALURU", color:"#EC1C24", glow:"rgba(236,28,36,0.6)", titles:0, captain:"Faf du Plessis", stadium:"M. Chinnaswamy", legacy:"The most passionate fanbase in the universe. Star-studded lineups, record-breaking scores, and eternal hope.", moons:["â¤ï¸","ðŸ‘‘","ðŸ”¥"]},
  {id:"srh", name:"SUNRISERS HYDERABAD", color:"#F26522", glow:"rgba(242,101,34,0.6)", titles:1, captain:"Pat Cummins", stadium:"Rajiv Gandhi Intl.", legacy:"Traditionally bowling heavyweights, now feared for their record-breaking, ruthless opening batting assaults.", moons:["ðŸ§¡","ðŸ¦…","ðŸ’¥"]},
  {id:"rr", name:"RAJASTHAN ROYALS", color:"#EA1A85", glow:"rgba(234,26,133,0.6)", titles:1, captain:"Sanju Samson", stadium:"Sawai Mansingh", legacy:"The first-ever champions. Moneyball pioneers who consistently punch above their weight with young talent.", moons:["ðŸ’–","ðŸ›¡ï¸","ðŸ‘‘"]},
  {id:"dc", name:"DELHI CAPITALS", color:"#00008B", glow:"rgba(0,0,139,0.6)", titles:0, captain:"Rishabh Pant", stadium:"Arun Jaitley", legacy:"A team rebuilt around aggressive young Indian core. Still chasing the ultimate glory but always a threat.", moons:["ðŸ’™","ðŸ…","âš¡"]},
  {id:"pbks", name:"PUNJAB KINGS", color:"#ED1B24", glow:"rgba(237,27,36,0.6)", titles:0, captain:"Shikhar Dhawan", stadium:"PCA Stadium", legacy:"The entertainers. High scoring games, frequent nail-biters, and a history of dramatic super-overs.", moons:["â¤ï¸","ðŸ¦","âš”ï¸"]},
  {id:"lsg", name:"LUCKNOW SUPER GIANTS", color:"#18A2D8", glow:"rgba(24,162,216,0.6)", titles:0, captain:"KL Rahul", stadium:"Ekana Stadium", legacy:"The new kids on the block who made playoffs in their first two seasons. Tactical and balanced.", moons:["ðŸ©µ","ðŸ¦…","ðŸ"]},
  {id:"gt", name:"GUJARAT TITANS", color:"#1B2133", glow:"rgba(27,33,51,0.8)", titles:1, captain:"Shubman Gill", stadium:"Narendra Modi Stadium", legacy:"Champions in their debut season. A machine-like efficiency with a knack for finishing close games.", moons:["ðŸ¤","âš¡","ðŸ†"]}
];
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');
let stars = [];
function initStars(){
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  stars = [];
  for(let i=0;i<500;i++){
    stars.push({x:Math.random()*canvas.width, y:Math.random()*canvas.height, z:Math.random()*2});
  }
}
function drawStars(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  stars.forEach(s => {
    s.y += s.z * 0.2;
    if(s.y > canvas.height) { s.y = 0; s.x = Math.random()*canvas.width; }
    ctx.fillStyle = `rgba(255,255,255,${s.z/2})`;
    ctx.fillRect(s.x, s.y, s.z, s.z);
  });
  requestAnimationFrame(drawStars);
}
initStars(); drawStars(); window.addEventListener('resize', initStars);
const orbitsContainer = document.getElementById('orbits-container');
const teamNav = document.getElementById('team-nav');
TEAMS.forEach((team, index) => {
  const radius = 120 + (index * 40); 
  const angle = (index / TEAMS.length) * Math.PI * 2;
  const orbit = document.createElement('div');
  orbit.className = 'orbit-ring';
  orbit.style.width = (radius*2)+'px';
  orbit.style.height = (radius*2)+'px';
  orbit.style.animationDuration = (20 + index*5) + 's';
  const wrapper = document.createElement('div');
  wrapper.className = 'planet-wrapper';
  wrapper.style.left = '50%'; wrapper.style.top = '0';
  const planet = document.createElement('div');
  planet.className = 'planet';
  planet.style.background = `radial-gradient(circle at 30% 30%, ${team.color}, #000)`;
  planet.style.color = team.color;
  const label = document.createElement('div');
  label.className = 'planet-label';
  label.textContent = team.name.split(' ')[0];
  wrapper.appendChild(planet);
  wrapper.appendChild(label);
  orbit.appendChild(wrapper);
  orbitsContainer.appendChild(orbit);
  wrapper.addEventListener('click', () => openDetail(team));
  const btn = document.createElement('button');
  btn.className = 'nav-btn';
  btn.style.background = team.color;
  btn.style.color = team.color;
  btn.title = team.name;
  btn.addEventListener('click', () => {
    if(document.getElementById('solar-system').classList.contains('hidden')){
      openDetail(team);
    } else {
      openDetail(team);
    }
  });
  teamNav.appendChild(btn);
});
const solarSystem = document.getElementById('solar-system');
const detailView = document.getElementById('system-detail');
const detailPlanet = document.getElementById('detail-planet');
const moonsContainer = document.getElementById('moons-container');
function openDetail(team){
  solarSystem.classList.add('hidden');
  detailView.classList.remove('hidden');
  document.documentElement.style.setProperty('--team-color', team.color);
  document.documentElement.style.setProperty('--team-glow', team.glow);
  document.getElementById('team-name').textContent = team.name;
  document.getElementById('team-titles').textContent = team.titles;
  document.getElementById('team-captain').textContent = team.captain;
  document.getElementById('team-stadium').textContent = team.stadium;
  document.getElementById('legacy-text').textContent = team.legacy;
  moonsContainer.innerHTML = '';
  team.moons.forEach((moonIcon, i) => {
    const angle = (i / team.moons.length) * Math.PI * 2;
    const r = 180;
    const moon = document.createElement('div');
    moon.className = 'moon';
    moon.style.left = (200 + Math.cos(angle)*r - 15) + 'px';
    moon.style.top = (200 + Math.sin(angle)*r - 15) + 'px';
    moon.textContent = moonIcon;
    const moonLabel = document.createElement('div');
    moonLabel.className = 'moon-label';
    moonLabel.textContent = ['ICON','STAT','STAR'][i];
    moon.appendChild(moonLabel);
    moonsContainer.appendChild(moon);
  });
  document.querySelectorAll('.nav-btn').forEach((b, i) => {
    if(TEAMS[i].id === team.id) b.classList.add('active');
    else b.classList.remove('active');
  });
}
document.getElementById('back-to-galaxy').addEventListener('click', () => {
  detailView.classList.add('hidden');
  solarSystem.classList.remove('hidden');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
});
const visContainer = document.getElementById('anthem-visualizer');
for(let i=0; i<40; i++){
  const bar = document.createElement('div');
  bar.className = 'vis-bar';
  bar.style.animationDelay = (Math.random() * -0.5) + 's';
  visContainer.appendChild(bar);
}
setInterval(()=>{
  if(!detailView.classList.contains('hidden')){
    document.querySelectorAll('.vis-bar').forEach(bar => {
      bar.style.setProperty('--scale', Math.random()*0.8 + 0.2);
    });
  }
}, 500);
})();

