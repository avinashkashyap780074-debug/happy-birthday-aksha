const MESSAGE = "May your year ahead shine with endless smiles, magical moments, and everything your heart wishes for. Wishing you the happiest birthday, Aksha! ✨💖";

// Twinkling Background Stars
const starsContainer = document.getElementById("stars-container");
for (let i = 0; i < 85; i++) {
    const star = document.createElement("div");
    star.className = "star";
    const size = Math.random() * 2.8 + 1;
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
    const bdayStart = new Date(currentYear, 11, 11, 0, 0, 0); // Month 11 = December, Day 11
    const bdayEnd = new Date(currentYear, 11, 12, 0, 0, 0);

    const timerLabel = document.getElementById("timer-label");
    let diff = 0;

    if (now >= bdayStart && now < bdayEnd) {
        // On 11 December: shows live celebration clock of her special day
        timerLabel.innerText = "IT'S YOUR BIRTHDAY TODAY • CELEBRATING";
        diff = now - bdayStart;
    } else if (now < bdayStart) {
        // Before 11 December: live countdown to 11 Dec
        timerLabel.innerText = "COUNTDOWN TO YOUR BIRTHDAY (11 DEC)";
        diff = bdayStart - now;
    } else {
        // After 11 December: countdown to next 11 Dec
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
        setTimeout(typeWriter, 34);
    }
}

// ==========================================
// SKY ENGINE: CALM STARS FIRST,
// BALLOONS & FIREWORKS START ONLY ON CAKE CUT!
// ==========================================
const skyCanvas = document.getElementById("skyCanvas");
const skyCtx = skyCanvas.getContext("2d");
let skyW, skyH;

function resizeSky() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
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

const fireworkPalette = ["#f6d365", "#ff758f", "#fda085", "#72efdd", "#ffffff", "#ff4d6d"];
const heartBurstPalette = ["#ff4d6d", "#ff758f", "#ffb3c1", "#f6d365", "#f43f5e", "#ff8fa3"];
const balloonPalette = [
    ["#ff758f", "#c9184a"],
    ["#f6d365", "#d97706"],
    ["#72efdd", "#0d9488"],
    ["#c084fc", "#7e22ce"],
    ["#fda085", "#e11d48"]
];

function initFireflies() {
    fireflies = [];
    for (let i = 0; i < 45; i++) {
        fireflies.push({
            x: Math.random() * skyW,
            y: Math.random() * skyH,
            r: Math.random() * 2.2 + 0.8,
            vx: (Math.random() - 0.5) * 0.4,
            vy: -Math.random() * 0.45 - 0.15,
            alpha: Math.random() * 0.7 + 0.2
        });
    }
}
initFireflies();

function spawnShootingStar() {
    shootingStars.push({
        x: Math.random() * skyW * 0.8,
        y: Math.random() * skyH * 0.35,
        vx: Math.random() * 6 + 7,
        vy: Math.random() * 3 + 3,
        len: Math.random() * 70 + 50,
        alpha: 1
    });
}

function spawnBalloon() {
    const colors = balloonPalette[Math.floor(Math.random() * balloonPalette.length)];
    balloons.push({
        x: Math.random() * (skyW - 80) + 40,
        y: skyH + 80,
        radius: Math.random() * 12 + 22,
        speedY: Math.random() * 1.8 + 1.5,
        swayOffset: Math.random() * Math.PI * 2,
        swaySpeed: Math.random() * 0.03 + 0.015,
        c1: colors[0],
        c2: colors[1]
    });
}

function spawnFlyingHearts(originX, originY, count = 42) {
    for (let i = 0; i < count; i++) {
        flyingHearts.push({
            x: originX + (Math.random() - 0.5) * 140,
            y: originY + (Math.random() - 0.5) * 40,
            vx: (Math.random() - 0.5) * 4.5,
            vy: -(Math.random() * 4.5 + 2.5),
            size: Math.random() * 12 + 10,
            color: heartBurstPalette[Math.floor(Math.random() * heartBurstPalette.length)],
            alpha: 1,
            sway: Math.random() * Math.PI * 2,
            rotation: (Math.random() - 0.5) * 0.5
        });
    }
}

function drawCanvasHeart(ctxRef, x, y, size, color, alpha, rot = 0) {
    ctxRef.save();
    ctxRef.globalAlpha = alpha;
    ctxRef.translate(x, y);
    ctxRef.rotate(rot);
    ctxRef.fillStyle = color;
    ctxRef.shadowBlur = 10;
    ctxRef.shadowColor = color;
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
        targetY: Math.random() * (skyH * 0.35) + skyH * 0.12,
        speedY: Math.random() * 4 + 9.5,
        color: fireworkPalette[Math.floor(Math.random() * fireworkPalette.length)],
        trail: []
    });
}

function explodeSkyShot(x, y, baseColor) {
    const count = 95;
    for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.15);
        const speed = Math.random() * 5.8 + 1.5;
        sparks.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: Math.random() * 0.016 + 0.011,
            color: Math.random() > 0.3 ? baseColor : "#ffffff",
            size: Math.random() * 2.5 + 1.2
        });
    }
}

function animateSky() {
    if (!skyLoopRunning) return;
    skyCtx.clearRect(0, 0, skyW, skyH);

    // 1. Ambient Golden Fireflies
    for (let f of fireflies) {
        f.x += f.vx;
        f.y += f.vy;
        if (f.y < -10) { f.y = skyH + 10; f.x = Math.random() * skyW; }
        if (f.x < 0) f.x = skyW;
        if (f.x > skyW) f.x = 0;

        skyCtx.save();
        skyCtx.globalAlpha = f.alpha;
        skyCtx.fillStyle = "#f6d365";
        skyCtx.shadowBlur = 8;
        skyCtx.shadowColor = "#f6d365";
        skyCtx.beginPath();
        skyCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        skyCtx.fill();
        skyCtx.restore();
    }

    // 2. Shooting Stars
    for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        st.x += st.vx;
        st.y += st.vy;
        st.alpha -= 0.018;

        if (st.alpha <= 0) {
            shootingStars.splice(i, 1);
            continue;
        }

        const grad = skyCtx.createLinearGradient(st.x, st.y, st.x - st.len, st.y - st.len * 0.45);
        grad.addColorStop(0, `rgba(255, 253, 245, ${st.alpha})`);
        grad.addColorStop(1, "rgba(246, 211, 101, 0)");

        skyCtx.strokeStyle = grad;
        skyCtx.lineWidth = 2;
        skyCtx.beginPath();
        skyCtx.moveTo(st.x, st.y);
        skyCtx.lineTo(st.x - st.len, st.y - st.len * 0.45);
        skyCtx.stroke();
    }

    // 3. Rising Balloons (Only spawn after cake cut)
    for (let i = balloons.length - 1; i >= 0; i--) {
        const b = balloons[i];
        b.y -= b.speedY;
        b.swayOffset += b.swaySpeed;
        const drawX = b.x + Math.sin(b.swayOffset) * 18;

        skyCtx.strokeStyle = "rgba(255, 255, 255, 0.35)";
        skyCtx.lineWidth = 1.3;
        skyCtx.beginPath();
        skyCtx.moveTo(drawX, b.y + b.radius * 1.2);
        skyCtx.quadraticCurveTo(drawX + Math.sin(b.swayOffset) * 10, b.y + b.radius * 2.2, drawX, b.y + b.radius * 3.1);
        skyCtx.stroke();

        const grad = skyCtx.createRadialGradient(
            drawX - b.radius * 0.3, b.y - b.radius * 0.3, b.radius * 0.1,
            drawX, b.y, b.radius * 1.2
        );
        grad.addColorStop(0, b.c1);
        grad.addColorStop(1, b.c2);

        skyCtx.fillStyle = grad;
        skyCtx.beginPath();
        skyCtx.ellipse(drawX, b.y, b.radius * 0.88, b.radius * 1.15, 0, 0, Math.PI * 2);
        skyCtx.fill();

        skyCtx.beginPath();
        skyCtx.moveTo(drawX - 4, b.y + b.radius * 1.15);
        skyCtx.lineTo(drawX + 4, b.y + b.radius * 1.15);
        skyCtx.lineTo(drawX, b.y + b.radius * 1.32);
        skyCtx.closePath();
        skyCtx.fill();

        if (b.y < -150) balloons.splice(i, 1);
    }

    // 4. Flying Hearts
    for (let i = flyingHearts.length - 1; i >= 0; i--) {
        const fh = flyingHearts[i];
        fh.sway += 0.06;
        fh.x += fh.vx + Math.sin(fh.sway) * 0.8;
        fh.y += fh.vy;
        fh.vy *= 0.992;
        fh.alpha -= 0.007;

        if (fh.alpha <= 0 || fh.y < -60) {
            flyingHearts.splice(i, 1);
            continue;
        }

        drawCanvasHeart(skyCtx, fh.x, fh.y, fh.size, fh.color, fh.alpha, fh.rotation);
    }

    // 5. Sky-Shot Rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 9) r.trail.shift();

        r.y -= r.speedY;

        for (let t = 0; t < r.trail.length; t++) {
            skyCtx.fillStyle = r.color;
            skyCtx.globalAlpha = t / r.trail.length;
            skyCtx.beginPath();
            skyCtx.arc(r.trail[t].x, r.trail[t].y, 2.3, 0, Math.PI * 2);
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

        skyCtx.save();
        skyCtx.globalAlpha = s.alpha;
        skyCtx.fillStyle = s.color;
        skyCtx.shadowBlur = 10;
        skyCtx.shadowColor = s.color;
        skyCtx.beginPath();
        skyCtx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        skyCtx.fill();
        skyCtx.restore();
    }

    requestAnimationFrame(animateSky);
}

// ==========================================
// LARGE 4K HIGH-DPI HEART BLOSSOM TREE
// ==========================================
const treeCanvas = document.getElementById("treeCanvas");
const ctx = treeCanvas.getContext("2d");
const dpr = Math.min(window.devicePixelRatio || 1, 2);
const logicalSize = 680;
treeCanvas.width = logicalSize * dpr;
treeCanvas.height = logicalSize * dpr;
ctx.scale(dpr, dpr);

const heartColors = ["#f6d365", "#ff758f", "#ff4d6d", "#fda085", "#ffb3c1", "#ffe5ec", "#f43f5e"];
let hearts = [];
let branchProgress = 0;

function generateHeartPoints() {
    hearts = [];
    for (let i = 0; i < 950; i++) {
        const t = Math.random() * Math.PI * 2;
        const r = Math.pow(Math.random(), 0.45);
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

        hearts.push({
            x: 340 + x * 16.5 * r,
            y: 275 + y * 16.5 * r,
            size: Math.random() * 7 + 6,
            color: heartColors[Math.floor(Math.random() * heartColors.length)],
            scale: 0,
            delay: Math.random() * 70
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

    const trunkGrad = ctx.createLinearGradient(340, 660, 340, 240);
    trunkGrad.addColorStop(0, "#d4a373");
    trunkGrad.addColorStop(1, "#fefae0");

    ctx.strokeStyle = trunkGrad;
    ctx.lineCap = "round";

    const trunkTop = 660 - Math.min(branchProgress * 5.6, 310);
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(340, 660);
    ctx.lineTo(340, trunkTop);
    ctx.stroke();

    if (branchProgress > 32) {
        const bLen = Math.min((branchProgress - 32) * 3.5, 145);
        ctx.lineWidth = 6;

        ctx.beginPath();
        ctx.moveTo(340, 460);
        ctx.quadraticCurveTo(280, 405, 340 - bLen, 360 - bLen * 0.4);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(340, 440);
        ctx.quadraticCurveTo(400, 385, 340 + bLen, 340 - bLen * 0.4);
        ctx.stroke();

        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(340, 385);
        ctx.quadraticCurveTo(295, 330, 340 - bLen * 0.78, 275 - bLen * 0.45);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(340, 375);
        ctx.quadraticCurveTo(385, 320, 340 + bLen * 0.78, 265 - bLen * 0.45);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(340, 350);
        ctx.lineTo(340, 350 - bLen * 0.9);
        ctx.stroke();
    }

    if (branchProgress > 50) {
        const bloomTime = branchProgress - 50;
        for (let h of hearts) {
            if (bloomTime > h.delay && h.scale < 1) {
                h.scale = Math.min(h.scale + 0.05, 1);
            }
            drawTreeHeart(h.x, h.y, h.size, h.color, h.scale);
        }
    }

    branchProgress++;
    if (branchProgress < 230) {
        requestAnimationFrame(drawTree);
    }
}

// ==========================================
// PAGE 2: CAKE CUTTING TRIGGERS BALLOONS,
// SKY-SHOTS & FLYING HEARTS!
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
    const cakeTopY = rect.top + 40;

    luxuryCake.classList.remove("cut-animate");
    void luxuryCake.offsetWidth;
    luxuryCake.classList.add("cut-animate");

    // Burst flying hearts from cake
    spawnFlyingHearts(cakeCenterX, cakeTopY, 48);

    if (!candlesBlown) {
        candlesBlown = true;
        document.querySelectorAll(".flame").forEach(f => f.classList.add("blown"));
        cakeStatus.innerText = "Yay! Happy Birthday Aksha! May all your wishes come true! 💖🥂";
        blowBtn.innerText = "Send More Hearts 💖";

        // Start balloons & sky-shots now!
        for (let i = 0; i < 16; i++) {
            setTimeout(spawnBalloon, i * 160);
        }
        launchSkyShot(skyW * 0.25);
        setTimeout(() => launchSkyShot(skyW * 0.75), 300);
        setTimeout(() => launchSkyShot(skyW * 0.5), 600);
        setTimeout(() => launchSkyShot(skyW * 0.35), 900);
        setTimeout(() => launchSkyShot(skyW * 0.65), 1200);

        if (!partyStarted) {
            partyStarted = true;
            setInterval(spawnBalloon, 1400);
            setInterval(() => launchSkyShot(), 2800);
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
        spawnFlyingHearts(rect.left + rect.width / 2, rect.top + 60, 30);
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
}, { threshold: 0.2 });

document.querySelectorAll(".reveal-section").forEach(sec => observer.observe(sec));

// ==========================================
// START ON TAP (ONLY HEART TREE & WISH FIRST)
// ==========================================
const overlay = document.getElementById("start-overlay");
const music = document.getElementById("bg-music");

overlay.addEventListener("click", () => {
    overlay.classList.add("hidden");
    music.play().catch(() => {});

    // Start calm fireflies & occasional shooting stars only (no balloons/fireworks yet)
    skyLoopRunning = true;
    animateSky();
    setTimeout(spawnShootingStar, 1200);
    setInterval(spawnShootingStar, 5000);

    // Grow Heart Tree & Type Birthday Wish
    typeWriter();
    generateHeartPoints();
    drawTree();
}); 