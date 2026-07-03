import { useState, useEffect } from "react";
import Frame1 from "../../imports/Frame1-1/index";

const DESIGN_W = 402;
const DESIGN_H = 874;

export default function OnboardingScreen() {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const update = () => {
      setScale(Math.min(window.innerWidth / DESIGN_W, window.innerHeight / DESIGN_H));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div className="w-full h-full flex items-center justify-center overflow-hidden bg-[#8EBBFA]">
      <div
        style={{
          width: DESIGN_W,
          height: DESIGN_H,
          transform: `scale(${scale})`,
          transformOrigin: "center center",
          flexShrink: 0,
        }}
      >
        <Frame1 />
      </div>
    </div>
  );
}
