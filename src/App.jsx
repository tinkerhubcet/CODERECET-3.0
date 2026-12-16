import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import IntroPage from "./pages/intro"
import LandingPage from "./pages/landing"
import Countdown from "./pages/countdown"
import AboutUs from "./pages/aboutus"
import Perks from "./pages/perks"
import Tagline from "./pages/tagline"
import Prizes from "./pages/prizes"
import Footer from "./pages/Footer"
import OurSponsors from "./pages/OurSponsors"
import MerchSection from "./pages/merch"
import FAQSection from "./pages/faq"
import ProblemStatement from "./components/ProblemStatement"
import AllStatementsPage from "./pages/AllStatementsPage"
import RegistrationInstructions from "./pages/registrationInstructions"
import ParallaxBackdrop from "./components/ParallaxBackdrop"
import ParallaxSection from "./components/ParallaxSection"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"


function App() {
  const [showIntro, setShowIntro] = useState(false)

  const handleScrollDown = () => {
    setShowIntro(false)
  }

  useEffect(() => {
    if (showIntro) {
      document.body.style.overflow = 'hidden'
      window.scrollTo(0, 0)
    } else {
      document.body.style.overflow = 'unset'
      window.scrollTo(0, 0)
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [showIntro])

  return (
    <Router>
      <div className="relative flex flex-col bg-transparent">
        <ParallaxBackdrop />
        <AnimatePresence>
          {showIntro && (
            <motion.div
              exit={{ opacity: 0, y: -100 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              <IntroPage onScrollDown={handleScrollDown} />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: showIntro ? 0 : 1 }}
          transition={{ duration: 0.8, delay: showIntro ? 0 : 0.3 }}
        >
          <Routes>
            <Route path="/" element={
              <>
                <LandingPage />
                <ParallaxSection speed={32}><AboutUs /></ParallaxSection>
                <ParallaxSection speed={44}><Countdown /></ParallaxSection>
                <ParallaxSection speed={28}><Tagline /></ParallaxSection>
                <ParallaxSection speed={40}><Perks /></ParallaxSection>
                <ParallaxSection speed={30}><ProblemStatement /></ParallaxSection>
                <ParallaxSection speed={44}><Prizes /></ParallaxSection>
                <ParallaxSection speed={26}><OurSponsors /></ParallaxSection>
                <ParallaxSection speed={38}><MerchSection /></ParallaxSection>
                <ParallaxSection speed={30}><FAQSection /></ParallaxSection>
                <ParallaxSection speed={20}><Footer /></ParallaxSection>
              </>
            } />
            <Route path="/all-statements" element={<AllStatementsPage />} />
            <Route path="/registration-instructions" element={<RegistrationInstructions />} />
          </Routes>
        </motion.div>
      </div>
    </Router>
  )
}

export default App
