import { useState, useEffect } from "react";
import { Link } from "react-scroll";
import { Link as RouterLink } from "react-router-dom";


function LandingPage() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://apply.devfolio.co/v2/sdk.js';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const words = [
    "CODE RECET",
    "CODE RECET",
    "CODE RECET",
    "CODE RECET",
    "CODE RECET",
    "CODE RECET",
    "CODE RECET",
  ];

  return (
    <>
      <div id="landing" className="overflow-x-hidden">
        <div className="min-h-screen bg-transparent">
          <div className="flex justify-center w-full fixed top-0 sm:top-6 lg:top-8 z-50 px-4">
            <nav className="flex justify-between items-center w-full max-w-[1340px] h-[64px] bg-black/10 backdrop-blur-md border border-white/10 rounded-full px-6 lg:px-10">
              <div className="flex-1 flex justify-start items-center">
                <ul className="sm:flex hidden text-xs lg:text-sm font-tactic_sans space-x-6 lg:space-x-10 text-custom-white items-center tracking-wide">
                  <li>
                    <Link to="about" smooth={true} duration={500} className="cursor-pointer hover:text-custom-secondary transition-colors">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link to="perks" smooth={true} duration={500} className="cursor-pointer hover:text-custom-secondary transition-colors">
                      Perks
                    </Link>
                  </li>
                  <li>
                    <Link to="prizes" smooth={true} duration={500} className="cursor-pointer hover:text-custom-secondary transition-colors">
                      Prizes
                    </Link>
                  </li>
                  <li>
                    <Link to="sponsors" smooth={true} duration={500} className="cursor-pointer hover:text-custom-secondary transition-colors">
                      Sponsors
                    </Link>
                  </li>
                </ul>
              </div>

              <button
                className="cursor-pointer flex-shrink-0 flex items-center justify-center relative h-full bg-transparent border-0 p-0 focus:outline-none"
                style={{ outline: 'none' }}
                aria-label="Scroll to top"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                type="button"
              >
                <img
                  src="/assets/logo/CodeRecetXArmada.svg"
                  className="w-auto h-[24px] lg:h-[30px] relative z-10"
                  alt="CodeRecet X Armada"
                  draggable="false"
                />
              </button>

              <div className="flex-1 flex justify-end items-center gap-4">
                <div className="hidden sm:flex items-center gap-3">
                  <RouterLink
                    to="/registration-instructions"
                    aria-label="Registration instructions"
                    title="Registration Instructions"
                    className="rounded-full w-10 h-10 cursor-pointer border border-white/20 hover:bg-white/10 transition-colors inline-flex items-center justify-center"
                  >
                    <span className="font-tactic_sans text-custom-white text-base leading-none">i</span>
                  </RouterLink>
                  <a href="https://code-recet-3.devfolio.co/application" target="_blank" rel="noopener noreferrer" className="rounded-full px-6 py-2 cursor-pointer border border-white/20 hover:bg-white/10 transition-colors inline-block">
                    <span className="font-tactic_sans text-[#fffffa] text-xs lg:text-sm tracking-wide">
                      Register Now - It's Free
                    </span>
                  </a>
                </div>
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="inline-block sm:hidden text-custom-white z-50 focus:outline-none"
                >
                  <div className="w-8 h-8 bg-transparent flex items-center justify-center">
                    <img src={isOpen ? "/assets/navbar/close_white.svg" : "/assets/navbar/menu_white.svg"} className="w-6 h-6" alt="menu" />
                  </div>
                </button>
              </div>

              <div className={`sm:hidden fixed top-0 left-0 h-screen w-[60%] bg-custom-black z-40 shadow-lg transform transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
                <div className="relative">
                  <button
                    className="absolute top-2 right-2 p-2 z-50"
                    aria-label="Close menu"
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="sr-only">Close</span>
                    <img
                      src="/assets/navbar/close_white.svg"
                      className="w-6 h-6"
                      alt="✕"
                      onError={e => { e.currentTarget.style.display = 'none'; }}
                    />
                  </button>
                  <ul className="space-y-6 flex flex-col p-8 text-custom-white font-tactic_sans text-xl">
                    <li className="text-left">
                      <Link to="about" smooth={true} duration={500} className="cursor-pointer" onClick={() => setIsOpen(false)}>
                        About
                      </Link>
                    </li>
                    <li className="text-left">
                      <Link to="perks" smooth={true} duration={500} className="cursor-pointer" onClick={() => setIsOpen(false)}>
                        Perks
                      </Link>
                    </li>
                    <li className="text-left">
                      <Link to="prizes" smooth={true} duration={500} className="cursor-pointer" onClick={() => setIsOpen(false)}>
                        Prizes
                      </Link>
                    </li>
                    <li className="text-left">
                      <Link to="sponsors" smooth={true} duration={500} className="cursor-pointer" onClick={() => setIsOpen(false)}>
                        Sponsors
                      </Link>
                    </li>
                    <li className="text-left mt-8 pt-4">
                      <a href="https://code-recet-3.devfolio.co/application" target="_blank" rel="noopener noreferrer" className="rounded-full px-4 py-2 cursor-pointer inline-block" style={{ border: '1px solid rgba(230, 248, 90, 0.3)' }}>
                        <span className="font-tactic_sans text-custom-white text-base">
                          Register Now - It's Free
                        </span>
                      </a>
                    </li>
                    <li className="text-left mt-2">
                      <RouterLink
                        to="/registration-instructions"
                        className="rounded-full px-4 py-2 cursor-pointer inline-block"
                        style={{ border: '1px solid rgba(230, 248, 90, 0.3)' }}
                        onClick={() => setIsOpen(false)}
                      >
                        <span className="font-tactic_sans text-custom-white text-base">
                          Registration Instructions
                        </span>
                      </RouterLink>
                    </li>
                  </ul>
                </div>
              </div>
            </nav>
          </div>

          <div className="flex flex-col items-center justify-center min-h-[calc(100vh-120px)] relative mt-8 lg:mt-12 w-full">
            <h1 className="text-center w-full px-2 sm:px-0 mt-8 md:mt-16 lg:mt-24">
              <div className="font-thomeo text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-8xl" style={{ color: 'var(--color-white)', lineHeight: '1.1' }}>
                CET<span className="font-satoshi_v">'</span>S
              </div>
              <div className="font-thomeo text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-8xl" style={{ color: 'var(--color-white)', lineHeight: '1.1' }}>
                BIGGEST HACKATHON
              </div>
              <div className="font-hoops_brother text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-8xl mt-2 sm:mt-4 relative z-10" style={{ color: 'var(--color-secondary)' }}>
                IS BACK.
              </div>
            </h1>

            <div className="relative flex items-center justify-center w-full" style={{ minHeight: '180px' }}>
              <img
                src="/assets/landing/Grid.webp"
                alt="Grid"
                className="absolute left-1/2 -translate-x-1/2 bottom-[-10px] sm:bottom-[-30px] w-full max-w-[1200px]
Add overflow-x-hidden pointer-events-none select-none z-10"
                draggable="false"
                style={{ maxWidth: '1200px', opacity: 0.7 }}
              />
              <img
                className="z-20 relative -mt-10 sm:-mt-20 lg:-mt-32 w-full max-w-[300px] sm:w-[70vw] sm:max-w-[400px]"
                src="/assets/landing/Cube.gif"
                alt="Cube"
                style={{ minWidth: '120px', maxWidth: '400px' }}
              />
            </div>

            <div className="lg:h-20 absolute bottom-0 w-full z-10 bg-[#0B1215]/85 backdrop-blur-md inline-flex flex-nowrap border-2 border-l-0 border-r-0 border-custom-gray/50">
              <div className="overflow-hidden relative">
                <div className="flex animate-infinite-scroll space-x-16 sm:space-x-36 p-2 pt-3">
                  {words.concat(words).map((word, index) => (
                    <div
                      key={index}
                      className="text-xl sm:text-lg lg:text-6xl text-custom-gray font-thomeo whitespace-nowrap"
                    >
                      {word}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default LandingPage;