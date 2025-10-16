// Typewriter text (Google-style chip)
const phrases = [
  "I’m driven by curiosity, systems thinking, and learning by building.",
  "Always building, learning, and helping teams work smarter.",
  "Passionate about coherence in tech, design, and systems."
];
let idx = 0, el = document.getElementById('typewriter');
function loop() {
  el.textContent = phrases[idx % phrases.length];
  idx++;
  setTimeout(loop, 2600);
}
loop();

// Simple floating dots background
const c = document.getElementById('bg');
const ctx = c.getContext('2d');
function resize(){ c.width = innerWidth; c.height = innerHeight }
addEventListener('resize', resize); resize();
const dots = Array.from({length:60}, () => ({
  x: Math.random()*c.width, y: Math.random()*c.height,
  r: Math.random()*2+0.6, vx:(Math.random()-0.5)*0.22, vy:(Math.random()-0.5)*0.22
}));
function tick(){
  ctx.clearRect(0,0,c.width,c.height);
  ctx.fillStyle = 'rgba(138,180,255,.7)';
  dots.forEach(d=>{
    d.x+=d.vx; d.y+=d.vy;
    if(d.x<0||d.x>c.width) d.vx*=-1;
    if(d.y<0||d.y>c.height) d.vy*=-1;
    ctx.beginPath(); ctx.arc(d.x,d.y,d.r,0,Math.PI*2); ctx.fill();
  });
  requestAnimationFrame(tick);
}
tick();
