document.addEventListener('DOMContentLoaded', () => {
  // 1. Continuous Floating Hearts Generator
  const heartsContainer = document.getElementById('hearts-container');
  const heartSymbols = ['❤️', '💖', '💗', '💓', '💕', '✨', '💛', '💙', '💜', '🌟'];

  function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-particle');
    heart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    
    const startLeft = Math.random() * 100;
    const duration = 6 + Math.random() * 6; // 6s to 12s
    const size = 18 + Math.random() * 22; // 18px to 40px

    heart.style.left = `${startLeft}%`;
    heart.style.animationDuration = `${duration}s`;
    heart.style.fontSize = `${size}px`;
    heart.style.opacity = (Math.random() * 0.6 + 0.4).toFixed(2);

    heartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, duration * 1000);
  }

  setInterval(createHeart, 350);
  for (let i = 0; i < 18; i++) {
    setTimeout(createHeart, i * 150);
  }

  // 2. Click Anywhere to Burst Mini Hearts
  window.addEventListener('click', (e) => {
    // Ignore clicks on buttons/modals to prevent unwanted overlap
    if (e.target.closest('button') || e.target.closest('.modal-card')) return;

    for (let i = 0; i < 6; i++) {
      const burstHeart = document.createElement('div');
      burstHeart.innerText = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
      burstHeart.style.position = 'fixed';
      burstHeart.style.left = `${e.clientX}px`;
      burstHeart.style.top = `${e.clientY}px`;
      burstHeart.style.fontSize = `${16 + Math.random() * 16}px`;
      burstHeart.style.pointerEvents = 'none';
      burstHeart.style.zIndex = '9999';
      burstHeart.style.transition = 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
      
      document.body.appendChild(burstHeart);

      const angle = (Math.random() * Math.PI * 2);
      const distance = 40 + Math.random() * 60;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance - 30;

      requestAnimationFrame(() => {
        burstHeart.style.transform = `translate(${x}px, ${y}px) scale(1.3)`;
        burstHeart.style.opacity = '0';
      });

      setTimeout(() => burstHeart.remove(), 1000);
    }
  });

  // 3. Upgraded Confetti Canvas Engine
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  let confettiParticles = [];
  let animationFrameId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  class ConfettiParticle {
    constructor() {
      this.x = window.innerWidth / 2;
      this.y = window.innerHeight / 2 + 50;
      this.size = Math.random() * 12 + 6;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 20 + 8;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed - 8;
      this.color = `hsl(${Math.random() * 360}, 95%, 70%)`;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = (Math.random() - 0.5) * 14;
      this.gravity = 0.25;
      this.friction = 0.97;
      this.opacity = 1;
      this.type = Math.random() > 0.4 ? 'circle' : (Math.random() > 0.5 ? 'star' : 'rect');
    }

    update() {
      this.vx *= this.friction;
      this.vy *= this.friction;
      this.vy += this.gravity;
      this.x += this.vx;
      this.y += this.vy;
      this.rotation += this.rotationSpeed;
      this.opacity -= 0.007;
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.globalAlpha = Math.max(this.opacity, 0);
      ctx.fillStyle = this.color;

      if (this.type === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (this.type === 'star') {
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
          ctx.lineTo(Math.cos((18 + i * 72) * Math.PI / 180) * this.size, -Math.sin((18 + i * 72) * Math.PI / 180) * this.size);
          ctx.lineTo(Math.cos((54 + i * 72) * Math.PI / 180) * (this.size / 2), -Math.sin((54 + i * 72) * Math.PI / 180) * (this.size / 2));
        }
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
      }
      ctx.restore();
    }
  }

  function launchConfetti() {
    confettiParticles = [];
    for (let i = 0; i < 200; i++) {
      confettiParticles.push(new ConfettiParticle());
    }

    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confettiParticles.forEach((p, index) => {
        p.update();
        p.draw();
        if (p.opacity <= 0) {
          confettiParticles.splice(index, 1);
        }
      });

      if (confettiParticles.length > 0) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    animate();
  }

  // 4. Web Audio API Sound Chime
  function playSurpriseChime() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctxAudio = new AudioContext();
      
      const arpeggio = [523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98];
      arpeggio.forEach((freq, index) => {
        const osc = ctxAudio.createOscillator();
        const gain = ctxAudio.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctxAudio.currentTime + index * 0.07);
        
        gain.gain.setValueAtTime(0.25, ctxAudio.currentTime + index * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, ctxAudio.currentTime + index * 0.07 + 0.45);
        
        osc.connect(gain);
        gain.connect(ctxAudio.destination);
        
        osc.start(ctxAudio.currentTime + index * 0.07);
        osc.stop(ctxAudio.currentTime + index * 0.07 + 0.45);
      });
    } catch (e) {
      // Audio fallback
    }
  }

  // 5. Soothing Background Music Loop (Web Audio API Synthesizer)
  let musicContext = null;
  let isMusicPlaying = false;
  let musicInterval = null;

  const musicBtn = document.getElementById('music-btn');
  const musicLabel = musicBtn.querySelector('.music-label');

  function startMusicLoop() {
    if (!musicContext) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      musicContext = new AudioContext();
    }

    if (musicContext.state === 'suspended') {
      musicContext.resume();
    }

    const chords = [
      [261.63, 329.63, 392.00, 523.25], // C Major
      [220.00, 261.63, 329.63, 440.00], // A Minor
      [174.61, 220.00, 261.63, 349.23], // F Major
      [196.00, 246.94, 293.66, 392.00]  // G Major
    ];

    let step = 0;

    function playMelodyStep() {
      if (!isMusicPlaying) return;
      const currentChord = chords[Math.floor(step / 4) % chords.length];
      const noteFreq = currentChord[step % currentChord.length];

      const osc = musicContext.createOscillator();
      const gain = musicContext.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(noteFreq, musicContext.currentTime);

      gain.gain.setValueAtTime(0.08, musicContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, musicContext.currentTime + 0.6);

      osc.connect(gain);
      gain.connect(musicContext.destination);

      osc.start();
      osc.stop(musicContext.currentTime + 0.6);

      step++;
    }

    musicInterval = setInterval(playMelodyStep, 350);
  }

  function stopMusicLoop() {
    if (musicInterval) {
      clearInterval(musicInterval);
      musicInterval = null;
    }
  }

  musicBtn.addEventListener('click', () => {
    isMusicPlaying = !isMusicPlaying;
    if (isMusicPlaying) {
      startMusicLoop();
      musicBtn.classList.add('playing');
      musicLabel.innerText = 'Pause Music';
    } else {
      stopMusicLoop();
      musicBtn.classList.remove('playing');
      musicLabel.innerText = 'Play Music';
    }
  });

  // 6. Interactive 3D Card Tilt Effect
  const mainCard = document.getElementById('main-card');
  if (mainCard) {
    window.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 768) return; // Only apply 3D tilt on desktop
      const rect = mainCard.getBoundingClientRect();
      const cardCenterX = rect.left + rect.width / 2;
      const cardCenterY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - cardCenterX) / 45;
      const deltaY = (e.clientY - cardCenterY) / 45;

      mainCard.style.transform = `perspective(1000px) rotateY(${deltaX}deg) rotateX(${-deltaY}deg)`;
    });
  }

  // 7. Modal Popup Events
  const surpriseBtn = document.getElementById('surprise-btn');
  const modalOverlay = document.getElementById('modal-overlay');
  const closeModalBtn = document.getElementById('close-modal-btn');

  surpriseBtn.addEventListener('click', () => {
    launchConfetti();
    playSurpriseChime();
    modalOverlay.classList.add('active');
  });

  closeModalBtn.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
  });

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('active');
    }
  });
});
