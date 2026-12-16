import { useRef, useState } from "react";

/**
 * ReactBits-style SpotlightCard with a noise-gradient surface and cursor-following radial glow.
 */
export default function SpotlightCard({
  children,
  className = "",
  innerClassName = "",
  spotlightColor = "rgba(94, 155, 255, 0.18)",
  borderRadius = "16.63px",
}) {
  const divRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative p-[1.04px] transition-transform duration-300 ${className}`}
      style={{
        borderRadius,
        background:
          "linear-gradient(155.8deg, rgba(244, 241, 234, 0.2) 0%, rgba(94, 155, 255, 0.48) 16%, rgba(244, 241, 234, 0.12) 50%, rgba(180, 204, 232, 0.42) 84%, rgba(94, 155, 255, 0.36) 100%)",
      }}
    >
      <div
        className={`relative h-full w-full overflow-hidden noise-gradient-surface noise-overlay ${innerClassName}`}
        style={{
          borderRadius: `calc(${borderRadius} - 1.04px)`,
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-500 ease-out"
          style={{
            opacity,
            background: `radial-gradient(420px circle at ${position.x}px ${position.y}px, ${spotlightColor}, rgba(180, 204, 232, 0.06) 45%, transparent 72%)`,
            zIndex: 2,
          }}
        />
        <div className="relative z-10 h-full w-full">{children}</div>
      </div>
    </div>
  );
}
