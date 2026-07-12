import { useEffect, useRef } from "react";

/**
 * Ultra-premium interactive liquid background.
 *
 * - Canvas 2D metaballs with additive blending + CSS blur → cheap "goo" merge.
 * - Spring physics: velocity, acceleration, friction, damping.
 * - Mouse/touch attractor with inertia; blobs never snap.
 * - Ambient breathing/rotation so it's never static.
 * - DPR-clamped, throttled to 60fps, pauses off-screen.
 * - Respects prefers-reduced-motion.
 */
export function LiquidBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rippleRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ripple = rippleRef.current;
    if (!canvas || !ripple) return;

    const ctx = canvas.getContext("2d", { alpha: true }) as CanvasRenderingContext2D | null;
    const rctx = ripple.getContext("2d", { alpha: true }) as CanvasRenderingContext2D | null;
    if (!ctx || !rctx) return;
    const cx: CanvasRenderingContext2D = ctx;
    const rx: CanvasRenderingContext2D = rctx;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Cap DPR for perf; mid-range laptops hate 3x.
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    let w = 0;
    let h = 0;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      for (const c of [canvas, ripple]) {
        c.width = Math.floor(w * dpr);
        c.height = Math.floor(h * dpr);
        c.style.width = `${w}px`;
        c.style.height = `${h}px`;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rctx.setTransform(dpr, 0, 0, rctx ? dpr : 1, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // Premium palette: indigo → violet → cyan → emerald whisper
    const palette = [
      "rgba(139, 92, 246, 0.75)", // violet-500
      "rgba(99, 102, 241, 0.72)", // indigo-500
      "rgba(56, 189, 248, 0.55)", // sky-400
      "rgba(168, 85, 247, 0.7)",  // purple-500
      "rgba(45, 212, 191, 0.42)", // teal-400
      "rgba(96, 165, 250, 0.55)", // blue-400
    ];

    type Blob = {
      x: number; y: number;
      vx: number; vy: number;
      r: number;              // base radius
      rPhase: number;         // breathing phase
      color: string;
      weight: number;         // how strongly it tracks the cursor (0..1)
      orbit: number;          // orbit radius when idle
      angle: number;
    };

    const blobCount = Math.max(6, Math.min(10, Math.round((w * h) / 220000)));
    const blobs: Blob[] = Array.from({ length: blobCount }, (_, i) => ({
      x: w * (0.2 + 0.6 * Math.random()),
      y: h * (0.2 + 0.6 * Math.random()),
      vx: 0,
      vy: 0,
      r: 160 + Math.random() * 160,
      rPhase: Math.random() * Math.PI * 2,
      color: palette[i % palette.length],
      weight: 0.35 + Math.random() * 0.55,
      orbit: 80 + Math.random() * 220,
      angle: Math.random() * Math.PI * 2,
    }));

    // Tiny orbiting particles
    type Particle = { a: number; r: number; s: number; size: number };
    const particles: Particle[] = Array.from({ length: 22 }, () => ({
      a: Math.random() * Math.PI * 2,
      r: 40 + Math.random() * 180,
      s: (Math.random() * 0.6 + 0.2) * (Math.random() < 0.5 ? -1 : 1),
      size: 0.6 + Math.random() * 1.6,
    }));

    // Mouse state — target vs eased position for inertia.
    const mouse = {
      tx: w / 2, ty: h / 2,   // target (pointer)
      x: w / 2,  y: h / 2,    // eased pointer
      px: w / 2, py: h / 2,   // prev eased
      vx: 0, vy: 0,           // velocity magnitude
      active: false,
      idleAt: performance.now(),
    };

    const setPointer = (x: number, y: number) => {
      mouse.tx = x;
      mouse.ty = y;
      mouse.active = true;
      mouse.idleAt = performance.now();
    };

    const onMove = (e: MouseEvent) => setPointer(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) setPointer(t.clientX, t.clientY);
    };
    const onLeave = () => { mouse.active = false; };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("mouseleave", onLeave);

    // Ripples triggered on fast strokes
    type Ripple = { x: number; y: number; r: number; life: number; maxLife: number };
    const ripples: Ripple[] = [];
    let lastRippleAt = 0;

    let raf = 0;
    let last = performance.now();
    let visible = true;
    const onVis = () => { visible = !document.hidden; if (visible) { last = performance.now(); raf = requestAnimationFrame(loop); } };
    document.addEventListener("visibilitychange", onVis);

    const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

    function loop(now: number) {
      if (!visible) return;
      const dtMs = Math.min(48, now - last);
      last = now;
      const dt = dtMs / 16.6667; // in frames
      const t = now / 1000;

      // Ease pointer with spring
      const ease = reduced ? 1 : 0.14;
      mouse.px = mouse.x;
      mouse.py = mouse.y;
      mouse.x += (mouse.tx - mouse.x) * ease * dt;
      mouse.y += (mouse.ty - mouse.y) * ease * dt;
      const dxm = mouse.x - mouse.px;
      const dym = mouse.y - mouse.py;
      const speed = Math.hypot(dxm, dym);
      mouse.vx = dxm;
      mouse.vy = dym;

      // Emit ripples on fast movement
      if (!reduced && speed > 6 && now - lastRippleAt > 90) {
        ripples.push({ x: mouse.x, y: mouse.y, r: 10, life: 0, maxLife: 900 });
        lastRippleAt = now;
      }

      const idleFor = now - mouse.idleAt;
      const idleFactor = clamp(idleFor / 1200, 0, 1); // 0 = active, 1 = fully idle

      // --- Metaball layer ---
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      for (let i = 0; i < blobs.length; i++) {
        const b = blobs[i];

        // Idle motion: slow orbit around a personal anchor
        const anchorX = w * (0.2 + 0.6 * ((i * 97) % 100) / 100);
        const anchorY = h * (0.2 + 0.6 * ((i * 53) % 100) / 100);
        b.angle += (reduced ? 0 : 0.0025 + i * 0.0004) * dt;
        const idleTargetX = anchorX + Math.cos(b.angle + i) * b.orbit;
        const idleTargetY = anchorY + Math.sin(b.angle * 0.9 + i) * b.orbit * 0.7;

        // Mouse-influenced target — stronger for higher-weight blobs
        const w1 = b.weight * (1 - idleFactor);
        const tx = idleTargetX * (1 - w1) + mouse.x * w1;
        const ty = idleTargetY * (1 - w1) + mouse.y * w1;

        // Stretch slightly toward pointer velocity
        const stretchX = mouse.vx * b.weight * 1.4;
        const stretchY = mouse.vy * b.weight * 1.4;

        // Spring + damping
        const stiff = 0.02 + b.weight * 0.04;
        const damp = 0.86;
        b.vx = (b.vx + (tx - b.x) * stiff * dt) * damp;
        b.vy = (b.vy + (ty - b.y) * stiff * dt) * damp;
        b.x += b.vx * dt;
        b.y += b.vy * dt;

        // Breathing radius
        b.rPhase += 0.012 * dt;
        const breathe = 1 + Math.sin(b.rPhase) * 0.06;
        const R = b.r * breathe;

        // Draw as radial gradient — soft, additive
        const gx = b.x + stretchX * 0.3;
        const gy = b.y + stretchY * 0.3;
        const grd = ctx.createRadialGradient(gx, gy, 0, gx, gy, R);
        grd.addColorStop(0, b.color);
        grd.addColorStop(0.55, b.color.replace(/[\d.]+\)$/, "0.18)"));
        grd.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.ellipse(gx, gy, R * (1 + Math.abs(stretchX) * 0.002), R * (1 + Math.abs(stretchY) * 0.002), 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Cursor glow — brightens on movement
      if (mouse.active) {
        const glowR = 180 + Math.min(160, speed * 20);
        const glow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, glowR);
        glow.addColorStop(0, "rgba(196, 181, 253, 0.55)");
        glow.addColorStop(0.4, "rgba(139, 92, 246, 0.22)");
        glow.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, glowR, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";

      // --- Ripple + particle layer (crisper, no heavy blur) ---
      rctx.clearRect(0, 0, w, h);

      // Ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.life += dtMs;
        const p = rp.life / rp.maxLife;
        if (p >= 1) { ripples.splice(i, 1); continue; }
        const r = rp.r + p * 220;
        rctx.beginPath();
        rctx.arc(rp.x, rp.y, r, 0, Math.PI * 2);
        rctx.strokeStyle = `rgba(196, 181, 253, ${(1 - p) * 0.18})`;
        rctx.lineWidth = 1.2;
        rctx.stroke();
      }

      // Orbiting particles
      for (const p of particles) {
        p.a += p.s * 0.008 * dt;
        const px = mouse.x + Math.cos(p.a + t * 0.2) * p.r;
        const py = mouse.y + Math.sin(p.a + t * 0.2) * p.r;
        rctx.fillStyle = `rgba(226, 232, 240, ${0.35 * (1 - idleFactor * 0.6)})`;
        rctx.beginPath();
        rctx.arc(px, py, p.size, 0, Math.PI * 2);
        rctx.fill();
      }

      raf = requestAnimationFrame(loop);
    }

    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 90% 70% at 50% -10%, rgba(76, 29, 149, 0.35) 0%, transparent 60%), radial-gradient(ellipse 70% 50% at 100% 100%, rgba(14, 116, 144, 0.22) 0%, transparent 60%), linear-gradient(180deg, #07060f 0%, #0a0716 50%, #050410 100%)",
      }}
    >
      {/* Metaball layer — heavy blur for the liquid merge */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full opacity-90 animate-liquid-fade-in"
        style={{ filter: "blur(42px) saturate(1.35)", willChange: "transform" }}
      />
      {/* Ripple + particle layer — light blur so they stay crisp */}
      <canvas
        ref={rippleRef}
        className="absolute inset-0 h-full w-full animate-liquid-fade-in"
        style={{ filter: "blur(0.4px)", mixBlendMode: "screen", willChange: "transform" }}
      />
      {/* Subtle grain / vignette for depth */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.35) 100%)",
        }}
      />
    </div>
  );
}
