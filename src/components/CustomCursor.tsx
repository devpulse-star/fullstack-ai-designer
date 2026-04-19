import { useEffect, useState, useRef, useCallback } from "react";

interface Petal {
  x: number;
  y: number;
  id: number;
  sz: number;
  vx: number;
  vy: number;
  rot: number;
}

const CustomCursor = () => {
  const [petals, setPetals] = useState<Petal[]>([]);
  const lastSpawn = useRef(0);
  const idRef = useRef(0);

  const move = useCallback((e: MouseEvent) => {
    const now = Date.now();
    if (now - lastSpawn.current > 100) {
      lastSpawn.current = now;
      setPetals((prev) => [
        ...prev.slice(-8),
        {
          x: e.clientX + (Math.random() - 0.5) * 20,
          y: e.clientY,
          id: idRef.current++,
          sz: 4 + Math.random() * 6,
          vx: (Math.random() - 0.5) * 1,
          vy: -0.5 - Math.random() * 1,
          rot: Math.random() * 360,
        },
      ]);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [move]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPetals((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy + 0.02,
            vx: p.vx + (Math.random() - 0.5) * 0.1,
            rot: p.rot + 2,
            sz: p.sz * 0.99,
          }))
          .filter((p) => p.sz > 1 && p.y < window.innerHeight + 50)
      );
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Cherry blossom trail — full 5-petal flowers fall behind the cursor */}
      {petals.map((p) => {
        const scale = p.sz / 8;
        const opacity = Math.min(1, p.sz / 5);
        return (
          <svg
            key={p.id}
            width="20"
            height="20"
            viewBox="0 0 24 24"
            className="absolute"
            style={{
              left: p.x - 10,
              top: p.y - 10,
              transform: `rotate(${p.rot}deg) scale(${scale})`,
              opacity,
            }}
          >
            <g transform="translate(12 12)">
              {[0, 72, 144, 216, 288].map((a) => (
                <ellipse
                  key={a}
                  cx="0"
                  cy="-5.5"
                  rx="3.2"
                  ry="4.8"
                  transform={`rotate(${a})`}
                  fill="hsla(345, 70%, 86%, 0.85)"
                  stroke="hsla(345, 55%, 70%, 0.7)"
                  strokeWidth="0.5"
                />
              ))}
              <circle r="1.3" fill="hsla(48, 95%, 70%, 0.9)" />
            </g>
          </svg>
        );
      })}
    </div>
  );
};

export default CustomCursor;
