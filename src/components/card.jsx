import { useRef, useState } from "react";

export default function FAQCard({ number, question, answer }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [spot, setSpot] = useState({ x: 0, y: 0, opacity: 0 });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setSpot({ x: e.clientX - rect.left, y: e.clientY - rect.top, opacity: 1 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, opacity: 0 }))}
      className="faq-flip-card group [perspective:1000px] w-full"
    >
      <div
        className={`faq-flip-card-inner relative transition-all duration-500 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}
      >
        <div
          className="faq-flip-card-front [backface-visibility:hidden] relative rounded-[44px] px-10 py-12 min-h-[217px] overflow-hidden flex flex-col justify-between cursor-pointer noise-gradient-surface noise-overlay border border-[#F4F1EA]/15"
          onClick={() => setIsFlipped(true)}
        >
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              opacity: spot.opacity,
              background: `radial-gradient(360px circle at ${spot.x}px ${spot.y}px, rgba(94, 155, 255, 0.2), rgba(180, 204, 232, 0.08) 45%, transparent 72%)`,
              zIndex: 2,
            }}
          />
          <span className="font-thomeo text-[200px] text-custom-secondary absolute bottom-[-40px] left-6 leading-none select-none z-10 opacity-90">
            {number}
          </span>
          <p className="font-tactic_sans text-lg md:text-xl text-custom-white text-right relative z-20 max-w-[360px] ml-auto select-none">
            {question}
          </p>
        </div>

        <div
          className="faq-flip-card-back [backface-visibility:hidden] [transform:rotateY(180deg)] absolute inset-0 flex items-center justify-center rounded-[44px] px-10 py-12 min-h-[217px] overflow-hidden cursor-pointer noise-gradient-surface noise-overlay border border-custom-secondary/45"
          onClick={() => {
            const card = document.activeElement;
            if (card) card.offsetHeight;
            setIsFlipped(false);
          }}
        >
          <p className="relative z-10 font-tactic_sans text-base md:text-lg text-custom-white text-center w-full max-w-[360px] mx-auto select-none">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}