export default function RegisterButton({ className = "" }) {
  const handleClick = () => {
    window.open("https://code-recet-3.devfolio.co/application", "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className={`noise-gradient-accent noise-overlay overflow-hidden relative rounded-[30px] cursor-pointer transition-all duration-300 ease-out group px-6 sm:px-8 w-[200px] h-[50px] sm:w-[250px] sm:h-[60px] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-[#F4F1EA]/35 to-transparent skew-x-[-20deg] z-10"
      />
      <div className="overflow-clip relative size-full z-20">
        <div className="absolute font-satoshi_v font-bold leading-[0] left-1/2 not-italic text-[#0B1215] text-[18px] sm:text-[24px] text-center text-nowrap top-1/2 translate-x-[-50%] translate-y-[-50%]">
          <p className="block leading-[normal] whitespace-pre">REGISTER NOW</p>
        </div>
      </div>
      <div className="absolute border-[#F4F1EA]/80 border-[2.5px] border-solid inset-0 pointer-events-none rounded-[30px] z-20" />
      <div className="absolute border-[#F4F1EA] border-[2.5px] border-solid inset-0 pointer-events-none rounded-[30px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out shadow-[0px_0px_28px_0px_rgba(255,107,61,0.55)] z-20" />
    </button>
  );
}
