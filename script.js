 const MESSAGE = "Even after all this time, wishing you the happiest birthday, Aksha. May your life always shine with peace, bright smiles, and everything your heart deserves. ✨💖";

const isMobile = window.innerWidth < 768;

// Twinkling Background Stars (Optimized for smooth mobile FPS)
const starsContainer = document.getElementById("stars-container");
const starCount = isMobile ? 45 : 75;
for (let i = 0; i < starCount; i++) {
    const star = document.createElement("div");
    star.className = "star";
    const size = Math.random() * 2.5 + 1;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.top = `${Math.random() * 88}%`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 2.5}s`;
    starsContainer.appendChild(star);
}

// Live Countdown / Birthday Timer for 11 December
function updateTimer() {
    const now = new Date();
    const currentYear = now.getFullYear();
    const bdayStart = new Date(currentYear, 11, 11, 0, 0, 0);
    const bdayEnd = new Date(currentYear, 11, 12, 0, 0, 0);

    const timerLabel = document.getElementById("timer-label");
    let diff = 0;

    if (now >= bdayStart && now < bdayEnd) {
        timerLabel.innerText = "IT'S YOUR BIRTHDAY TODAY • CELEBRATING";
        diff = now - bdayStart;
    } else if (now < bdayStart) {
        timerLabel.innerText = "COUNTDOWN TO YOUR BIRTHDAY (11 DEC)";
        diff = bdayStart - now;
    } else {
        timerLabel.innerText = "COUNTDOWN TO NEXT BIRTHDAY (11 DEC)";
        diff = new Date(currentYear + 1, 11, 11, 0, 0, 0) - now;
    }

    document.getElementById("days").innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById("hours").innerText = Math.floor((diff / (1000 * 60 * 60)) % 24);
    document.getElementById("minutes").innerText = Math.floor((diff / (1000 * 60)) % 60);
    document.getElementById("seconds").innerText = Math.floor((diff / 1000) % 60);
}
setInterval(updateTimer, 1000);
updateTimer();

// Typewriter Effect
let charIndex = 0;
function typeWriter() {
    if (charIndex < MESSAGE.length) {
        document.getElementById("typewriter-text").innerHTML += MESSAGE.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 32);
    }
}

// ==========================================
// SMOOTH 60FPS SKY ENGINE (NO LAG ON MOBILE)
// ==========================================
const skyCanvas = document.getElementById("skyCanvas");
const skyCtx = skyCanvas.getContext("2d");
let skyW, skyH;

function resizeSky() {
    const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    skyW = window.innerWidth;
    skyH = window.innerHeight;
    skyCanvas.width = skyW * dpr;
    skyCanvas.height = skyH * dpr;
    skyCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resizeSky);
resizeSky();

let rockets = [];
let sparks = [];
let balloons = [];
let flyingHearts = [];
let shootingStars = [];
let fireflies = [];
let skyLoopRunning = false;

const fireworkPalette = ["#f6d365", "#ff758f", "#fda085", "#c084fc", "#ffffff", "#ff4d6d"];
const heartBurstPalette = ["#ff4d6d", "#ff758f", "#ffb3c1", "#f6d365", "#f43f5e"];
const balloonPalette = [
    ["#ff758f", "#c9184a"],
    ["#f6d365", "#d97706"],
    ["#c084fc", "#7e22ce"],
    ["#fda085", "#e11d48"]
];

function initFireflies() {
    fireflies = [];
    const count = isMobile ? 22 : 38;
    for (let i = 0; i < count; i++) {
        fireflies.push({
            x: Math.random() * skyW,
            y: Math.random() * skyH,
            r: Math.random() * 2 + 0.8,
            vx: (Math.random() - 0.5) * 0.35,
            vy: -Math.random() * 0.4 - 0.15,
            alpha: Math.random() * 0.7 + 0.2
        });
    }
}
initFireflies();

function spawnShootingStar() {
    shootingStars.push({
        x: Math.random() * skyW * 0.8,
        y: Math.random() * skyH * 0.3,
        vx: Math.random() * 6 + 7,
        vy: Math.random() * 3 + 3,
        len: Math.random() * 60 + 45,
        alpha: 1
    });
}

function spawnBalloon() {
    if (balloons.length > (isMobile ? 12 : 20)) return;
    const colors = balloonPalette[Math.floor(Math.random() * balloonPalette.length)];
    balloons.push({
        x: Math.random() * (skyW - 70) + 35,
        y: skyH + 70,
        radius: Math.random() * 10 + 18,
        speedY: Math.random() * 1.6 + 1.4,
        swayOffset: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.025 + 0.015,
        c1: colors[0],
        c2: colors[1]
    });
}

function spawnFlyingHearts(originX, originY, count = 28) {
    const actualCount = isMobile ? Math.min(count, 24) : count;
    for (let i = 0; i < actualCount; i++) {
        flyingHearts.push({
            x: originX + (Math.random() - 0.5) * 120,
            y: originY + (Math.random() - 0.5) * 35,
            vx: (Math.random() - 0.5) * 4,
            vy: -(Math.random() * 4 + 2.2),
            size: Math.random() * 10 + 9,
            color: heartBurstPalette[Math.floor(Math.random() * heartBurstPalette.length)],
            alpha: 1,
            sway: Math.random() * Math.PI * 2,
            rotation: (Math.random() - 0.5) * 0.4
        });
    }
}

function drawCanvasHeart(ctxRef, x, y, size, color, alpha, rot = 0) {
    ctxRef.save();
    ctxRef.globalAlpha = alpha;
    ctxRef.translate(x, y);
    ctxRef.rotate(rot);
    ctxRef.fillStyle = color;
    ctxRef.beginPath();
    ctxRef.moveTo(0, 0);
    ctxRef.bezierCurveTo(-size / 2, -size / 2, -size, size / 3, 0, size);
    ctxRef.bezierCurveTo(size, size / 3, size / 2, -size / 2, 0, 0);
    ctxRef.fill();
    ctxRef.restore();
}

function launchSkyShot(targetX) {
    const x = targetX || (Math.random() * (skyW * 0.7) + skyW * 0.15);
    rockets.push({
        x: x,
        y: skyH,
        targetY: Math.random() * (skyH * 0.32) + skyH * 0.12,
        speedY: Math.random() * 3.5 + 9,
        color: fireworkPalette[Math.floor(Math.random() * fireworkPalette.length)],
        trail: []
    });
}

function explodeSkyShot(x, y, baseColor) {
    const count = isMobile ? 48 : 75;
    for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.15);
        const speed = Math.random() * 5 + 1.4;
        sparks.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: Math.random() * 0.018 + 0.013,
            color: Math.random() > 0.3 ? baseColor : "#ffffff",
            size: Math.random() * 2.2 + 1.2
        });
    }
}

function animateSky() {
    if (!skyLoopRunning) return;
    skyCtx.clearRect(0, 0, skyW, skyH);

    // 1. Fireflies
    skyCtx.fillStyle = "#f6d365";
    for (let f of fireflies) {
        f.x += f.vx;
        f.y += f.vy;
        if (f.y < -10) { f.y = skyH + 10; f.x = Math.random() * skyW; }
        if (f.x < 0) f.x = skyW;
        if (f.x > skyW) f.x = 0;

        skyCtx.globalAlpha = f.alpha;
        skyCtx.beginPath();
        skyCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        skyCtx.fill();
    }
    skyCtx.globalAlpha = 1;

    // 2. Shooting Stars
    for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        st.x += st.vx;
        st.y += st.vy;
        st.alpha -= 0.02;

        if (st.alpha <= 0) {
            shootingStars.splice(i, 1);
            continue;
        }

        skyCtx.strokeStyle = `rgba(255, 253, 245, ${st.alpha})`;
        skyCtx.lineWidth = 2;
        skyCtx.beginPath();
        skyCtx.moveTo(st.x, st.y);
        skyCtx.lineTo(st.x - st.len, st.y - st.len * 0.45);
        skyCtx.stroke();
    }

    // 3. Balloons
    for (let i = balloons.length - 1; i >= 0; i--) {
        const b = balloons[i];
        b.y -= b.speedY;
        b.swayOffset += b.swaySpeed;
        const drawX = b.x + Math.sin(b.swayOffset) * 14;

        skyCtx.strokeStyle = "rgba(255, 255, 255, 0.3)";
        skyCtx.lineWidth = 1.2;
        skyCtx.beginPath();
        skyCtx.moveTo(drawX, b.y + b.radius * 1.2);
        skyCtx.lineTo(drawX, b.y + b.radius * 2.8);
        skyCtx.stroke();

        skyCtx.fillStyle = b.c1;
        skyCtx.beginPath();
        skyCtx.ellipse(drawX, b.y, b.radius * 0.88, b.radius * 1.15, 0, 0, Math.PI * 2);
        skyCtx.fill();

        if (b.y < -120) balloons.splice(i, 1);
    }

    // 4. Flying Hearts
    for (let i = flyingHearts.length - 1; i >= 0; i--) {
        const fh = flyingHearts[i];
        fh.sway += 0.05;
        fh.x += fh.vx + Math.sin(fh.sway) * 0.7;
        fh.y += fh.vy;
        fh.vy *= 0.992;
        fh.alpha -= 0.009;

        if (fh.alpha <= 0 || fh.y < -50) {
            flyingHearts.splice(i, 1);
            continue;
        }

        drawCanvasHeart(skyCtx, fh.x, fh.y, fh.size, fh.color, fh.alpha, fh.rotation);
    }

    // 5. Sky-Shot Rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 6) r.trail.shift();

        r.y -= r.speedY;

        for (let t = 0; t < r.trail.length; t++) {
            skyCtx.fillStyle = r.color;
            skyCtx.globalAlpha = t / r.trail.length;
            skyCtx.beginPath();
            skyCtx.arc(r.trail[t].x, r.trail[t].y, 2, 0, Math.PI * 2);
            skyCtx.fill();
        }
        skyCtx.globalAlpha = 1;

        if (r.y <= r.targetY) {
            explodeSkyShot(r.x, r.y, r.color);
            rockets.splice(i, 1);
        }
    }

    // 6. Firework Sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.05;
        s.vx *= 0.98;
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
            sparks.splice(i, 1);
            continue;
        }

        skyCtx.globalAlpha = s.alpha;
        skyCtx.fillStyle = s.color;
        skyCtx.beginPath();
        skyCtx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        skyCtx.fill();
    }
    skyCtx.globalAlpha = 1;

    requestAnimationFrame(animateSky);
}

// ==========================================
// SMOOTH HEART BLOSSOM TREE (CACHED AFTER BLOOM)
// ==========================================
const treeCanvas = document.getElementById("treeCanvas");
const ctx = treeCanvas.getContext("2d");
const treeDpr = isMobile ? 1.25 : Math.min(window.devicePixelRatio || 1, 2);
const logicalSize = 620;
treeCanvas.width = logicalSize * treeDpr;
treeCanvas.height = logicalSize * treeDpr;
ctx.scale(treeDpr, treeDpr);

const heartColors = ["#f6d365", "#ff758f", "#ff4d6d", "#fda085", "#ffb3c1", "#c084fc", "#f43f5e"];
let hearts = [];
let branchProgress = 0;

function generateHeartPoints() {
    hearts = [];
    const totalHearts = isMobile ? 520 : 780;
    for (let i = 0; i < totalHearts; i++) {
        const t = Math.random() * Math.PI * 2;
        const r = Math.pow(Math.random(), 0.45);
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

        hearts.push({
            x: 310 + x * 15 * r,
            y: 250 + y * 15 * r,
            size: Math.random() * 6.5 + 5.5,
            color: heartColors[Math.floor(Math.random() * heartColors.length)],
            scale: 0,
            delay: Math.random() * 55
        });
    }
}

function drawTreeHeart(x, y, size, color, scale) {
    if (scale <= 0) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-size / 2, -size / 2, -size, size / 3, 0, size);
    ctx.bezierCurveTo(size, size / 3, size / 2, -size / 2, 0, 0);
    ctx.fill();
    ctx.restore();
}

function drawTree() {
    ctx.clearRect(0, 0, logicalSize, logicalSize);

    const trunkGrad = ctx.createLinearGradient(310, 600, 310, 220);
    trunkGrad.addColorStop(0, "#d4a373");
    trunkGrad.addColorStop(1, "#fefae0");

    ctx.strokeStyle = trunkGrad;
    ctx.lineCap = "round";

    const trunkTop = 600 - Math.min(branchProgress * 5.4, 285);
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(310, 600);
    ctx.lineTo(310, trunkTop);
    ctx.stroke();

    if (branchProgress > 28) {
        const bLen = Math.min((branchProgress - 28) * 3.4, 132);
        ctx.lineWidth = 5.5;

        ctx.beginPath();
        ctx.moveTo(310, 420);
        ctx.quadraticCurveTo(255, 370, 310 - bLen, 330 - bLen * 0.4);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(310, 405);
        ctx.quadraticCurveTo(365, 355, 310 + bLen, 315 - bLen * 0.4);
        ctx.stroke();

        ctx.lineWidth = 3.8;
        ctx.beginPath();
        ctx.moveTo(310, 355);
        ctx.quadraticCurveTo(270, 305, 310 - bLen * 0.78, 255 - bLen * 0.45);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(310, 345);
        ctx.quadraticCurveTo(350, 295, 310 + bLen * 0.78, 245 - bLen * 0.45);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(310, 320);
        ctx.lineTo(310, 320 - bLen * 0.88);
        ctx.stroke();
    }

    if (branchProgress > 42) {
        const bloomTime = branchProgress - 42;
        for (let h of hearts) {
            if (bloomTime > h.delay && h.scale < 1) {
                h.scale = Math.min(h.scale + 0.06, 1);
            }
            drawTreeHeart(h.x, h.y, h.size, h.color, h.scale);
        }
    }

    branchProgress++;
    if (branchProgress < 165) {
        requestAnimationFrame(drawTree);
    }
}

// ==========================================
// PAGE 2: CAKE CUTTING CELEBRATION
// ==========================================
const cakeStage = document.getElementById("cake-interactive");
const luxuryCake = document.getElementById("luxury-cake");
const blowBtn = document.getElementById("blow-btn");
const cakeStatus = document.getElementById("cake-status");
let candlesBlown = false;
let partyStarted = false;

function celebrateCake() {
    const rect = luxuryCake.getBoundingClientRect();
    const cakeCenterX = rect.left + rect.width / 2;
    const cakeTopY = rect.top + 35;

    luxuryCake.classList.remove("cut-animate");
    void luxuryCake.offsetWidth;
    luxuryCake.classList.add("cut-animate");

    spawnFlyingHearts(cakeCenterX, cakeTopY, 32);

    if (!candlesBlown) {
        candlesBlown = true;
        document.querySelectorAll(".flame").forEach(f => f.classList.add("blown"));
        cakeStatus.innerText = "Yay! Happy Birthday Aksha! May all your wishes come true! 💖🥂";
        blowBtn.innerText = "Send More Hearts 💖";

        for (let i = 0; i < 10; i++) {
            setTimeout(spawnBalloon, i * 200);
        }
        launchSkyShot(skyW * 0.25);
        setTimeout(() => launchSkyShot(skyW * 0.75), 350);
        setTimeout(() => launchSkyShot(skyW * 0.5), 700);

        if (!partyStarted) {
            partyStarted = true;
            setInterval(spawnBalloon, 1800);
            setInterval(() => launchSkyShot(), 3200);
        }
    } else {
        launchSkyShot();
    }
}

cakeStage.addEventListener("click", celebrateCake);
blowBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    celebrateCake();
});

// ==========================================
// PAGE 3: INTERACTIVE GOLDEN ENVELOPE
// ==========================================
const envelopeBox = document.getElementById("envelope-box");
const envelope = envelopeBox.querySelector(".envelope");

envelopeBox.addEventListener("click", () => {
    envelope.classList.toggle("open");
    if (envelope.classList.contains("open")) {
        const rect = envelopeBox.getBoundingClientRect();
        spawnFlyingHearts(rect.left + rect.width / 2, rect.top + 60, 24);
        launchSkyShot(skyW * 0.5);
    }
});

// ==========================================
// SCROLL REVEAL OBSERVER
// ==========================================
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal-section").forEach(sec => observer.observe(sec));

// ==========================================
// AUDIO-VISUAL SYNC ENGINE (SMOOTH FADE-IN)
// ==========================================
const overlay = document.getElementById("start-overlay");
const music = document.getElementById("bg-music");

function fadeInAudio(audioElement) {
    audioElement.volume = 0;
    audioElement.play().catch(() => {});
    let vol = 0;
    const fadeInterval = setInterval(() => {
        if (vol < 0.85) {
            vol = Math.min(0.85, vol + 0.05);
            audioElement.volume = vol;
        } else {
            clearInterval(fadeInterval);
        }
    }, 150);
}

overlay.addEventListener("click", () => {
    overlay.classList.add("hidden");
    fadeInAudio(music);

    setTimeout(() => {
        skyLoopRunning = true;
        animateSky();
        spawnShootingStar();
        setInterval(spawnShootingStar, 5000);

        typeWriter();
        generateHeartPoints();
        drawTree();
    }, 350);
});