import React, { useEffect, useRef } from 'react';

export const TelemetryBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles = [];
    const particleCount = 25;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 1,
        alpha: Math.random() * 0.15 + 0.05,
        type: Math.random() > 0.65 ? 'telemetry' : 'dot',
        label: ['SPD', 'RPM', 'GEAR', 'TMP', 'BRK', 'THR', 'G-FRC'][Math.floor(Math.random() * 7)],
        val: 0
      });
    }

    const drawGrid = () => {
      ctx.strokeStyle = 'rgba(0, 161, 155, 0.025)';
      ctx.lineWidth = 1;
      const gridSize = 100;
      
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
    };

    const drawParticles = () => {
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.fillStyle = `rgba(0, 161, 155, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        if (p.type === 'telemetry') {
          if (p.label === 'SPD') p.val = Math.floor(Math.random() * 40 + 290);
          else if (p.label === 'RPM') p.val = Math.floor(Math.random() * 1000 + 11500);
          else if (p.label === 'GEAR') p.val = Math.floor(Math.random() * 3 + 5);
          else if (p.label === 'TMP') p.val = Math.floor(Math.random() * 5 + 95);
          else if (p.label === 'BRK') p.val = Math.floor(Math.random() * 100);
          else if (p.label === 'THR') p.val = Math.floor(Math.random() * 40 + 60);
          else if (p.label === 'G-FRC') p.val = (Math.random() * 2 + 1.5).toFixed(1);

          ctx.font = '8px Orbitron, monospace';
          ctx.fillStyle = `rgba(0, 161, 155, ${p.alpha * 0.7})`;
          ctx.fillText(`[${p.label}: ${p.val}]`, p.x + 8, p.y + 3);

          ctx.strokeStyle = `rgba(0, 161, 155, ${p.alpha * 0.4})`;
          ctx.beginPath();
          ctx.moveTo(p.x - 4, p.y);
          ctx.lineTo(p.x + 4, p.y);
          ctx.moveTo(p.x, p.y - 4);
          ctx.lineTo(p.x, p.y + 4);
          ctx.stroke();
        }
      });
    };

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawGrid();
      drawParticles();
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};
