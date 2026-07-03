import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  useNavigate,
  useNavigationType,
} from "react-router-dom";

import SplashScreen from "./components/SplashScreen/splashscreen";
import Navbar from "./components/NavBar/navbar";
import Intro from "./components/Intro/intro";
import Skills from "./components/Skills/skills";
import Works from "./components/Works/works";
import Clients from "./components/Clients/clients";
import Contact from "./components/Contact/contact";
import Footer from "./components/Footer/footer";
import CVPages from "./components/Skills/CVpages/cvpages";
import InstagramPages from "./components/Skills/InstagramPages/instagrampages";
import PersonalLife from "./components/Skills/PersonalLife/personallife";
import RennesAppPage from "./components/Works/RennesAppPage/rennesAppPage";
import AIAgentSimulatorPage from "./components/Works/AIAgentSimulatorPage/aiAgentSimulatorPage";
import NimGamePage from "./components/Works/NimGamePage/nimGamePage";
import NoiseReductionPage from "./components/Works/NoiseReductionPage/noiseReductionPage";
import ComputerVisionToolkitPage from "./components/Works/ComputerVisionToolkitPage/computerVisionToolkitPage";
import AILevelGeneratorPage from "./components/Works/AILevelGeneratorPage/aiLevelGeneratorPage";

const SECTION_OFFSETS = {
  intro: -100,
  skills: -100,
  clients: -50,
  works: -50,
  contact: -50,
};

const ScrollManager = () => {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (pathname !== "/") return;

    const section = new URLSearchParams(search).get("scrollTo");

    if (section) {
      const timer = setTimeout(() => {
        const element = document.getElementById(section);
        if (element) {
          const offset = SECTION_OFFSETS[section] ?? -80;
          const top =
            element.getBoundingClientRect().top + window.scrollY + offset;
          window.scrollTo({ top, behavior: "smooth" });
        }
        navigate("/", { replace: true });
      }, 150);

      return () => clearTimeout(timer);
    }

    if (navigationType === "PUSH") {
      window.scrollTo(0, 0);
    }
  }, [pathname, search, navigationType, navigate]);

  return null;
};

function App() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashFinish = () => {
    setShowSplash(false);
  };

  return (
    <Router>
      {showSplash ? (
        <SplashScreen onFinish={handleSplashFinish} />
      ) : (
        <>
          <ScrollManager />
          <Navbar />
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Intro />
                  <Skills />
                  <Works />
                  <Clients />
                  <Contact />
                  <Footer />
                </>
              }
            />
            <Route path="/cvpages" element={<CVPages />} />
            <Route path="/instagram" element={<InstagramPages />} />
            <Route path="/personal" element={<PersonalLife />} />
            <Route path="/rennes-app" element={<RennesAppPage />} />
            <Route path="/ai-agent-simulator" element={<AIAgentSimulatorPage />} />
            <Route path="/nim-game" element={<NimGamePage />} />
            <Route path="/noise-reduction" element={<NoiseReductionPage />} />
            <Route path="/computer-vision-toolkit" element={<ComputerVisionToolkitPage />} />
            <Route path="/ai-level-generator" element={<AILevelGeneratorPage />} />
          </Routes>
        </>
      )}
    </Router>
  );
}

export default App;
