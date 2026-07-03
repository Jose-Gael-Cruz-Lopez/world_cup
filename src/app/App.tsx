import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import SplashScreenAnimated from "./components/SplashScreenAnimated";
import OnboardingScreen from "./components/OnboardingScreen";

const SPLASH_DURATION_MS = 5200;

export default function App() {
  const [screen, setScreen] = useState<"splash" | "onboarding">("splash");

  useEffect(() => {
    const t = setTimeout(() => setScreen("onboarding"), SPLASH_DURATION_MS);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="w-screen h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        {screen === "splash" ? (
          <motion.div
            key="splash"
            className="w-full h-full"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <SplashScreenAnimated />
          </motion.div>
        ) : (
          <motion.div
            key="onboarding"
            className="w-full h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <OnboardingScreen />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
