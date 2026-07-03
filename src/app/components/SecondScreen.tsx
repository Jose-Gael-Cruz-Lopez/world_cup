import bgUrl from "../../assets/second-screen-bg.png";
import TileGrid from "./TileGrid";

export default function SecondScreen() {
  return (
    <div className="w-full h-full relative overflow-hidden">
      {/* Full-bleed geometric background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${bgUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
      {/* White rounded card tiles overlaid on top */}
      <TileGrid />
    </div>
  );
}
