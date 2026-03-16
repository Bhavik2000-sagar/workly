import { motion } from "motion/react";

type SectionImageProps = {
  src: string;
  alt: string;
};

const SectionImage = ({ src, alt }: SectionImageProps) => (
  <motion.div
    className="relative flex items-center justify-center"
    initial={{ opacity: 0, x: 40 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.6, ease: "easeOut" }}
  >
    <img src={src} alt={alt} className="w-full h-full object-cover" />
  </motion.div>
);

export default function HeroSection() {
  return (
    <section id="hero" className="bg-white py-20 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl leading-tight tracking-tight text-slate-950 font-bold">
              Where Talent Finds Its{" "}
              <span className="bg-linear-to-r from-[#e89656] to-[#1a4d4d] bg-clip-text text-transparent">
                True Stage
              </span>
            </h1>
            <p className="text-2xl text-slate-950 leading-relaxed max-w-xl font-semibold">
              Worklly is a unified global SaaS platform designed to bring
              structure, trust, and opportunity to performance-driven
              industries.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
              Where professionals build verified identities, connect with
              institutions, and grow their careers across borders.
            </p>
            <p className="text-base text-slate-600 font-medium">
              Made in India. Designed for the World.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive hover:bg-primary/90 h-10 has-[>svg]:px-4 text-base px-8 py-6 bg-linear-to-r from-[#e89656] to-[#d67f3e] hover:from-[#f5a870] hover:to-[#e89656] text-white rounded-lg group shadow-lg">
                Join Early Access
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-arrow-right ml-2 size-5 group-hover:translate-x-1 transition-transform"
                  data-fg-b5yn19="39.2868:189.593:/src/app/WorkllyLandingV2.tsx:43:17:2345:85:e:ArrowRight::::::s5N"
                  data-fgid-b5yn19=":r1q9:"
                >
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </button>
            </div>
          </motion.div>
          <SectionImage
            src="/images/hero-image.png"
            alt="Diverse professionals across media, entertainment and sports"
          />
        </div>
      </div>
    </section>
  );
}
