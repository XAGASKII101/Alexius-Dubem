/* ----------------------------------------------------
   ALEXIUS DUBEM — CINEMATIC CORE ENGINE
   Marcelo Design X Aesthetic · Dynamic Spotlight Glow
   3D Holographic Canvas · Bento Telemetry · Synthetic Audio
   ---------------------------------------------------- */

/* 0. LIGHT / DARK THEME INITIALIZATION (INSTANT PAINT) */
const savedTheme = localStorage.getItem('alexius_theme');
if (savedTheme === 'light') {
  document.body.classList.add('light-theme');
}

/* ----------------------------------------------------
   1. SYNTHETIC AUDIO ENGINE (WEB AUDIO API - 0KB DOWNLOAD)
   ---------------------------------------------------- */
class SyntheticAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = localStorage.getItem('alexius_sound') !== 'off';
  }

  init() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem('alexius_sound', this.enabled ? 'on' : 'off');
    return this.enabled;
  }

  playClick(freq = 800) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.04);
      
      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.045);
    } catch (e) {}
  }

  playLaser() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(1400, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(200, this.ctx.currentTime + 0.18);
      
      gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.18);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.19);
    } catch (e) {}
  }

  playToggle(state) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      const startFreq = state ? 520 : 380;
      const endFreq = state ? 880 : 260;
      
      osc.frequency.setValueAtTime(startFreq, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(endFreq, this.ctx.currentTime + 0.08);
      
      gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.09);
    } catch (e) {}
  }
}

const audioFX = new SyntheticAudioEngine();

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------
     2. THEME TOGGLE LISTENER (Desktop + Mobile Floating)
     ---------------------------------------------------- */
  const themeBtns = document.querySelectorAll('.theme-toggle-pill, #theme-toggle-btn, .mobile-top-theme-btn');
  themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      audioFX.playClick(600);
      document.body.classList.toggle('light-theme');
      const isLight = document.body.classList.contains('light-theme');
      localStorage.setItem('alexius_theme', isLight ? 'light' : 'dark');
    });
  });

  /* ----------------------------------------------------
     3. AUDIO FX TOGGLE BUTTON
     ---------------------------------------------------- */
  const soundToggleBtn = document.getElementById('soundToggle');
  if (soundToggleBtn) {
    const updateSoundUI = (enabled) => {
      soundToggleBtn.classList.toggle('active', enabled);
      const icon = soundToggleBtn.querySelector('i');
      const label = soundToggleBtn.querySelector('.sound-label');
      if (icon) icon.className = enabled ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
      if (label) label.textContent = enabled ? 'AUDIO: ON' : 'AUDIO: OFF';
    };

    updateSoundUI(audioFX.enabled);

    soundToggleBtn.addEventListener('click', () => {
      const isNowOn = audioFX.toggle();
      updateSoundUI(isNowOn);
      if (isNowOn) audioFX.playClick(900);
    });
  }

  /* ----------------------------------------------------
     4. TOP SCROLL PROGRESS BAR
     ---------------------------------------------------- */
  let progressBar = document.getElementById('scroll-progress-bar');
  if (!progressBar) {
    progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress-bar';
    document.body.prepend(progressBar);
  }

  window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
    if (progressBar) progressBar.style.width = scrolled + '%';
  }, { passive: true });

  /* ----------------------------------------------------
     5. DYNAMIC SPOTLIGHT BORDER GLOW TRACKING
     (The signature Marcelo Design X mouse-following border)
     ---------------------------------------------------- */
  const spotlightCards = document.querySelectorAll('.bento-card, .bento-hero-stage, .service-card, .approach-card');
  spotlightCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  /* ----------------------------------------------------
     6. HERO 3D PERSPECTIVE TILT PHYSICS
     ---------------------------------------------------- */
  const heroStage = document.getElementById('hero3DStage');
  if (heroStage) {
    let currentX = 0, currentY = 0;
    let targetX = 0, targetY = 0;
    let isHovering = false;

    heroStage.addEventListener('mouseenter', () => {
      isHovering = true;
    });

    heroStage.addEventListener('mousemove', (e) => {
      const rect = heroStage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = -y * 18; // Max 18 deg pitch
      targetY = x * 18;  // Max 18 deg yaw
    });

    heroStage.addEventListener('mouseleave', () => {
      isHovering = false;
      targetX = 0;
      targetY = 0;
    });

    function updateHeroTilt() {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      
      const scale = isHovering ? 1.02 : 1;
      heroStage.style.transform = `perspective(1000px) rotateX(${currentX.toFixed(2)}deg) rotateY(${currentY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`;
      requestAnimationFrame(updateHeroTilt);
    }
    updateHeroTilt();
  }

  /* ----------------------------------------------------
     7. HERO HOLOGRAPHIC CANVAS ANIMATION (SILKY 60FPS 3D)
     ---------------------------------------------------- */
  const holoCanvas = document.getElementById('heroHoloCanvas');
  if (holoCanvas) {
    const ctx = holoCanvas.getContext('2d');
    let width, height;
    let rotX = 0.4, rotY = 0.6;
    let rotSpeedX = 0.004, rotSpeedY = 0.007;

    function resizeCanvas() {
      const rect = holoCanvas.getBoundingClientRect();
      holoCanvas.width = rect.width * (window.devicePixelRatio || 1);
      holoCanvas.height = rect.height * (window.devicePixelRatio || 1);
      width = holoCanvas.width;
      height = holoCanvas.height;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // 3D Geometry: Isometric Polyhedral Lattice & Orbiting Nodes
    const vertices = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
      [0, -1.6, 0], [0, 1.6, 0], [-1.6, 0, 0], [1.6, 0, 0], [0, 0, -1.6], [0, 0, 1.6]
    ];

    const edges = [
      [0,1],[1,2],[2,3],[3,0],
      [4,5],[5,6],[6,7],[7,4],
      [0,4],[1,5],[2,6],[3,7],
      [8,0],[8,1],[8,4],[8,5],
      [9,2],[9,3],[9,6],[9,7],
      [10,0],[10,3],[10,4],[10,7],
      [11,1],[11,2],[11,5],[11,6]
    ];

    // Orbiting particle filaments
    const particles = Array.from({ length: 28 }, (_, i) => ({
      angle: (i / 28) * Math.PI * 2,
      radius: 1.8 + Math.sin(i) * 0.4,
      speed: 0.015 + (i % 3) * 0.005,
      yOffset: Math.sin(i * 1.5) * 0.8,
      size: 1.5 + (i % 2) * 1.5
    }));

    function renderHolo() {
      ctx.clearRect(0, 0, width, height);

      rotX += rotSpeedX;
      rotY += rotSpeedY;

      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const centerX = width / 2;
      const centerY = height / 2;
      const scale = Math.min(width, height) * 0.22;

      // Rotate & project vertices
      const projected = vertices.map(([vx, vy, vz]) => {
        // Yaw (rotY)
        let x1 = vx * cosY + vz * sinY;
        let z1 = -vx * sinY + vz * cosY;
        // Pitch (rotX)
        let y2 = vy * cosX - z1 * sinX;
        let z2 = vy * sinX + z1 * cosX;

        const distance = 4;
        const fov = distance / (distance + z2);
        return {
          x: centerX + x1 * scale * fov,
          y: centerY + y2 * scale * fov,
          z: z2
        };
      });

      // Draw wireframe edges
      ctx.lineWidth = 1;
      edges.forEach(([i, j]) => {
        const p1 = projected[i];
        const p2 = projected[j];
        const avgZ = (p1.z + p2.z) / 2;
        const alpha = Math.max(0.1, 0.45 + avgZ * 0.2);

        ctx.strokeStyle = `rgba(200, 255, 0, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });

      // Draw glowing vertices
      projected.forEach(p => {
        const alpha = Math.max(0.2, 0.7 + p.z * 0.25);
        ctx.fillStyle = `rgba(0, 240, 255, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw orbiting particles
      particles.forEach(p => {
        p.angle += p.speed;
        const px = Math.cos(p.angle) * p.radius;
        const pz = Math.sin(p.angle) * p.radius;
        const py = p.yOffset;

        const x1 = px * cosY + pz * sinY;
        const z1 = -px * sinY + pz * cosY;
        const y2 = py * cosX - z1 * sinX;
        const z2 = py * sinX + z1 * cosX;

        const distance = 4;
        const fov = distance / (distance + z2);
        const scrX = centerX + x1 * scale * fov;
        const scrY = centerY + y2 * scale * fov;

        ctx.fillStyle = `rgba(200, 255, 0, ${Math.max(0.2, 0.8 + z2 * 0.3).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(scrX, scrY, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(renderHolo);
    }
    renderHolo();
  }

  /* ----------------------------------------------------
     8. BENTO CATEGORY FILTER SWITCHER
     ---------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const bentoCards = document.querySelectorAll('.bento-card');

  if (filterBtns.length > 0 && bentoCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        audioFX.playClick(750);
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        bentoCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /* ----------------------------------------------------
     9. INTERACTIVE GRIDLESS OFFLINE QR SIMULATOR
     ---------------------------------------------------- */
  const scanBtn = document.getElementById('simulateScanBtn');
  const qrLaser = document.getElementById('qrScanLaser');
  const terminalLog = document.getElementById('simTerminalLog');

  if (scanBtn && qrLaser && terminalLog) {
    let isScanning = false;

    scanBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (isScanning) return;
      isScanning = true;

      audioFX.playLaser();
      qrLaser.classList.add('scanning');
      scanBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> SCANNING...';

      const passNumber = Math.floor(1000 + Math.random() * 9000);
      const hash = '0x' + Array.from({ length: 8 }, () => Math.floor(Math.random() * 16).toString(16)).join('');

      terminalLog.innerHTML = `
        <div class="log-line text-accent">&gt; CAMERA ACQUIRED: OFFLINE QR PASS #${passNumber}</div>
        <div class="log-line text-muted">&gt; DECRYPTING LOCAL ECDSA PAYLOAD (${hash}...)</div>
      `;

      setTimeout(() => {
        audioFX.playClick(1200);
        terminalLog.innerHTML += `
          <div class="log-line text-muted">&gt; INDEXEDDB VERIFIED CACHE (0.18ms LATENCY)</div>
          <div class="log-line text-accent" style="font-weight:700;">&gt; [SUCCESS] PASS #${passNumber} VALIDATED · ACCESS GRANTED</div>
        `;
        qrLaser.classList.remove('scanning');
        scanBtn.innerHTML = '<i class="fa-solid fa-check"></i> PASS VERIFIED';

        setTimeout(() => {
          scanBtn.innerHTML = '<i class="fa-solid fa-play"></i> SIMULATE PASS SCAN';
          isScanning = false;
        }, 2200);
      }, 1200);
    });
  }

  /* ----------------------------------------------------
     10. INTERACTIVE FINTECH MARKET CHART (ARK GLOBAL)
     ---------------------------------------------------- */
  const fintechCanvas = document.getElementById('fintechChartCanvas');
  const tickerPriceEl = document.getElementById('arkTickerPrice');
  const tickerChangeEl = document.getElementById('arkTickerChange');

  if (fintechCanvas && tickerPriceEl) {
    const fCtx = fintechCanvas.getContext('2d');
    let fWidth, fHeight;

    function resizeFintech() {
      const rect = fintechCanvas.getBoundingClientRect();
      fintechCanvas.width = rect.width * (window.devicePixelRatio || 1);
      fintechCanvas.height = rect.height * (window.devicePixelRatio || 1);
      fWidth = fintechCanvas.width;
      fHeight = fintechCanvas.height;
    }
    resizeFintech();
    window.addEventListener('resize', resizeFintech);

    // Price historical point series
    const points = [40, 48, 45, 58, 62, 59, 72, 70, 85, 80, 92, 88, 105, 112, 118];
    let currentBase = 1842.60;

    function drawChart() {
      fCtx.clearRect(0, 0, fWidth, fHeight);

      const step = fWidth / (points.length - 1);
      const minVal = Math.min(...points) * 0.9;
      const maxVal = Math.max(...points) * 1.08;

      // Draw subtle gridlines
      fCtx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      fCtx.lineWidth = 1;
      for (let y = 0.2; y < 1; y += 0.25) {
        fCtx.beginPath();
        fCtx.moveTo(0, fHeight * y);
        fCtx.lineTo(fWidth, fHeight * y);
        fCtx.stroke();
      }

      // Fill area under curve
      const gradient = fCtx.createLinearGradient(0, 0, 0, fHeight);
      gradient.addColorStop(0, 'rgba(200, 255, 0, 0.25)');
      gradient.addColorStop(1, 'rgba(200, 255, 0, 0.0)');

      fCtx.beginPath();
      fCtx.moveTo(0, fHeight);
      points.forEach((val, i) => {
        const x = i * step;
        const y = fHeight - ((val - minVal) / (maxVal - minVal)) * (fHeight - 20) - 10;
        if (i === 0) fCtx.lineTo(x, y);
        else fCtx.lineTo(x, y);
      });
      fCtx.lineTo(fWidth, fHeight);
      fCtx.closePath();
      fCtx.fillStyle = gradient;
      fCtx.fill();

      // Draw Glowing Stroke Line
      fCtx.strokeStyle = '#c8ff00';
      fCtx.lineWidth = 2.5;
      fCtx.beginPath();
      points.forEach((val, i) => {
        const x = i * step;
        const y = fHeight - ((val - minVal) / (maxVal - minVal)) * (fHeight - 20) - 10;
        if (i === 0) fCtx.moveTo(x, y);
        else fCtx.lineTo(x, y);
      });
      fCtx.stroke();

      // Pulsing head point
      const lastX = (points.length - 1) * step;
      const lastY = fHeight - ((points[points.length - 1] - minVal) / (maxVal - minVal)) * (fHeight - 20) - 10;
      
      fCtx.fillStyle = '#00f0ff';
      fCtx.beginPath();
      fCtx.arc(lastX, lastY, 4, 0, Math.PI * 2);
      fCtx.fill();
    }
    drawChart();

    // Subtle price tick simulation
    setInterval(() => {
      const delta = (Math.random() - 0.45) * 1.5;
      currentBase = Math.max(1800, currentBase + delta);
      tickerPriceEl.textContent = `$${currentBase.toFixed(2)}`;
      
      const newPoint = points[points.length - 1] + (Math.random() - 0.46) * 4;
      points.shift();
      points.push(Math.max(30, newPoint));
      drawChart();
    }, 2400);
  }

  /* ----------------------------------------------------
     11. INTERACTIVE IOT NODE TOGGLES (SMART-ECHEs)
     ---------------------------------------------------- */
  const iotPills = document.querySelectorAll('.iot-node-pill');
  iotPills.forEach(pill => {
    pill.addEventListener('click', (e) => {
      e.stopPropagation();
      const isActive = pill.classList.toggle('active');
      pill.classList.toggle('offline', !isActive);

      const statusEl = pill.querySelector('.node-status');
      const toggleIcon = pill.querySelector('.node-toggle i');
      
      audioFX.playToggle(isActive);

      if (toggleIcon) {
        toggleIcon.className = isActive ? 'fa-solid fa-toggle-on' : 'fa-solid fa-toggle-off';
      }

      const nodeType = pill.getAttribute('data-node');
      if (statusEl) {
        if (isActive) {
          if (nodeType === 'cctv') statusEl.textContent = '16/16 ONLINE';
          else if (nodeType === 'solar') statusEl.textContent = '4.8 kW / 98%';
          else if (nodeType === 'edge') statusEl.textContent = 'PING: 8ms';
          else if (nodeType === 'fiber') statusEl.textContent = '1.2 Gbps DED';
          statusEl.classList.add('text-accent');
        } else {
          statusEl.textContent = 'STANDBY // OFF';
          statusEl.classList.remove('text-accent');
        }
      }
    });
  });

  /* ----------------------------------------------------
     12. CINEMATIC PROJECT INSPECTION MODAL DATA & CONTROLLER
     ---------------------------------------------------- */
  const modal = document.getElementById('projectModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalPreviewImg = document.getElementById('modalPreviewImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalSpecsList = document.getElementById('modalSpecsList');
  const modalTagsContainer = document.getElementById('modalTagsContainer');
  const modalSysCode = document.getElementById('modalSysCode');
  const modalShareBtn = document.getElementById('modalShareBtn');

  const projectSpecsDatabase = {
    'gridless': {
      title: 'Gridless — Offline-First Event Validation Platform',
      sysCode: 'SPEC // EVT-TECH-01',
      img: 'images/gridless.png',
      desc: 'An offline-first ticketing, guest onboarding, and attendee validation platform. Designed for large-scale venues and African stadium concerts where cell towers become congested or completely severed.',
      specs: [
        'Zero-dependency offline cryptographic ticket verification utilizing Web Crypto API (ECDSA sec256k1 keys).',
        'Bidirectional offline IndexedDB synchronization queue with optimistic background Service Worker replay.',
        'Camera QR scan decoding pipeline executed client-side via WebAssembly ZXing engine at 60 FPS.',
        'Sub-millisecond verification throughput: validates up to 80 guests per minute per handheld checkpoint.',
        'Built-in instant multi-currency settlement rails and anti-duplicate ticket replay protection.'
      ],
      tags: ['TypeScript', 'Next.js 14', 'PWA & Service Worker', 'IndexedDB', 'Web Crypto API', 'Node.js', 'WASM']
    },
    'ark-global': {
      title: 'ARK Global Investment Connection',
      sysCode: 'SPEC // FIN-TECH-02',
      img: 'images/ark-global.png',
      desc: 'Global multi-continent equities connection terminal mockup & interactive UI prototype. Built to explore cross-border stock trading workflows, depth-of-market order books, and real-time portfolio sector allocation.',
      specs: [
        'High-frequency WebSocket price tick stream handling 1,000+ state updates per second with zero UI jank.',
        'Custom WebGL and Canvas 2D charting engine rendering volumetric depth, order book spreads, and candlestick patterns.',
        'Reactive client-side state engine decoupling chart rendering loops from background data ingestion.',
        'Institutional order execution simulation with live slippage and currency exchange conversion calculations.'
      ],
      tags: ['React', 'TypeScript', 'State Engine', 'Tailwind CSS', 'Canvas 2D', 'Financial Telemetry']
    },
    'smart-eches': {
      title: 'Smart-Eches — Enterprise IT & IoT Cloud Hub',
      sysCode: 'SPEC // CLOUD-IOT-03',
      img: 'images/smart-eches.png',
      desc: 'Enterprise corporate networking, surveillance monitoring, and smart home automation infrastructure platform with 24/7 automated telemetry failover.',
      specs: [
        'Centralized cloud management console supervising distributed residential solar inverters & IP CCTV mesh networks.',
        'Autonomous heartbeat health monitoring pinging distributed edge servers with 99.99% uptime SLA verification.',
        'Real-time power yield telemetry tracking battery charge cycles and renewable energy grid savings.',
        'Automated incident ticketing pipeline triggering emergency technician dispatch within 4 hours.'
      ],
      tags: ['Full-Stack', 'IoT Mesh', 'Cloud Infrastructure', 'Docker', 'REST API', 'Enterprise Security']
    },
    'aikon-commercial': {
      title: 'Aikon Commercial Ventures',
      sysCode: 'SPEC // ENERGY-OIL-04',
      img: 'images/aikon-commercial.png',
      desc: 'Upstream and downstream energy logistics and petroleum supply operations portal. Built to streamline industrial quote requests (RFQ), equipment procurement catalogs, and marine transit tracking.',
      specs: [
        'High-security enterprise procurement portal handling corporate RFQ inquiries for major energy firms.',
        'Marine vessel and fleet transit tracking dashboard with automated shipment status telemetry.',
        'Role-based access control (RBAC) with audit logs for compliance across oil & gas regulatory frameworks.',
        'Ultra-fast static generation delivering instantaneous catalog browsing across low-bandwidth maritime links.'
      ],
      tags: ['System Architecture', 'Industrial Procurement', 'REST APIs', 'Enterprise Auth', 'PostgreSQL']
    }
  };

  function openProjectModal(projectId) {
    const data = projectSpecsDatabase[projectId];
    if (!data) return;

    audioFX.playClick(950);

    modalTitle.textContent = data.title;
    modalSysCode.textContent = data.sysCode;
    modalDesc.textContent = data.desc;
    modalPreviewImg.src = data.img;
    modalPreviewImg.alt = data.title;

    // Specs list
    modalSpecsList.innerHTML = data.specs.map(spec => `
      <li>
        <i class="fa-solid fa-circle-check"></i>
        <span>${spec}</span>
      </li>
    `).join('');

    // Tags
    modalTagsContainer.innerHTML = data.tags.map(tag => `
      <span class="bento-tag">${tag}</span>
    `).join('');

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    audioFX.playClick(500);
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Attach card and button click listeners
  bentoCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't open modal if clicking internal interactive triggers
      if (e.target.closest('#simulateScanBtn') || e.target.closest('.iot-node-pill')) {
        return;
      }
      const projectId = card.getAttribute('data-project-id');
      if (projectId) openProjectModal(projectId);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectModal);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeProjectModal();
    }
  });

  if (modalShareBtn) {
    modalShareBtn.addEventListener('click', () => {
      audioFX.playClick(800);
      if (navigator.clipboard) {
        navigator.clipboard.writeText(window.location.href);
        const originalText = modalShareBtn.innerHTML;
        modalShareBtn.innerHTML = '<i class="fa-solid fa-check"></i> Link Copied!';
        setTimeout(() => {
          modalShareBtn.innerHTML = originalText;
        }, 2000);
      }
    });
  }

  /* ----------------------------------------------------
     13. MOBILE FLOATING DOCK ACTIVE OBSERVER
     ---------------------------------------------------- */
  const dockItems = document.querySelectorAll('.mobile-dock-item');
  const sections = document.querySelectorAll('section[id]');

  if (dockItems.length > 0 && sections.length > 0 && 'IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -50% 0px',
      threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          dockItems.forEach(item => {
            const href = item.getAttribute('href');
            if (href && href.includes('#' + id)) {
              dockItems.forEach(i => i.classList.remove('active'));
              item.classList.add('active');
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach(sec => sectionObserver.observe(sec));
  }

  /* ----------------------------------------------------
     14. ANIMATED NUMBER COUNTERS
     ---------------------------------------------------- */
  const counterEls = document.querySelectorAll('[data-counter]');

  if (counterEls.length > 0 && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const targetNum = parseFloat(el.getAttribute('data-counter'));
          const isFloat = targetNum % 1 !== 0;
          const duration = 1200;
          const startTime = performance.now();

          function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const currentNum = easeProgress * targetNum;

            el.textContent = isFloat ? currentNum.toFixed(1) : Math.floor(currentNum);

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              el.textContent = isFloat ? targetNum.toFixed(1) : targetNum;
            }
          }

          requestAnimationFrame(updateCounter);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.2 });

    counterEls.forEach(el => counterObserver.observe(el));
  }

  /* ----------------------------------------------------
     15. ACTIVE PAGE HIGHLIGHTING IN NAV
     ---------------------------------------------------- */
  const currentPath = window.location.pathname.split('/').filter(Boolean).pop() || '';
  document.querySelectorAll('.nav-links a, .mobile-dock-item').forEach(link => {
    const href = link.getAttribute('href');
    if (href && !href.includes('#')) {
      const linkPath = href.split('/').filter(Boolean).pop() || '';
      if (currentPath === linkPath) {
        link.classList.add('active');
      }
    }
  });

});
