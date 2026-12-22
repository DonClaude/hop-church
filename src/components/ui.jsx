import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ImageIcon } from "lucide-react";

// Shared building blocks, matching hopworship.com.

export const EASE = [0.16, 1, 0.3, 1];

// Slides content up as it scrolls into view (same motion as the worship site)
// The brief asks for motion only in the hero and one or two other spots, so this is now a no-op;
// use reveal() where a section should move.
export const rise = () => ({});
export const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.9, delay, ease: EASE },
});

// A real church photo from /public/images (two sizes: name.jpg and name-sm.jpg)
export function Photo({ name, alt, className = "", imgClass = "", pos = "50% 50%", eager = false }) {
  return (
    <div className={`${/\babsolute\b/.test(className) ? "" : "relative"} overflow-hidden bg-ink-soft ${className}`}>
      <img
        src={`/images/${name}.jpg`}
        srcSet={`/images/${name}-sm.jpg 1200w, /images/${name}.jpg 2400w`}
        sizes="(min-width: 1024px) 60vw, 100vw"
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        style={{ objectPosition: pos }}
        className={`absolute inset-0 w-full h-full object-cover ${imgClass}`}
      />
    </div>
  );
}

export const Container = ({ className = "", children }) => (
  <div className={`max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>
);

export function MaskLine({ children, delay = 0 }) {
  return (
    <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
      <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1, delay, ease: EASE }}>
        {children}
      </motion.span>
    </span>
  );
}

const btn = { red: "btn-red", ink: "btn-ink", ghostLight: "btn-ghost-light", ghost: "btn-ghost", link: "link-cta", linkLight: "link-cta-light" };

export function Button({ to, href, children, variant = "red", arrow = false, className = "", ...rest }) {
  const cls = `${btn[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
    </>
  );
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>;
  if (href) {
    const external = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {inner}
      </a>
    );
  }
  return <button className={cls} {...rest}>{inner}</button>;
}

// A clearly marked solid block where a photo still needs to be taken.
export function PhotoSlot({ label, className = "", dark = false }) {
  return (
    <div role="img" aria-label={`Photo needed: ${label}`} className={`relative overflow-hidden ${dark ? "bg-ink-soft text-white/80" : "bg-cream-deep text-stone-600"} ${className}`}>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 gap-2">
        <ImageIcon className="w-6 h-6 opacity-60" aria-hidden="true" />
        <p className="text-[12px] font-bold uppercase tracking-[0.16em]">Photo needed</p>
        <p className="text-[15px] max-w-[18rem] leading-snug">{label}</p>
      </div>
    </div>
  );
}

// Top of an inner page: warm cream, sentence-case headline, optional photo on the right.
export function PageHero({ title, intro, photo, photoAlt, photoPos, children }) {
  return (
    <section className="bg-cream">
      <Container className="pt-[130px] md:pt-[150px] pb-16 md:pb-20">
        <div className={`grid gap-y-10 lg:gap-x-16 items-end ${photo ? "lg:grid-cols-12" : ""}`}>
          <div className={photo ? "lg:col-span-6" : "max-w-[52rem]"}>
            <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
              className="h-sec text-[44px] sm:text-[60px] lg:text-[68px]">{title}</motion.h1>
            {intro && <p className="lede mt-6 max-w-[36rem]">{intro}</p>}
            {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
          </div>
          {photo && <Photo name={photo} alt={photoAlt} pos={photoPos} eager className="lg:col-span-6 aspect-[4/3]" />}
        </div>
      </Container>
    </section>
  );
}

// Section heading in the worship site's style
export function H2({ children, className = "", light = false }) {
  return <h2 className={`h-sec text-[36px] sm:text-[48px] ${light ? "text-white" : ""} ${className}`}>{children}</h2>;
}
