"use client";

import { useEffect, useState } from "react";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [pointer, setPointer] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reducedMotion) return;
    setEnabled(true);

    const move = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      setPointer(!!target.closest("a, button, [role='button'], input, textarea"));
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  if (!enabled) return null;

  return (
    <div
      className="cursor-dot transition-[width,height,background-color] duration-150 ease-out"
      style={{
        width: pointer ? 36 : 14,
        height: pointer ? 36 : 14,
        transform: `translate(${position.x - (pointer ? 18 : 7)}px, ${position.y - (pointer ? 18 : 7)}px)`,
        backgroundColor: "white",
      }}
      aria-hidden="true"
    />
  );
}
