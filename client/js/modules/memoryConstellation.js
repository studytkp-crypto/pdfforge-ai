/**
 * StudyPdfAI — Memory Constellation Module
 * Visualizes memory consolidation happening live: glowing flashcard nodes
 * connecting into a reinforced synaptic neural network driven by scroll position.
 */

export class MemoryConstellation {
  constructor(canvasEl, options = {}) {
    this.canvas = canvasEl;
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.options = Object.assign({
      nodeCount: 36,
      accentViolet: '#7C5CFF',
      accentEmerald: '#3ECF8E',
      accentRose: '#FF6B6B'
    }, options);

    this.nodes = [];
    this.animId = null;
    this.scrollProgress = 0.5;
    this.isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.observer = null;
    this.isVisible = true;

    this.init();
  }

  init() {
    this.resize();
    this.createNodes();

    // IntersectionObserver to pause rendering when out of viewport
    if ('IntersectionObserver' in window) {
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          this.isVisible = entry.isIntersecting;
          if (this.isVisible && !this.isReducedMotion && !this.animId) {
            this.loop();
          }
        });
      }, { threshold: 0.1 });
      this.observer.observe(this.canvas);
    }

    // Window Resize Handler
    this.resizeHandler = () => this.resize();
    window.addEventListener('resize', this.resizeHandler);

    // Scroll-driven progress
    this.scrollHandler = () => {
      const rect = this.canvas.getBoundingClientRect();
      const windowH = window.innerHeight;
      const progress = Math.max(0, Math.min(1, 1 - (rect.top / windowH)));
      this.scrollProgress = 0.2 + progress * 0.8;
      if (this.isReducedMotion) this.drawStatic();
    };
    window.addEventListener('scroll', this.scrollHandler, { passive: true });

    if (this.isReducedMotion) {
      this.drawStatic();
    } else {
      this.loop();
    }
  }

  resize() {
    if (!this.canvas) return;
    const parent = this.canvas.parentElement;
    this.width = this.canvas.width = parent ? parent.offsetWidth : window.innerWidth;
    this.height = this.canvas.height = parent ? parent.offsetHeight : 220;
    if (this.nodes.length === 0) this.createNodes();
  }

  createNodes() {
    this.nodes = [];
    const count = Math.max(20, Math.min(60, this.options.nodeCount));
    for (let i = 0; i < count; i++) {
      const rand = Math.random();
      let color = this.options.accentEmerald; // Strong
      let glow = 'rgba(62, 207, 142, 0.4)';
      if (rand < 0.25) {
        color = this.options.accentViolet; // Due / active
        glow = 'rgba(124, 92, 255, 0.45)';
      } else if (rand < 0.35) {
        color = this.options.accentRose; // Fading
        glow = 'rgba(255, 107, 107, 0.4)';
      }

      this.nodes.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 2 + 1.8,
        baseRadius: Math.random() * 2 + 1.8,
        color,
        glow,
        pulseAngle: Math.random() * Math.PI * 2,
        pulseSpeed: 0.02 + Math.random() * 0.02
      });
    }
  }

  drawStatic() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.width, this.height);
    const maxDist = 90;

    for (let i = 0; i < this.nodes.length; i++) {
      const n = this.nodes[i];
      this.ctx.beginPath();
      this.ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = n.color;
      this.ctx.fill();

      for (let j = i + 1; j < this.nodes.length; j++) {
        const m = this.nodes[j];
        const dx = n.x - m.x;
        const dy = n.y - m.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          this.ctx.beginPath();
          this.ctx.moveTo(n.x, n.y);
          this.ctx.lineTo(m.x, m.y);
          this.ctx.strokeStyle = `rgba(124, 92, 255, ${0.4 * (1 - dist / maxDist)})`;
          this.ctx.lineWidth = 1;
          this.ctx.stroke();
        }
      }
    }
  }

  loop() {
    if (!this.isVisible || this.isReducedMotion) return;

    this.ctx.clearRect(0, 0, this.width, this.height);
    const maxDist = 110 * this.scrollProgress;

    for (let i = 0; i < this.nodes.length; i++) {
      const n = this.nodes[i];
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < 0 || n.x > this.width) n.vx *= -1;
      if (n.y < 0 || n.y > this.height) n.vy *= -1;

      n.pulseAngle += n.pulseSpeed;
      const currentRadius = n.baseRadius + Math.sin(n.pulseAngle) * 0.6;

      this.ctx.beginPath();
      this.ctx.arc(n.x, n.y, currentRadius, 0, Math.PI * 2);
      this.ctx.fillStyle = n.color;
      this.ctx.shadowBlur = 8 * this.scrollProgress;
      this.ctx.shadowColor = n.glow;
      this.ctx.fill();
      this.ctx.shadowBlur = 0;

      for (let j = i + 1; j < this.nodes.length; j++) {
        const m = this.nodes[j];
        const dx = n.x - m.x;
        const dy = n.y - m.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * (0.2 + this.scrollProgress * 0.4);
          this.ctx.beginPath();
          this.ctx.moveTo(n.x, n.y);
          this.ctx.lineTo(m.x, m.y);
          this.ctx.strokeStyle = `rgba(124, 92, 255, ${alpha})`;
          this.ctx.lineWidth = 1;
          this.ctx.stroke();
        }
      }
    }

    this.animId = requestAnimationFrame(() => this.loop());
  }

  updateNodeCount(count) {
    this.options.nodeCount = count;
    this.createNodes();
  }

  destroy() {
    if (this.animId) cancelAnimationFrame(this.animId);
    if (this.observer) this.observer.disconnect();
    window.removeEventListener('resize', this.resizeHandler);
    window.removeEventListener('scroll', this.scrollHandler);
  }
}
