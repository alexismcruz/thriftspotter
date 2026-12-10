"use client";

import { useEffect, useId, useState } from "react";

// Holiday decor: shows Dec 1 – Jan 6 (visitor's local date), then disappears on its own.
function useHolidaySeason() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const d = new Date();
    setOn(d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6));
  }, []);
  return on;
}

const COLORS = ["#dc2626", "#f59e0b", "#0d9488", "#16a34a", "#7c3aed", "#2563eb", "#db2777"];

function Ornament({ color, size, star = false }: { color: string; size: number; star?: boolean }) {
  const id = useId().replace(/:/g, "");
  if (star) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
        <path
          d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z"
          fill="#fbbf24"
          stroke="#d97706"
          strokeWidth="0.8"
        />
      </svg>
    );
  }
  return (
    <svg width={size} height={size * 1.25} viewBox="0 0 40 50" aria-hidden>
      <defs>
        <radialGradient id={`g${id}`} cx="35%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="35%" stopColor={color} />
          <stop offset="100%" stopColor={color} stopOpacity="0.85" />
        </radialGradient>
      </defs>
      <rect x="15" y="4" width="10" height="7" rx="1.5" fill="#d4a017" />
      <circle cx="20" cy="30" r="18" fill={`url(#g${id})`} />
      <path d="M5 27 Q20 33 35 27" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2" fill="none" />
      <ellipse cx="13" cy="22" rx="4" ry="6" fill="#ffffff" opacity="0.35" />
    </svg>
  );
}

/** Hanging strand: a string with an ornament at the end, swaying gently. */
function Strand({ drop, color, size, delay, star }: { drop: number; color: string; size: number; delay: number; star?: boolean }) {
  return (
    <div className="xmas-sway flex flex-col items-center" style={{ animationDelay: `${delay}s` }}>
      <div className="w-px bg-gradient-to-b from-stone-300 to-stone-400" style={{ height: drop }} />
      <Ornament color={color} size={size} star={star} />
    </div>
  );
}

/** Goes inside the sticky header: twinkling bulb garland + ornaments hanging below it. */
export function HeaderGarland() {
  const on = useHolidaySeason();
  if (!on) return null;

  const bulbs = Array.from({ length: 36 });
  const hanging = [
    { left: "3%", drop: 14, color: COLORS[0], size: 18 },
    { left: "11%", drop: 26, color: COLORS[1], size: 14, hideSm: true },
    { left: "19%", drop: 10, color: COLORS[2], size: 16 },
    { left: "30%", drop: 22, color: COLORS[3], size: 13, hideSm: true },
    { left: "42%", drop: 12, color: COLORS[4], size: 17, star: true },
    { left: "55%", drop: 24, color: COLORS[6], size: 14, hideSm: true },
    { left: "67%", drop: 12, color: COLORS[5], size: 16 },
    { left: "78%", drop: 26, color: COLORS[0], size: 13, hideSm: true },
    { left: "88%", drop: 14, color: COLORS[1], size: 17 },
    { left: "96%", drop: 22, color: COLORS[2], size: 14 },
  ];

  return (
    <div aria-hidden className="pointer-events-none absolute left-0 right-0 top-full h-0 z-40">
      {/* Bulb garland along the header's bottom edge */}
      <div className="absolute left-0 right-0 -top-1.5 flex justify-between px-1">
        {bulbs.map((_, i) => (
          <span
            key={i}
            className="xmas-twinkle block w-2 h-3 rounded-full shadow"
            style={{
              backgroundColor: COLORS[i % COLORS.length],
              animationDelay: `${(i % 7) * 0.35}s`,
              boxShadow: `0 0 6px ${COLORS[i % COLORS.length]}`,
            }}
          />
        ))}
      </div>
      {/* Ornaments dangling below the header */}
      {hanging.map((o, i) => (
        <div
          key={i}
          className={`absolute top-1 -translate-x-1/2 ${o.hideSm ? "hidden sm:block" : ""}`}
          style={{ left: o.left }}
        >
          <Strand drop={o.drop} color={o.color} size={o.size} delay={i * 0.4} star={o.star} />
        </div>
      ))}
    </div>
  );
}

/** Fixed ornament strands in the left and right page margins (wide screens only). */
export function SideOrnaments() {
  const on = useHolidaySeason();
  if (!on) return null;

  const left = [
    { x: 18, drop: 60, color: COLORS[0], size: 30 },
    { x: 52, drop: 150, color: COLORS[1], size: 24 },
    { x: 30, drop: 250, color: COLORS[4], size: 26, star: true },
    { x: 62, drop: 340, color: COLORS[3], size: 22 },
    { x: 20, drop: 430, color: COLORS[6], size: 28 },
  ];
  const right = [
    { x: 22, drop: 100, color: COLORS[2], size: 28 },
    { x: 56, drop: 40, color: COLORS[6], size: 22 },
    { x: 34, drop: 210, color: COLORS[5], size: 30 },
    { x: 60, drop: 300, color: COLORS[1], size: 24, star: true },
    { x: 24, drop: 390, color: COLORS[0], size: 26 },
  ];

  const column = (items: typeof left, side: "left" | "right") => (
    <div
      aria-hidden
      className={`pointer-events-none fixed top-14 bottom-0 w-24 z-30 hidden min-[1360px]:block ${side === "left" ? "left-0" : "right-0"}`}
    >
      {/* garland swag across the top of the margin */}
      <svg className="absolute top-0 left-0 w-full" height="28" viewBox="0 0 96 28" preserveAspectRatio="none">
        <path d="M0 2 Q24 26 48 6 Q72 26 96 2" stroke="#16a34a" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M0 2 Q24 26 48 6 Q72 26 96 2" stroke="#4ade80" strokeWidth="1.5" strokeDasharray="2 5" fill="none" />
      </svg>
      {items.map((o, i) => (
        <div
          key={i}
          className="absolute top-2"
          style={side === "left" ? { left: o.x - o.size / 2 } : { right: o.x - o.size / 2 }}
        >
          <Strand drop={o.drop} color={o.color} size={o.size} delay={i * 0.6 + (side === "right" ? 0.3 : 0)} star={o.star} />
        </div>
      ))}
    </div>
  );

  return (
    <>
      {column(left, "left")}
      {column(right, "right")}
    </>
  );
}
