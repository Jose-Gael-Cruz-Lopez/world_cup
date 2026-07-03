import bgUrl from "../../assets/join-wall-bg.png";

function AppleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.51 4.09l-.02-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.28v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.28C.47 8.24 0 10.06 0 12s.47 3.76 1.28 5.38l3.99-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.28 6.62l3.99 3.09C6.22 6.86 8.87 4.75 12 4.75z" />
    </svg>
  );
}

export default function JoinWall({ onContinue }: { onContinue?: () => void }) {
  return (
    <div className="w-full h-full relative overflow-hidden bg-black">
      {/* Neon background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${bgUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* Legibility scrim: darker at top and bottom, neon shows through the middle */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.15) 26%, rgba(0,0,0,0.15) 58%, rgba(0,0,0,0.8) 100%)",
        }}
      />

      {/* Content */}
      <div
        className="relative z-10 h-full w-full max-w-[440px] mx-auto flex flex-col px-6 pt-14 pb-8 text-white"
        style={{ fontFamily: "'Noto Sans Display', sans-serif" }}
      >
        {/* Progress indicator */}
        <div className="flex gap-2">
          <div className="h-1.5 flex-1 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.5)]" />
          <div className="h-1.5 flex-1 rounded-full bg-white/20" />
          <div className="h-1.5 flex-1 rounded-full bg-white/20" />
        </div>

        {/* Badge */}
        <div className="mt-6 inline-flex items-center self-start rounded-full border border-white/40 bg-black/30 px-4 py-1.5">
          <span className="text-[12px] font-medium tracking-[0.18em] text-white">
            WORLD WALL
          </span>
        </div>

        {/* Heading - one line */}
        <h1
          className="mt-5 whitespace-nowrap uppercase"
          style={{
            fontFamily: "Anton, sans-serif",
            fontWeight: 400,
            fontSize: "clamp(26px, 12vw, 52px)",
            lineHeight: 1.02,
            letterSpacing: "0.005em",
          }}
        >
          Join the Wall
        </h1>

        {/* Subtitle */}
        <p className="mt-3 text-[15px] text-white">
          Sign up in one tap. No forms, no fuss.
        </p>

        {/* Spacer pushes the buttons to the bottom */}
        <div className="flex-1" />

        {/* Auth buttons (visual only) */}
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={onContinue}
            className="flex items-center justify-center gap-2.5 rounded-full bg-white py-4 text-[15px] font-semibold text-black transition-transform active:scale-[0.98]"
          >
            <AppleIcon />
            Continue with Apple
          </button>
          <button
            type="button"
            onClick={onContinue}
            className="flex items-center justify-center gap-2.5 rounded-full bg-white py-4 text-[15px] font-semibold text-black transition-transform active:scale-[0.98]"
          >
            <GoogleIcon />
            Continue with Google
          </button>
        </div>

        {/* Footer */}
        <p className="mt-4 text-center text-[12px] text-white/40">
          By continuing you agree to our{" "}
          <span className="text-white/70">Terms</span> &{" "}
          <span className="text-white/70">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
}
