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

export default function ProblemSection() {
  return (
    <section id="hero" className="bg-white py-20 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <SectionImage
            src="/images/problem-image.png"
            alt="Diverse professionals across media, entertainment and sports"
          />
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight text-slate-950 font-bold">
              Powerful Industries.{" "}
              <span className="bg-linear-to-r from-[#e89656] to-[#1a4d4d] bg-clip-text text-transparent">
                Outdated Systems.
              </span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Across media, entertainment, and sports:
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-4">
                <div className="size-2 rounded-full bg-[#e89656] mt-2 shrink-0"></div>
                <p className="text-base text-slate-600">
                  There is no structured platform to showcase real skills,
                  performance, and experience.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="size-2 rounded-full bg-[#1a4d4d] mt-2 shrink-0"></div>
                <p className="text-base text-slate-600">
                  Payments are not always secure or guaranteed.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="size-2 rounded-full bg-[#e89656] mt-2 shrink-0"></div>
                <p className="text-base text-slate-600">
                  Professional contracts are often missing or informal.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="size-2 rounded-full bg-[#1a4d4d] mt-2 shrink-0"></div>
                <p className="text-base text-slate-600">
                  Growth is often limited to local networks, cities, or states.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="size-2 rounded-full bg-[#e89656] mt-2 shrink-0"></div>
                <p className="text-base text-slate-600">
                  Growth depends mostly on contacts, visibility, or
                  word-of-mouth.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="size-2 rounded-full bg-[#1a4d4d] mt-2 shrink-0"></div>
                <p className="text-base text-slate-600">
                  New talent struggles to find the right mentors, coaches,
                  academies, or institutions.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <div className="size-2 rounded-full bg-[#e89656] mt-2 shrink-0"></div>
                <p className="text-base text-slate-600">
                  Brands, production houses, sports organizations, and
                  government bodies struggle to find verified professionals.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
