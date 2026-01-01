const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

// 🎨 Color palette for fireworks
const colors = [
  "#ff595e", // red
  "#ffca3a", // yellow
  "#8ac926", // green
  "#1982c4", // blue
  "#6a4c93", // purple
  "#ff9f1c", // orange
  "#ffd6ff", // soft pink
  "#cdb4db"  // lavender
];

function firework(){
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height;
  for(let i = 0; i < 50; i++){
    particles.push({
      x, y,
      dx: (Math.random()-0.5)*6,
      dy: (Math.random()-0.5)*6,
      life: 60,
      color: colors[Math.floor(Math.random() * colors.length)] // assign random color
    });
  }
}

function animate(){
  // Keep background dark but semi-transparent for trails
  ctx.fillStyle = "rgba(15,23,42,0.2)";
  ctx.fillRect(0,0,canvas.width,canvas.height);

  particles.forEach((p,i)=>{
    p.x += p.dx;
    p.y += p.dy;
    p.life--;
    
    ctx.fillStyle = p.color; // use particle's color
    ctx.fillRect(p.x, p.y, 2, 2);

    if(p.life <= 0) particles.splice(i,1);
  });

  requestAnimationFrame(animate);
}

setInterval(firework, 700);
animate();
