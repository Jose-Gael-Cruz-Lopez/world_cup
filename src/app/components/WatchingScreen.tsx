import { useState } from "react";
import { ChevronLeft } from "lucide-react";
import bgUrl from "../../assets/join-wall-bg.png";
import stadiumUrl from "../../assets/stadium.png";
import couchUrl from "../../assets/couch.png";

// Renders a transparent-background PNG in the current text color via CSS masking.
function MaskIcon({ src, size = 30 }: { src: string; size?: number }) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: "inline-block",
        width: size,
        height: size,
        backgroundColor: "currentColor",
        WebkitMaskImage: `url(${src})`,
        maskImage: `url(${src})`,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
      }}
    />
  );
}

type Option = {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
};

const OPTIONS: Option[] = [
  { id: "match", title: "At a Match", subtitle: "In the stands, living it live", icon: stadiumUrl },
  { id: "home", title: "Watching from Home", subtitle: "Couch, screen, full volume", icon: couchUrl },
];

export default function WatchingScreen({
  onBack,
  onContinue,
}: {
  onBack?: () => void;
  onContinue?: () => void;
}) {
  const [choice, setChoice] = useState<string | null>(null);

  return (
    <div className="w-full h-full relative overflow-hidden bg-black">
      {/* Same neon background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${bgUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* Scrim for legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.62) 42%, rgba(0,0,0,0.78) 100%)",
        }}
      />

      {/* Content */}
      <div
        className="relative z-10 h-full w-full max-w-[440px] mx-auto flex flex-col px-5 pt-12 pb-6 text-white"
        style={{ fontFamily: "'Noto Sans Display', sans-serif" }}
      >
        {/* Back + progress (all white, final step) */}
        <div className="flex items-center gap-4">
          <button type="button" onClick={onBack} className="-ml-1 text-white">
            <ChevronLeft size={24} />
          </button>
          <div className="flex flex-1 gap-2">
            <div className="h-1.5 flex-1 rounded-full bg-white" />
            <div className="h-1.5 flex-1 rounded-full bg-white" />
            <div className="h-1.5 flex-1 rounded-full bg-white" />
          </div>
        </div>

        {/* Heading */}
        <h1
          className="mt-5 uppercase"
          style={{
            fontFamily: "Anton, sans-serif",
            fontWeight: 400,
            fontSize: "clamp(30px, 11vw, 46px)",
            lineHeight: 1.02,
            letterSpacing: "0.005em",
          }}
        >
          Where are you watching from?
        </h1>
        <p className="mt-2 text-[14px] text-white">
          Tell us how you're following the tournament.
        </p>

        {/* Options centered in the remaining space */}
        <div className="flex-1" />
        <div className="flex flex-col gap-3.5">
          {OPTIONS.map((o) => {
            const active = choice === o.id;
            return (
              <button
                key={o.id}
                type="button"
                onClick={() => setChoice(o.id)}
                className={`flex items-center gap-4 rounded-2xl border px-4 py-4 text-left transition-colors ${
                  active ? "border-white bg-white/15" : "border-white/15 bg-white/5"
                }`}
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                  <MaskIcon src={o.icon} size={30} />
                </span>
                <span className="flex flex-col">
                  <span
                    className="uppercase text-white"
                    style={{
                      fontFamily: "Anton, sans-serif",
                      fontWeight: 400,
                      fontSize: "19px",
                      letterSpacing: "0.01em",
                      lineHeight: 1.1,
                    }}
                  >
                    {o.title}
                  </span>
                  <span className="mt-0.5 text-[13px] text-white/80">{o.subtitle}</span>
                </span>
              </button>
            );
          })}
        </div>
        <div className="flex-1" />

        {/* Continue (white) */}
        <button
          type="button"
          onClick={onContinue}
          className="rounded-full bg-white py-4 text-[15px] font-semibold text-black transition-transform active:scale-[0.98]"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
