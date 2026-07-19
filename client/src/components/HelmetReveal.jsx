import { useRef, useEffect } from "react";
import gsap from "gsap";

/* ═══════════════════════════════════════════════════════
   CONFIGURATION — Tweak these to align the helmet
   ═══════════════════════════════════════════════════════ */
const HELMET_CONFIG = {
  /* ── Position (% of container) ───────────────────── */
  top: "-4%",
  left: "50%",
  /* ── Size (% of container width) ─────────────────── */
  width: "75%",
  /* ── Transform ───────────────────────────────────── */
  transformOrigin: "center center",
  scale: 1,
  translateX: "-50%",
  translateY: "0%",
};

/* ── Fluid reveal settings ─────────────────────────── */
const REVEAL_CONFIG = {
  brushRadius: 120,       // size of the reveal brush
  fadeSpeed: 0.008,        // how fast old paint fades (lower = longer linger)
  brushOpacity: 0.55,      // how opaque each brush stroke is
  smoothing: 0.2,          // GSAP quickTo duration for smooth cursor follow
  fadeOutDelay: 0.8,       // seconds to wait after mouse leave before fading
  fadeOutDuration: 2.5,    // seconds for the full fade-out after leaving
};

/* ═══════════════════════════════════════════════════════
   COMPONENT — Canvas-based fluid reveal
   ═══════════════════════════════════════════════════════ */
export default function HelmetReveal({
  portraitSrc = "/portrait.jpg",
  helmetSrc = "/helmet.png",
  className = "",
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const helmetImgRef = useRef(new Image());
  const maskCanvasRef = useRef(null);

  const smoothMouse = useRef({ x: -9999, y: -9999 });
  const rafId = useRef(null);
  const isHovering = useRef(false);
  const helmetLoaded = useRef(false);
  const canvasSize = useRef({ w: 0, h: 0 });
  const fadeOutTween = useRef(null);

  /* GSAP quickTo for fluid mouse interpolation */
  const qx = useRef(null);
  const qy = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    /* ── Create offscreen mask canvas ────────────────── */
    const maskCanvas = document.createElement("canvas");
    maskCanvasRef.current = maskCanvas;

    /* ── Load helmet image ───────────────────────────── */
    const helmetImg = helmetImgRef.current;
    helmetImg.src = helmetSrc;
    helmetImg.onload = () => {
      helmetLoaded.current = true;
      resizeCanvases();
    };

    /* ── Size canvases to match rendered area ─────────── */
    const resizeCanvases = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const w = Math.round(rect.width * dpr);
      const h = Math.round(rect.height * dpr);
      if (w <= 0 || h <= 0) return;

      canvas.width = w;
      canvas.height = h;
      maskCanvas.width = w;
      maskCanvas.height = h;
      canvasSize.current = { w, h };
    };

    /* ── GSAP quickTo for buttery-smooth cursor ──────── */
    qx.current = gsap.quickTo(smoothMouse.current, "x", {
      duration: REVEAL_CONFIG.smoothing,
      ease: "power2.out",
    });
    qy.current = gsap.quickTo(smoothMouse.current, "y", {
      duration: REVEAL_CONFIG.smoothing,
      ease: "power2.out",
    });

    /* ═══════════════════════════════════════════════════
       RENDER LOOP — the "watery" paint effect
       ═══════════════════════════════════════════════════ */
    let isRunning = false;

    const tick = () => {
      if (!helmetLoaded.current) {
        rafId.current = requestAnimationFrame(tick);
        return;
      }

      const ctx = canvas.getContext("2d");
      const maskCtx = maskCanvas.getContext("2d");
      const { w, h } = canvasSize.current;
      const dpr = window.devicePixelRatio || 1;

      if (w <= 0 || h <= 0) {
        rafId.current = requestAnimationFrame(tick);
        return;
      }

      /* 1. Slowly fade existing mask (creates the linger) */
      maskCtx.globalCompositeOperation = "destination-out";
      maskCtx.fillStyle = `rgba(0, 0, 0, ${REVEAL_CONFIG.fadeSpeed})`;
      maskCtx.fillRect(0, 0, w, h);
      maskCtx.globalCompositeOperation = "source-over";

      /* 2. Paint a soft circle at the cursor position */
      if (isHovering.current) {
        const mx = smoothMouse.current.x * dpr;
        const my = smoothMouse.current.y * dpr;
        const r = REVEAL_CONFIG.brushRadius * dpr;

        if (mx > -999 && my > -999) {
          const grad = maskCtx.createRadialGradient(mx, my, 0, mx, my, r);
          grad.addColorStop(0, `rgba(255,255,255,${REVEAL_CONFIG.brushOpacity})`);
          grad.addColorStop(0.4, `rgba(255,255,255,${REVEAL_CONFIG.brushOpacity * 0.6})`);
          grad.addColorStop(0.7, `rgba(255,255,255,${REVEAL_CONFIG.brushOpacity * 0.2})`);
          grad.addColorStop(1, "rgba(255,255,255,0)");
          maskCtx.fillStyle = grad;
          maskCtx.beginPath();
          maskCtx.arc(mx, my, r, 0, Math.PI * 2);
          maskCtx.fill();
        }
      }

      /* 3. Composite helmet through the mask onto display canvas */
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(maskCanvas, 0, 0);
      ctx.globalCompositeOperation = "source-in";
      ctx.drawImage(helmetImg, 0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";

      /* 4. Keep looping while there's paint on the mask */
      if (isHovering.current || hasMaskContent(maskCtx, w, h)) {
        rafId.current = requestAnimationFrame(tick);
      } else {
        isRunning = false;
      }
    };

    /* Quick check: does the mask still have visible pixels? */
    const hasMaskContent = (maskCtx, w, h) => {
      /* Sample a few points instead of scanning the whole canvas */
      const samples = [
        [w * 0.25, h * 0.25],
        [w * 0.5, h * 0.5],
        [w * 0.75, h * 0.75],
        [w * 0.5, h * 0.25],
        [w * 0.25, h * 0.5],
      ];
      for (const [sx, sy] of samples) {
        const pixel = maskCtx.getImageData(
          Math.round(sx), Math.round(sy), 1, 1
        ).data;
        if (pixel[3] > 2) return true;
      }
      return false;
    };

    const startLoop = () => {
      if (!isRunning) {
        isRunning = true;
        rafId.current = requestAnimationFrame(tick);
      }
    };

    /* ── Mouse events ────────────────────────────────── */
    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      qx.current(e.clientX - rect.left);
      qy.current(e.clientY - rect.top);
    };

    const onEnter = (e) => {
      isHovering.current = true;

      /* Kill any pending fade-out */
      if (fadeOutTween.current) {
        fadeOutTween.current.kill();
        fadeOutTween.current = null;
      }

      /* Seed cursor position */
      const rect = canvas.getBoundingClientRect();
      smoothMouse.current.x = e.clientX - rect.left;
      smoothMouse.current.y = e.clientY - rect.top;

      resizeCanvases();

      /* Fade canvas in */
      gsap.to(canvas, { opacity: 1, duration: 0.3, ease: "power2.out" });

      startLoop();
    };

    const onLeave = () => {
      isHovering.current = false;

      /* Let the paint linger, then slowly fade out the entire canvas */
      fadeOutTween.current = gsap.to(canvas, {
        opacity: 0,
        duration: REVEAL_CONFIG.fadeOutDuration,
        delay: REVEAL_CONFIG.fadeOutDelay,
        ease: "power2.inOut",
        onComplete: () => {
          /* Clean up mask canvas after fade completes */
          const maskCtx = maskCanvas.getContext("2d");
          maskCtx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
        },
      });

      /* The tick loop keeps running to animate the natural fade of paint */
    };

    /* ── Resize observer ─────────────────────────────── */
    const ro = new ResizeObserver(() => {
      if (helmetLoaded.current) resizeCanvases();
    });
    ro.observe(container);

    container.addEventListener("mousemove", onMove);
    container.addEventListener("mouseenter", onEnter);
    container.addEventListener("mouseleave", onLeave);

    return () => {
      container.removeEventListener("mousemove", onMove);
      container.removeEventListener("mouseenter", onEnter);
      container.removeEventListener("mouseleave", onLeave);
      ro.disconnect();
      cancelAnimationFrame(rafId.current);
      if (fadeOutTween.current) fadeOutTween.current.kill();
    };
  }, [helmetSrc]);

  /* ── Positioning style (shared by canvas) ──────────── */
  const positionStyle = {
    position: "absolute",
    top: HELMET_CONFIG.top,
    left: HELMET_CONFIG.left,
    width: HELMET_CONFIG.width,
    transformOrigin: HELMET_CONFIG.transformOrigin,
    transform: `translateX(${HELMET_CONFIG.translateX}) translateY(${HELMET_CONFIG.translateY}) scale(${HELMET_CONFIG.scale})`,
    pointerEvents: "none",
  };

  return (
    <div
      ref={containerRef}
      className={`relative select-none cursor-crosshair ${className}`}
      style={{
        /* Fit the square portrait within the viewport */
        height: "min(100vh, 100vw)",
        width: "min(100vh, 100vw)",
      }}
    >
      {/* ── Base portrait ──────────────────────────────── */}
      <img
        src={portraitSrc}
        alt="Portrait"
        className="block w-full h-full"
        draggable={false}
        style={{ objectFit: "contain" }}
      />

      {/* ── Canvas reveal layer (fluid paint effect) ───── */}
      <canvas
        ref={canvasRef}
        className="block"
        style={{
          ...positionStyle,
          opacity: 0,
          /* Match the helmet image aspect ratio */
          aspectRatio: "733 / 917",
        }}
      />
    </div>
  );
}
