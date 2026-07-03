import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import SplashScreenAnimated from "./components/SplashScreenAnimated";
import SecondScreen from "./components/SecondScreen";
import JoinWall from "./components/JoinWall";
import SupportScreen from "./components/SupportScreen";
import WatchingScreen from "./components/WatchingScreen";
import BadgeScreen from "./components/BadgeScreen";
import CameraScreen from "./components/CameraScreen";

const SPLASH_DURATION_MS = 5200;

export default function App() {
  const [screen, setScreen] = useState<
    "splash" | "second" | "third" | "support" | "watching" | "badge" | "camera"
  >("splash");

  useEffect(() => {
    const t = setTimeout(
      () => setScreen((s) => (s === "splash" ? "second" : s)),
      SPLASH_DURATION_MS,
    );
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="w-screen h-screen overflow-hidden relative bg-black">
      <AnimatePresence>
        {screen === "splash" && (
          <motion.div
            key="splash"
            className="absolute inset-0"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <SplashScreenAnimated />
          </motion.div>
        )}
        {screen === "second" && (
          <motion.div
            key="second"
            className="absolute inset-0 cursor-pointer"
            onClick={() => setScreen("third")}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <SecondScreen />
          </motion.div>
        )}
        {screen === "third" && (
          <motion.div
            key="third"
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <JoinWall onContinue={() => setScreen("support")} />
          </motion.div>
        )}
        {screen === "support" && (
          <motion.div
            key="support"
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <SupportScreen
              onBack={() => setScreen("third")}
              onContinue={() => setScreen("watching")}
            />
          </motion.div>
        )}
        {screen === "watching" && (
          <motion.div
            key="watching"
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <WatchingScreen
              onBack={() => setScreen("support")}
              onContinue={() => setScreen("badge")}
            />
          </motion.div>
        )}
        {screen === "badge" && (
          <motion.div
            key="badge"
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <BadgeScreen
              onBack={() => setScreen("watching")}
              onEnter={() => setScreen("camera")}
            />
          </motion.div>
        )}
        {screen === "camera" && (
          <motion.div
            key="camera"
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <CameraScreen onClose={() => setScreen("badge")} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
