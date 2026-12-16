import { useState } from "react";

export default function FAQCard({ number, question, answer }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="faq-flip-card group [perspective:1000px] w-full">
      <div 
        className={`faq-flip-card-inner relative transition-all duration-500 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}
      >
        
        <div
          className="faq-flip-card-front [backface-visibility:hidden] relative rounded-[44px] px-10 py-12 min-h-[217px] overflow-hidden flex flex-col justify-between cursor-pointer border border-white/10"
          style={{
            background: `linear-gradient(135deg, rgba(255, 107, 61, 0.16) 0%, #162329 22%, #0E171B 55%, #121D22 85%, #1B2B32 100%)`
          }}
          onClick={() => setIsFlipped(true)}
        >
          <span className="font-thomeo text-[200px] text-custom-secondary absolute bottom-[-40px] left-6 leading-none select-none">
            {number}
          </span>
          <p className="font-tactic_sans text-lg md:text-xl text-custom-white text-right relative z-10 max-w-[360px] ml-auto select-none">
            {question}
          </p>
        </div>

        
        <div
          className="faq-flip-card-back [backface-visibility:hidden] [transform:rotateY(180deg)] absolute inset-0 flex items-center justify-center rounded-[44px] px-10 py-12 min-h-[217px] overflow-hidden cursor-pointer bg-[#0E171B] border border-custom-secondary/30"
          onClick={() => {
            const card = document.activeElement;
            if (card) card.offsetHeight;
            setIsFlipped(false);
          }}
        >
          <p className="font-tactic_sans text-base md:text-lg text-custom-white text-center w-full max-w-[360px] mx-auto select-none">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}