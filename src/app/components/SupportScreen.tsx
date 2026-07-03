import { useState, useMemo } from "react";
import { Search, Star, ChevronLeft } from "lucide-react";
import "flag-icons/css/flag-icons.min.css";
import bgUrl from "../../assets/join-wall-bg.png";

type Nation = { name: string; code: string; iso: string };

// All 48 nations qualified for the 2026 FIFA World Cup (source: FIFA / Wikipedia).
// iso = ISO 3166-1 code used by flag-icons (gb-eng / gb-sct for the home nations).
const NATIONS: Nation[] = [
  { name: "Argentina", code: "ARG", iso: "ar" },
  { name: "Brazil", code: "BRA", iso: "br" },
  { name: "France", code: "FRA", iso: "fr" },
  { name: "England", code: "ENG", iso: "gb-eng" },
  { name: "Spain", code: "ESP", iso: "es" },
  { name: "Germany", code: "GER", iso: "de" },
  { name: "Portugal", code: "POR", iso: "pt" },
  { name: "Netherlands", code: "NED", iso: "nl" },
  { name: "Belgium", code: "BEL", iso: "be" },
  { name: "Croatia", code: "CRO", iso: "hr" },
  { name: "Uruguay", code: "URU", iso: "uy" },
  { name: "Colombia", code: "COL", iso: "co" },
  { name: "Mexico", code: "MEX", iso: "mx" },
  { name: "United States", code: "USA", iso: "us" },
  { name: "Canada", code: "CAN", iso: "ca" },
  { name: "Japan", code: "JPN", iso: "jp" },
  { name: "South Korea", code: "KOR", iso: "kr" },
  { name: "Morocco", code: "MAR", iso: "ma" },
  { name: "Senegal", code: "SEN", iso: "sn" },
  { name: "Switzerland", code: "SUI", iso: "ch" },
  { name: "Austria", code: "AUT", iso: "at" },
  { name: "Norway", code: "NOR", iso: "no" },
  { name: "Sweden", code: "SWE", iso: "se" },
  { name: "Czechia", code: "CZE", iso: "cz" },
  { name: "Türkiye", code: "TUR", iso: "tr" },
  { name: "Ecuador", code: "ECU", iso: "ec" },
  { name: "Paraguay", code: "PAR", iso: "py" },
  { name: "Australia", code: "AUS", iso: "au" },
  { name: "Iran", code: "IRN", iso: "ir" },
  { name: "Saudi Arabia", code: "KSA", iso: "sa" },
  { name: "Qatar", code: "QAT", iso: "qa" },
  { name: "Egypt", code: "EGY", iso: "eg" },
  { name: "Algeria", code: "ALG", iso: "dz" },
  { name: "Ghana", code: "GHA", iso: "gh" },
  { name: "Ivory Coast", code: "CIV", iso: "ci" },
  { name: "Tunisia", code: "TUN", iso: "tn" },
  { name: "South Africa", code: "RSA", iso: "za" },
  { name: "Cape Verde", code: "CPV", iso: "cv" },
  { name: "DR Congo", code: "COD", iso: "cd" },
  { name: "Panama", code: "PAN", iso: "pa" },
  { name: "Curaçao", code: "CUW", iso: "cw" },
  { name: "Haiti", code: "HAI", iso: "ht" },
  { name: "Uzbekistan", code: "UZB", iso: "uz" },
  { name: "Jordan", code: "JOR", iso: "jo" },
  { name: "Iraq", code: "IRQ", iso: "iq" },
  { name: "Bosnia & Herzegovina", code: "BIH", iso: "ba" },
  { name: "Scotland", code: "SCO", iso: "gb-sct" },
  { name: "New Zealand", code: "NZL", iso: "nz" },
];

export default function SupportScreen({
  onBack,
  onContinue,
}: {
  onBack?: () => void;
  onContinue?: () => void;
}) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [main, setMain] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return NATIONS;
    return NATIONS.filter(
      (n) => n.name.toLowerCase().includes(q) || n.code.toLowerCase().includes(q),
    );
  }, [query]);

  const toggle = (code: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(code)) {
        next.delete(code);
        if (main === code) setMain(null);
      } else {
        next.add(code);
      }
      return next;
    });
  };

  const setAsMain = (code: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelected((prev) => new Set(prev).add(code));
    setMain(code);
  };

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
        {/* Back + progress */}
        <div className="flex items-center gap-4">
          <button type="button" onClick={onBack} className="-ml-1 text-white">
            <ChevronLeft size={24} />
          </button>
          <div className="flex flex-1 gap-2">
            <div className="h-1.5 flex-1 rounded-full bg-white" />
            <div className="h-1.5 flex-1 rounded-full bg-white" />
            <div className="h-1.5 flex-1 rounded-full bg-white/20" />
          </div>
        </div>

        {/* Heading - one line */}
        <h1
          className="mt-5 whitespace-nowrap uppercase"
          style={{
            fontFamily: "Anton, sans-serif",
            fontWeight: 400,
            fontSize: "clamp(22px, 9vw, 42px)",
            lineHeight: 1.02,
            letterSpacing: "0.005em",
          }}
        >
          Who do you support?
        </h1>
        <p className="mt-2 text-[14px] text-white">
          Pick your nations. Star your main one.
        </p>

        {/* Search */}
        <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/5 px-4 py-3">
          <Search size={16} className="shrink-0 text-white/50" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${NATIONS.length} nations`}
            className="w-full bg-transparent text-[14px] text-white outline-none placeholder:text-white/45"
          />
        </div>

        {/* Nations grid (scrollable) */}
        <div className="mt-4 min-h-0 flex-1 overflow-y-auto">
          <div className="grid grid-cols-3 gap-2.5 pb-1">
            {filtered.map((n) => {
              const isSel = selected.has(n.code);
              const isMain = main === n.code;
              return (
                <button
                  key={n.code}
                  type="button"
                  onClick={() => toggle(n.code)}
                  className={`relative flex flex-col items-center justify-center gap-1 rounded-2xl border px-2 py-4 transition-colors ${
                    isMain
                      ? "border-[#facc15] bg-[#facc15]/10"
                      : isSel
                        ? "border-white/60 bg-white/10"
                        : "border-white/10 bg-white/5"
                  }`}
                >
                  {isSel && (
                    <span
                      role="button"
                      onClick={(e) => setAsMain(n.code, e)}
                      className="absolute right-2 top-2 p-0.5"
                    >
                      <Star
                        size={15}
                        className={isMain ? "fill-[#facc15] text-[#facc15]" : "text-white/70"}
                      />
                    </span>
                  )}
                  <span
                    className={`fi fi-${n.iso} fis`}
                    style={{
                      fontSize: 30,
                      borderRadius: 6,
                      boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.18)",
                    }}
                  />
                  <span className="mt-1 text-center text-[13px] font-semibold leading-tight text-white">
                    {n.name}
                  </span>
                  <span className="text-[10px] font-medium tracking-wider text-white/50">
                    {n.code}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Helper */}
        <p className="mt-3 text-center text-[12px] text-white/60">
          {selected.size} selected · tap ★ to set your main
        </p>

        {/* Continue */}
        <button
          type="button"
          onClick={onContinue}
          className="mt-3 rounded-full bg-white py-4 text-[15px] font-semibold text-black transition-transform active:scale-[0.98]"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
