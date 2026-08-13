"use client";

import { useEffect, useRef } from "react";

const SIGNALS = [
  [0.17, 0.27, 1.0],
  [0.28, 0.71, 0.72],
  [0.36, 0.38, 0.54],
  [0.62, 0.24, 0.82],
  [0.68, 0.66, 0.58],
  [0.79, 0.42, 0.92],
  [0.86, 0.73, 0.48],
] as const;

const TAU = Math.PI * 2;

function angleDistance(a: number, b: number) {
  return Math.abs(((a - b + Math.PI) % TAU) - Math.PI);
}

export default function RadarBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;
    const surface: HTMLCanvasElement = canvas;
    const drawing: CanvasRenderingContext2D = context;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      surface.width = Math.round(width * dpr);
      surface.height = Math.round(height * dpr);
      surface.style.width = `${width}px`;
      surface.style.height = `${height}px`;
      drawing.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(time: number) {
      drawing.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const gridSize = width < 640 ? 48 : 64;
      const maxRadius = Math.hypot(width, height) * 0.56;
      const scanAngle = reducedMotion ? -0.58 : (time * 0.00016 - Math.PI / 2) % TAU;

      drawing.lineWidth = 1;
      drawing.strokeStyle = "rgba(255,255,255,0.035)";
      drawing.beginPath();
      for (let x = centerX % gridSize; x < width; x += gridSize) {
        drawing.moveTo(x, 0);
        drawing.lineTo(x, height);
      }
      for (let y = centerY % gridSize; y < height; y += gridSize) {
        drawing.moveTo(0, y);
        drawing.lineTo(width, y);
      }
      drawing.stroke();

      drawing.strokeStyle = "rgba(255,255,255,0.055)";
      for (let radius = gridSize * 1.65; radius < maxRadius; radius += gridSize * 1.65) {
        drawing.beginPath();
        drawing.arc(centerX, centerY, radius, 0, TAU);
        drawing.stroke();
      }

      drawing.strokeStyle = "rgba(255,255,255,0.07)";
      drawing.beginPath();
      drawing.moveTo(centerX, 0);
      drawing.lineTo(centerX, height);
      drawing.moveTo(0, centerY);
      drawing.lineTo(width, centerY);
      drawing.stroke();

      if (!reducedMotion) {
        const sweep = drawing.createConicGradient(scanAngle - 0.48, centerX, centerY);
        sweep.addColorStop(0, "rgba(110,231,183,0)");
        sweep.addColorStop(0.045, "rgba(110,231,183,0.065)");
        sweep.addColorStop(0.09, "rgba(110,231,183,0)");
        sweep.addColorStop(1, "rgba(110,231,183,0)");
        drawing.fillStyle = sweep;
        drawing.beginPath();
        drawing.arc(centerX, centerY, maxRadius, 0, TAU);
        drawing.fill();
      }

      drawing.strokeStyle = "rgba(110,231,183,0.32)";
      drawing.beginPath();
      drawing.moveTo(centerX, centerY);
      drawing.lineTo(
        centerX + Math.cos(scanAngle) * maxRadius,
        centerY + Math.sin(scanAngle) * maxRadius,
      );
      drawing.stroke();

      for (const [xRatio, yRatio, strength] of SIGNALS) {
        const x = width * xRatio;
        const y = height * yRatio;
        const signalAngle = Math.atan2(y - centerY, x - centerX);
        const distance = angleDistance(scanAngle, signalAngle);
        const activation = reducedMotion ? 0.2 : Math.max(0, 1 - distance / 0.3);

        drawing.fillStyle = `rgba(168,162,158,${0.18 + strength * 0.12})`;
        drawing.beginPath();
        drawing.arc(x, y, 1.25, 0, TAU);
        drawing.fill();

        if (activation > 0) {
          drawing.strokeStyle = `rgba(110,231,183,${activation * strength * 0.4})`;
          drawing.beginPath();
          drawing.arc(x, y, 4 + activation * 8, 0, TAU);
          drawing.stroke();
          drawing.fillStyle = `rgba(110,231,183,${activation * strength})`;
          drawing.beginPath();
          drawing.arc(x, y, 1.75, 0, TAU);
          drawing.fill();
        }
      }
    }

    function animate(time: number) {
      draw(time);
      frame = window.requestAnimationFrame(animate);
    }

    resize();
    if (reducedMotion) draw(0);
    else frame = window.requestAnimationFrame(animate);

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="home__radar"
    />
  );
}
