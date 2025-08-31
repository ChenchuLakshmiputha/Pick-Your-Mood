const quotes = {
  happy: ["Happiness is contagious! Smile today 🙂", "Joy spreads like sunshine 🌞","Celebrate small wins! 🎉"],
  calm: ["Stay calm and keep your peace ✨", "Breathe and release tension 🌿","Find inner peace 🕊️"],
  energetic: ["Energy flows where focus goes! ⚡", "Move fast, shine bright! 🔥","Stay unstoppable 💪"],
  sad: ["Even storms pass; brighter days await 🌈", "Tough times strengthen you 🌟","Sunsets promise a new dawn 🌅"],
  love: ["Love yourself first ❤️", "Spread love everywhere you go 💖","Love makes everything better 💌"],
  motivated: ["Push yourself, no one else will 💪","Stay focused and never quit! 🚀","Dreams demand hustle 🌟"],
  relaxed: ["Take it slow, breathe deeply 🌴","Peace comes from within 🧘","Relax, recharge, rejuvenate 🛀"],
  confident: ["Believe in yourself 😎","Confidence is silent, insecurities are loud 🔥","Own your power 💪"],
  surprise: ["Life is full of surprises! 🎁","Expect the unexpected 🌈","Every day holds magic ✨"]
};
const images = {
  happy: "https://www.yourtango.com/sites/default/files/2020/happiness-quotes-secret-to-being-happy.jpg",
  calm: "https://i.pinimg.com/564x/aa/4f/3b/aa4f3ba5631cc3b3306cef6336fb752e.jpg",
  energetic: "https://www.brainyquote.com/photos_tr/en/p/paulocoelho/447382/paulocoelho1.jpg",
  sad: "https://upjourney.com/wp-content/uploads/2024/10/sad-girl-quotes-about-heartbreak-nicholas-sparks.jpg",
  love: "https://play-lh.googleusercontent.com/C4ryGFjFm-nT6i5JuCun7qzk8dPKSRHlZQZvpxl4ZrXqT1__gVwPXE-UaMI2-9Yojc4=w526-h296-rw",
  motivated: "https://marketplace.canva.com/EAFajswyxCQ/1/0/900w/canva-nature-background-motivation-quote-tik-tok-story-NufYAcQbr88.jpg",
  relaxed: "https://cdn.quotesgram.com/img/43/7/927056031-0c411998536fbbed57f4624ac7056eb9.jpg",
  confident: "https://img.freepik.com/free-vector/inspirational-quote-watercolour-background_1048-18831.jpg?semt=ais_hybrid&w=740&q=80",
  surprise: "https://quotefancy.com/media/wallpaper/3840x2160/7118001-Paul-Auster-Quote-Expect-the-unexpected-they-say-but-once-the.jpg"
};
const gradients = {
  happy: "linear-gradient(45deg, #FFD700, #FF69B4, #FFB347, #FF7F50)",
  calm: "linear-gradient(45deg, #87CEFA, #B0E0E6, #AFEEEE, #E0FFFF)",
  energetic: "linear-gradient(45deg, #FF4500, #FF6347, #FF8C00, #FFA500)",
  sad: "linear-gradient(45deg, #6A5ACD, #483D8B, #7B68EE, #8A2BE2)",
  love: "linear-gradient(45deg, #FF69B4, #FF1493, #FFC0CB, #FFB6C1)",
  motivated: "linear-gradient(45deg, #FF8C00, #FFA500, #FF7F50, #FFD700)",
  relaxed: "linear-gradient(45deg, #20B2AA, #3CB371, #98FB98, #AFEEEE)",
  confident: "linear-gradient(45deg, #00BFFF, #1E90FF, #4169E1, #6495ED)",
  surprise: "linear-gradient(45deg, #FF69B4, #BA55D3, #8A2BE2, #DA70D6)"
};
const buttonGlowColors = {
  happy: "#FFD700",
  calm: "#87CEFA",
  energetic: "#FF4500",
  sad: "#6A5ACD",
  love: "#FF69B4",
  motivated: "#FF8C00",
  relaxed: "#20B2AA",
  confident: "#00BFFF",
  surprise: "#BA55D3"
};
let currentMood = null;
let quoteIndex = 0;
let quoteInterval;
const buttons = document.querySelectorAll("button[data-mood]");
const resetBtn = document.getElementById("resetBtn");
const quoteEl = document.getElementById("quote");
const moodImage = document.getElementById("moodImage");
buttons.forEach(button => {
  button.addEventListener("click", (e) => {
    const mood = button.getAttribute("data-mood");
    currentMood = mood;
    quoteIndex = 0;

    buttons.forEach(b => b.style.opacity = (b === button ? 1 : 0));
    resetBtn.style.display = "inline-block";

    document.body.style.background = gradients[mood];
    document.documentElement.style.setProperty('--button-glow', buttonGlowColors[mood]);

    moodImage.src = images[mood];
    moodImage.style.display = "block";

    if (quoteInterval) clearInterval(quoteInterval);
    quoteEl.textContent = quotes[mood][quoteIndex];
    quoteInterval = setInterval(() => {
      quoteIndex = (quoteIndex + 1) % quotes[mood].length;
      quoteEl.textContent = quotes[mood][quoteIndex];
    }, 3000);

    launchConfetti();
    launchButtonBurst(e.clientX, e.clientY, mood);
  });
});
resetBtn.addEventListener("click", () => {
  buttons.forEach(b => b.style.opacity = 1);
  resetBtn.style.display = "none";
  document.body.style.background = "#2b2b2b";
  document.documentElement.style.setProperty('--button-glow', "#5C5C5C");
  quoteEl.textContent = "Select a mood to see a quote!";
  moodImage.style.display = "none";
  if (quoteInterval) clearInterval(quoteInterval);
  confettiParticles = [];
  mouseParticles = [];
  burstParticles = [];
});
const confettiCanvas = document.getElementById("confetti");
const ctx = confettiCanvas.getContext("2d");
confettiCanvas.width = window.innerWidth;
confettiCanvas.height = window.innerHeight;
let confettiParticles = [];
let animationRunning = false;
function createConfetti() {
  for (let i = 0; i < 150; i++) {
    const colors = buttonGlowColors[currentMood] ? [buttonGlowColors[currentMood]] : ["#fff"];
    confettiParticles.push({
      x: Math.random() * confettiCanvas.width,
      y: Math.random() * confettiCanvas.height - confettiCanvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * 40 + 10,
      color: colors[Math.floor(Math.random() * colors.length)],
      tilt: Math.random() * 10 - 10,
      tiltAngle: Math.random() * Math.PI,
      tiltAngleIncrement: Math.random() * 0.07 + 0.05,
      speed: Math.random() * 2 + 2
    });
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiParticles.forEach((p,i) => {
    ctx.beginPath();
    ctx.lineWidth = p.r / 2;
    ctx.strokeStyle = p.color;
    ctx.moveTo(p.x + p.tilt, p.y);
    ctx.lineTo(p.x + p.tilt + p.r / 2, p.y + p.tilt + p.r / 2);
    ctx.stroke();
    p.tiltAngle += p.tiltAngleIncrement;
    p.y += p.speed;
    p.tilt = Math.sin(p.tiltAngle) * 10;

    if (p.y > confettiCanvas.height + 20) {
      p.y = -10;
      p.x = Math.random() * confettiCanvas.width;
    }
  });
  requestAnimationFrame(drawConfetti);
}

function launchConfetti() {
  createConfetti();
  if (!animationRunning) {
    animationRunning = true;
    drawConfetti();
  }
}
const mouseCanvas = document.getElementById("mouseParticles");
const mouseCtx = mouseCanvas.getContext("2d");
mouseCanvas.width = window.innerWidth;
mouseCanvas.height = window.innerHeight;
let mouseParticles = [];
window.addEventListener("mousemove", e => {
  const cementColors = ["#5C5C5C","#1C1C1C"];
  mouseParticles.push({
    x: e.clientX,
    y: e.clientY,
    r: Math.random() * 4 + 2,
    color: cementColors[Math.floor(Math.random() * cementColors.length)],
    alpha: 1,
    decay: Math.random() * 0.02 + 0.01
  });
});

function drawMouseParticles() {
  mouseCtx.clearRect(0,0,mouseCanvas.width,mouseCanvas.height);
  mouseParticles.forEach((p, i) => {
    mouseCtx.beginPath();
    mouseCtx.arc(p.x, p.y, p.r, 0, Math.PI*2);
    mouseCtx.fillStyle = `rgba(${hexToRgb(p.color)},${p.alpha})`;
    mouseCtx.fill();
    p.alpha -= p.decay;
    if(p.alpha <= 0) mouseParticles.splice(i,1);
  });
  requestAnimationFrame(drawMouseParticles);
}

drawMouseParticles();

function hexToRgb(hex){
  hex = hex.replace('#','');
  const bigint = parseInt(hex,16);
  const r = (bigint >>16)&255;
  const g = (bigint >>8)&255;
  const b = bigint &255;
  return `${r},${g},${b}`;
}
const burstCanvas = document.getElementById("buttonBurst");
const bCtx = burstCanvas.getContext("2d");
burstCanvas.width = window.innerWidth;
burstCanvas.height = window.innerHeight;
let burstParticles = [];
function launchButtonBurst(x,y,mood){
  const colors = [buttonGlowColors[mood]];
  for(let i=0;i<50;i++){
    const angle = Math.random()*2*Math.PI;
    const speed = Math.random()*5+2;
    burstParticles.push({
      x, y,
      dx: Math.cos(angle)*speed,
      dy: Math.sin(angle)*speed,
      r: Math.random()*6+2,
      color: colors[Math.floor(Math.random()*colors.length)],
      alpha:1,
      decay: Math.random()*0.05+0.02
    });
  }
}

function drawButtonBurst(){
  bCtx.clearRect(0,0,burstCanvas.width,burstCanvas.height);
  burstParticles.forEach((p,i)=>{
    bCtx.beginPath();
    bCtx.arc(p.x,p.y,p.r,0,Math.PI*2);
    bCtx.fillStyle = `rgba(${hexToRgb(p.color)},${p.alpha})`;
    bCtx.fill();
    p.x+=p.dx;
    p.y+=p.dy;
    p.alpha-=p.decay;
    if(p.alpha<=0) burstParticles.splice(i,1);
  });
  requestAnimationFrame(drawButtonBurst);
}

drawButtonBurst();
window.addEventListener("resize", () => {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
  mouseCanvas.width = window.innerWidth;
  mouseCanvas.height = window.innerHeight;
  burstCanvas.width = window.innerWidth;
  burstCanvas.height = window.innerHeight;
});