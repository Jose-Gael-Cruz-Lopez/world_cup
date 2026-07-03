import { useEffect, useRef, useState } from "react";
import { X, ZapOff, Hash, Sparkles, ChevronRight, Images, SwitchCamera } from "lucide-react";

function GridOverlay() {
  const line = "rgba(255,255,255,0.28)";
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute inset-y-0" style={{ left: "33.333%", width: 1, background: line }} />
      <div className="absolute inset-y-0" style={{ left: "66.666%", width: 1, background: line }} />
      <div className="absolute inset-x-0" style={{ top: "33.333%", height: 1, background: line }} />
      <div className="absolute inset-x-0" style={{ top: "66.666%", height: 1, background: line }} />
    </div>
  );
}

export default function CameraScreen({ onClose }: { onClose?: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [facing, setFacing] = useState<"user" | "environment">("user");
  const [gridOn, setGridOn] = useState(true);
  const [mode, setMode] = useState<"VIDEO" | "PHOTO" | "BOOMERANG">("PHOTO");
  const [hasCamera, setHasCamera] = useState(false);

  useEffect(() => {
    let stream: MediaStream | undefined;
    let cancelled = false;
    navigator.mediaDevices
      ?.getUserMedia({ video: { facingMode: facing }, audio: false })
      .then((s) => {
        if (cancelled) {
          s.getTracks().forEach((t) => t.stop());
          return;
        }
        stream = s;
        setHasCamera(true);
        if (videoRef.current) videoRef.current.srcObject = s;
      })
      .catch(() => setHasCamera(false));
    return () => {
      cancelled = true;
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, [facing]);

  return (
    <div
      className="w-full h-full relative overflow-hidden bg-[#0b0f14] text-white"
      style={{ fontFamily: "'Noto Sans Display', sans-serif" }}
    >
      {/* Viewfinder: live camera */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="absolute inset-0 h-full w-full object-cover"
        style={{ display: hasCamera ? "block" : "none", transform: facing === "user" ? "scaleX(-1)" : "none" }}
      />
      {/* Fallback viewfinder when no camera / permission */}
      {!hasCamera && (
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, #202b38 0%, #131a23 52%, #0a1220 100%)" }}
        />
      )}

      {/* Rule-of-thirds grid */}
      {gridOn && <GridOverlay />}

      {/* Top scrim for legibility */}
      <div
        className="absolute inset-x-0 top-0 h-40 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.5), transparent)" }}
      />

      {/* Top bar */}
      <div className="absolute inset-x-0 top-4 flex items-center justify-between px-4">
        <button
          type="button"
          onClick={onClose}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40"
        >
          <X size={18} />
        </button>
        <div className="inline-flex items-center gap-2 rounded-full bg-black/40 px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-[#3ddc84]" />
          <span className="text-[12px] font-semibold tracking-[0.14em]">WORLD WALL</span>
        </div>
        <button type="button" className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40">
          <ZapOff size={18} />
        </button>
      </div>

      {/* Grid toggle */}
      <button
        type="button"
        onClick={() => setGridOn((v) => !v)}
        className={`absolute left-1/2 top-16 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full px-3 py-1 text-[12px] ${
          gridOn ? "bg-white/20 text-white" : "bg-black/40 text-white/70"
        }`}
      >
        <Hash size={13} /> Grid
      </button>

      {/* Bottom controls */}
      <div className="absolute inset-x-0 bottom-0">
        {/* Green "field" gradient */}
        <div
          className="absolute inset-x-0 bottom-0 h-64 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, rgba(19,64,37,0.6) 38%, rgba(11,45,25,0.95) 100%)",
          }}
        />
        <div className="relative px-6 pb-8 pt-3">
          {/* Filters pill */}
          <div className="mb-4 flex justify-center">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-3.5 py-1.5 text-[12px]">
              <Sparkles size={13} className="text-[#3ddc84]" /> Filters &amp; stickers next
              <ChevronRight size={13} className="opacity-70" />
            </div>
          </div>

          {/* Mode tabs */}
          <div className="mb-5 flex justify-center gap-7 text-[13px] font-semibold tracking-wide">
            {(["VIDEO", "PHOTO", "BOOMERANG"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={mode === m ? "text-[#3ddc84]" : "text-white/55"}
              >
                {m}
              </button>
            ))}
          </div>

          {/* Capture row */}
          <div className="flex items-center justify-between px-6">
            <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-white/25 bg-white/10 text-white/70">
              <Images size={18} />
            </div>
            <button
              type="button"
              aria-label="Capture"
              className="h-[70px] w-[70px] rounded-full bg-white ring-4 ring-white/30 transition-transform active:scale-95"
            />
            <button
              type="button"
              aria-label="Flip camera"
              onClick={() => setFacing((f) => (f === "user" ? "environment" : "user"))}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10"
            >
              <SwitchCamera size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
