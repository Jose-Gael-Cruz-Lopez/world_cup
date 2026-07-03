import { useState } from "react";
import { ChevronLeft, User, Camera, Loader2 } from "lucide-react";
import "flag-icons/css/flag-icons.min.css";
import bgUrl from "../../assets/join-wall-bg.png";
import cardBlankUrl from "../../assets/card-blank.png";

function FanStat({ v, l, k }: { v: string; l: string; k: number }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", lineHeight: 1.05 }}>
      <span style={{ fontSize: 22 * k, fontWeight: 600 }}>{v}</span>
      <span style={{ fontSize: 11 * k, fontWeight: 400, letterSpacing: "0.03em" }}>{l}</span>
    </div>
  );
}

// The blank gold FUT card foundation is shown as the card background, with the
// fan's own info rendered on top. Everything scales with the card width W.
function FanCard({ width = 290 }: { width?: number }) {
  const W = width;
  const H = Math.round(W / 0.627);
  const k = W / 226; // scale factor relative to the original design size

  const [name, setName] = useState("New Fan");
  const [rating, setRating] = useState("1");
  const [photo, setPhoto] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  const onPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setProcessing(true);
    try {
      // Cut the person out of their background so they sit on the gold card.
      const { removeBackground } = await import("@imgly/background-removal");
      const cutout = await removeBackground(file);
      setPhoto(URL.createObjectURL(cutout));
    } catch {
      // Fallback: use the raw image if background removal fails
      const reader = new FileReader();
      reader.onload = () => setPhoto(reader.result as string);
      reader.readAsDataURL(file);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div style={{ position: "relative", width: W, height: H }}>
      {/* Gold glow */}
      <div
        style={{
          position: "absolute",
          inset: -18 * k,
          background: "radial-gradient(closest-side, rgba(230,207,110,0.4), transparent)",
          filter: "blur(10px)",
        }}
      />
      {/* Blank gold card foundation */}
      <img
        src={cardBlankUrl}
        alt=""
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "contain",
          filter: `drop-shadow(0 ${12 * k}px ${26 * k}px rgba(0,0,0,0.5))`,
        }}
      />

      {/* Fan info overlay */}
      <div style={{ position: "absolute", inset: 0, color: "#493D0E", fontFamily: "'Oswald', sans-serif" }}>
        {/* Rating / position / flag column */}
        <div
          style={{
            position: "absolute",
            left: 24 * k,
            top: 48 * k,
            width: 52 * k,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2 * k,
            zIndex: 1,
          }}
        >
          <input
            value={rating}
            onChange={(e) => setRating(e.target.value.replace(/[^0-9]/g, "").slice(0, 2))}
            inputMode="numeric"
            placeholder="1"
            aria-label="Rating"
            title="Tap to edit"
            style={{
              width: 52 * k,
              textAlign: "center",
              background: "transparent",
              border: "none",
              outline: "none",
              padding: 0,
              cursor: "text",
              color: "#493D0E",
              fontFamily: "'Oswald', sans-serif",
              fontSize: 38 * k,
              fontWeight: 600,
              lineHeight: 1,
            }}
          />
          <span style={{ fontSize: 17 * k, fontWeight: 400, lineHeight: 1.1 }}>FAN</span>
          <div style={{ width: 26 * k, height: 2, background: "#C0AF64", margin: `${5 * k}px 0` }} />
          <span className="fi fi-ca" style={{ fontSize: 15 * k, borderRadius: 2 }} />
        </div>

        {/* Photo — tap to upload or take a picture. Sized/placed like a player photo,
            filling the upper area and fading into the card at the divider. */}
        <label
          title="Tap to add a photo"
          style={{
            position: "absolute",
            top: 6 * k,
            left: 64 * k,
            right: 6 * k,
            height: 182 * k,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            overflow: "hidden",
            cursor: "pointer",
            zIndex: 0,
          }}
        >
          <input type="file" accept="image/*" onChange={onPhoto} style={{ display: "none" }} />
          {processing ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8 * k,
              }}
            >
              <Loader2 size={34 * k} className="animate-spin" style={{ color: "rgba(73, 61, 14, 0.5)" }} />
              <span style={{ fontFamily: "'Oswald', sans-serif", fontSize: 12 * k, color: "rgba(73, 61, 14, 0.65)" }}>
                Cutting out…
              </span>
            </div>
          ) : photo ? (
            <img
              src={photo}
              alt="Your photo"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center top",
              }}
            />
          ) : (
            <User
              size={150 * k}
              strokeWidth={1.3}
              style={{ color: "rgba(73, 61, 14, 0.32)", marginBottom: 6 * k }}
            />
          )}
          {/* Camera affordance */}
          <div
            style={{
              position: "absolute",
              top: 6 * k,
              right: 6 * k,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 24 * k,
              height: 24 * k,
              borderRadius: "50%",
              background: "rgba(73, 61, 14, 0.72)",
            }}
          >
            <Camera size={13 * k} style={{ color: "#F4E58D" }} />
          </div>
        </label>

        {/* Name */}
        <div
          style={{
            position: "absolute",
            top: 196 * k,
            left: 28 * k,
            right: 28 * k,
            borderBottom: "2px solid #C0AF64",
            paddingBottom: 6 * k,
          }}
        >
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={16}
            placeholder="Your name"
            aria-label="Name"
            title="Tap to edit"
            style={{
              width: "100%",
              textAlign: "center",
              background: "transparent",
              border: "none",
              outline: "none",
              padding: 0,
              cursor: "text",
              color: "#493D0E",
              fontFamily: "'Oswald', sans-serif",
              fontSize: 25 * k,
              fontWeight: 600,
              textTransform: "uppercase",
            }}
          />
        </div>

        {/* Fan stats */}
        <div
          style={{
            position: "absolute",
            top: 244 * k,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            gap: 22 * k,
          }}
        >
          <FanStat v="0" l="PHOTOS" k={k} />
          <FanStat v="0" l="CHEERS" k={k} />
          <FanStat v="1" l="BADGE" k={k} />
        </div>
      </div>
    </div>
  );
}

export default function BadgeScreen({
  onBack,
  onEnter,
}: {
  onBack?: () => void;
  onEnter?: () => void;
}) {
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
            "linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.82) 100%)",
        }}
      />
      <div
        className="relative z-10 h-full w-full max-w-[440px] mx-auto flex flex-col px-6 pt-6 pb-6 text-white"
        style={{ fontFamily: "'Noto Sans Display', sans-serif" }}
      >
        {/* Back */}
        <button type="button" onClick={onBack} className="-ml-1 self-start text-white">
          <ChevronLeft size={24} />
        </button>

        {/* Header */}
        <div className="mt-1 text-center">
          <div className="text-[12px] font-semibold uppercase tracking-[0.22em] text-white">
            Badge unlocked
          </div>
          <h1
            className="mt-1 uppercase"
            style={{ fontFamily: "Anton, sans-serif", fontWeight: 400, fontSize: "clamp(30px, 10vw, 44px)", lineHeight: 1 }}
          >
            You're in!
          </h1>
          <p className="mt-2 text-[13px] text-white/60">
            Tap your number and name on the card to edit them.
          </p>
        </div>

        {/* Fan badge card — centered in the remaining space */}
        <div className="flex-1" />
        <div className="flex justify-center">
          <FanCard width={290} />
        </div>
        <div className="flex-1" />

        {/* Enter the wall */}
        <button
          type="button"
          onClick={onEnter}
          className="rounded-full bg-white py-4 text-[16px] font-bold text-black transition-transform active:scale-[0.98]"
        >
          Enter the wall
        </button>
      </div>
    </div>
  );
}
