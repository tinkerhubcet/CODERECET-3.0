/**
 * ReactBits-style StarBorder button with animated border streaks and a noise-gradient surface.
 */
export default function StarBorderButton({
  children,
  onClick,
  className = "",
  innerClassName = "",
  type = "button",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`relative inline-block overflow-hidden rounded-full p-[1.5px] group cursor-pointer transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] ${className}`}
    >
      <div
        className="pointer-events-none absolute w-[300%] h-[50%] opacity-80 bottom-[-11px] right-[-250%] rounded-full animate-star-movement-bottom z-0"
        style={{
          background:
            "radial-gradient(circle, var(--color-secondary) 0%, var(--color-yellow) 25%, transparent 60%)",
        }}
      />
      <div
        className="pointer-events-none absolute w-[300%] h-[50%] opacity-80 top-[-10px] left-[-250%] rounded-full animate-star-movement-top z-0"
        style={{
          background:
            "radial-gradient(circle, var(--color-yellow) 0%, var(--color-secondary) 25%, transparent 60%)",
        }}
      />
      <div
        className={`relative z-10 overflow-hidden rounded-full noise-gradient-surface noise-overlay border border-white/10 px-8 py-3 text-custom-white font-bold font-tactic_sans text-lg transition-colors duration-300 group-hover:border-custom-secondary/60 ${innerClassName}`}
      >
        <span className="relative z-10 flex items-center justify-center gap-2">
          {children}
        </span>
      </div>
    </button>
  );
}
