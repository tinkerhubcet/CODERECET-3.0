export default function FigmaRegisterButton({ className = "" }) {
  const handleClick = () => {
    window.open("https://code-recet-3.devfolio.co/application", "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className={`group noise-gradient-accent noise-overlay overflow-hidden relative rounded-[10.8759px] w-full h-[60px] cursor-pointer transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-6px_rgba(255,107,61,0.55)] active:translate-y-0 active:scale-[0.985] border border-[#F4F1EA]/25 flex items-center justify-center ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-[#F4F1EA]/35 to-transparent skew-x-[-20deg] z-10"
      />
      <div className="relative z-20 flex items-center justify-center gap-2">
        <span className="font-seasons_r text-[20px] text-[#0B1215] font-semibold leading-none">
          Register Now
        </span>
        <svg
          className="w-[16px] h-[12px] transition-transform duration-300 group-hover:translate-x-1"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 28 23"
        >
          <path
            d="M2 11.8971H26.7427M26.7427 11.8971L17.4642 2M26.7427 11.8971L17.4642 21.7942"
            stroke="#0B1215"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.2"
          />
        </svg>
      </div>
    </button>
  );
}
