import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { church } from "../../data/church";

export const ANNOUNCEMENTS = [
  "Christmas Sunday · Dec 20 · 9:00 & 11:15 AM · All are welcome",
  "Christmas Eve candlelight service · Dec 24 · 7:00 PM",
  "New here? Let us know you're coming and we'll save you a seat",
];

// Thin scrolling strip above the header, same idea as hopworship.com
export function AnnouncementStrip() {
  const row = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS];
  return (
    <div className="relative z-30 h-9 bg-oxblood text-white overflow-hidden flex items-center">
      <div className="flex whitespace-nowrap animate-[ticker_45s_linear_infinite] motion-reduce:animate-none">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0" aria-hidden={k === 1}>
            {row.map((t, i) => (
              <span key={i} className="px-8 text-[13px] font-semibold tracking-[0.02em] flex items-center gap-8">
                {t}<span className="opacity-50">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const WORDS = ["all nations", "your family", "Waterbury", "you"];

// "A house of prayer for … all nations / your family / Waterbury / you"
export function RotatingLine({ className = "", wordClass = "" }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2600);
    return () => clearInterval(t);
  }, [reduce]);
  return (
    <p className={`leading-[1.3] ${className}`}>
      <span>A house of prayer for </span>
      <span className="relative inline-block overflow-hidden align-top h-[1.3em] min-w-[6.4em]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={WORDS[i]}
            initial={{ y: "100%", opacity: 0 }} animate={{ y: "0%", opacity: 1 }} exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={`accent block text-[#E0405E] whitespace-nowrap text-[1.12em] leading-[1.16] ${wordClass}`}>
            {WORDS[i]}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="sr-only">: all nations, your family, Waterbury, you.</span>
    </p>
  );
}

export function HeroButtons() {
  return (
    <div className="flex flex-wrap gap-3">
      <Link to="/plan-your-visit" className="btn-red">Plan your visit</Link>
      <Link to="/watch" className="btn-ghost-light">Watch live</Link>
    </div>
  );
}

export function InfoStrip({ className = "" }) {
  return (
    <div className={`flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-3 gap-y-1 text-[14px] sm:text-[15px] text-white/85 ${className}`}>
      <span className="font-semibold text-white">Sundays 9:00 &amp; 11:15 AM</span>
      <span className="hidden sm:inline text-white/40">·</span>
      <span>1245 Thomaston Ave, Waterbury</span>
      <span className="hidden sm:inline text-white/40">·</span>
      <a href={church.mapsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">Get directions</a>
    </div>
  );
}
