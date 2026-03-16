import { useEffect, useRef } from "react";

export default function LidarRadar() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const angleRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let animId: number;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const r = Math.min(cx, cy) - 4;

      // fade effect
      ctx.fillStyle = "hsla(0,0%,97%,0.15)";
      ctx.fillRect(0, 0, w, h);

      // rings
      ctx.strokeStyle = "hsl(0,0%,85%)";
      ctx.lineWidth = 0.5;
      for (let i = 1; i <= 3; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, (r / 3) * i, 0, Math.PI * 2);
        ctx.stroke();
      }

      // cross lines
      ctx.beginPath();
      ctx.moveTo(cx - r, cy);
      ctx.lineTo(cx + r, cy);
      ctx.moveTo(cx, cy - r);
      ctx.lineTo(cx, cy + r);
      ctx.stroke();

      // sweep line
      const angle = angleRef.current;
      const grad = ctx.createLinearGradient(
        cx, cy,
        cx + Math.cos(angle) * r,
        cy + Math.sin(angle) * r
      );
      grad.addColorStop(0, "hsla(145,80%,30%,0.8)");
      grad.addColorStop(1, "hsla(145,80%,30%,0.05)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r);
      ctx.stroke();

      // sweep arc glow
      ctx.fillStyle = "hsla(145,80%,30%,0.06)";
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, angle - 0.5, angle);
      ctx.closePath();
      ctx.fill();

      // center dot
      ctx.fillStyle = "hsl(145,80%,30%)";
      ctx.beginPath();
      ctx.arc(cx, cy, 3, 0, Math.PI * 2);
      ctx.fill();

      // some static "blips"
      const blips = [
        { a: 0.8, d: 0.6 },
        { a: 2.1, d: 0.4 },
        { a: 3.9, d: 0.8 },
        { a: 5.2, d: 0.3 },
      ];
      blips.forEach((b) => {
        const diff = ((angle - b.a) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
        if (diff < 1.0) {
          const opacity = 1 - diff;
          ctx.fillStyle = `hsla(145,80%,40%,${opacity * 0.8})`;
          ctx.beginPath();
          ctx.arc(
            cx + Math.cos(b.a) * r * b.d,
            cy + Math.sin(b.a) * r * b.d,
            3, 0, Math.PI * 2
          );
          ctx.fill();
        }
      });

      angleRef.current += 0.03;
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="flex flex-col items-center gap-2">
      <span className="text-[10px] tracking-[0.2em] text-muted-foreground font-sans uppercase">
        LIDAR SCAN
      </span>
      <canvas
        ref={canvasRef}
        width={160}
        height={160}
        className="rounded-full border border-border bg-background"
      />
      <span className="font-mono text-xs text-primary">SCANNING</span>
    </div>
  );
}
