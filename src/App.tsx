import "./App.css";
import LandingPage from "./pages";
import AboutPage from "./pages/about";
import ContactPage from "./pages/contact";
import { Routes, Route, useLocation } from "react-router-dom";
import Loader from "./pages/intro-animation";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import SupportPage from "./pages/support";
import TermsOfservice from "./pages/terms-conditions";

function App() {
  const [loaded, setLoaded] = useState(false);

  const location = useLocation();
  return (
    <>
      {!loaded && <Loader onFinish={() => setLoaded(true)} />}
      <div
        style={{
          opacity: loaded ? 1 : 0,
          overflow: loaded ? "hidden" : "hidden",
          height: loaded ? "auto" : "100vh",
          transition: "opacity 0.5s ease-in-out",
        }}
      >
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="/terms-and-conditions" element={<TermsOfservice />} />
            {/* <---------- Make a not found oage and uncomment the line below ----------> */}
            {/* <Route path="*" element={<NotFound />} /> */}
          </Routes>
        </AnimatePresence>
      </div>
    </>
  );
}
export default App;
