import { motion } from "motion/react";

type Props = {};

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

const WhyNow = ({}: Props) => {
  return (
    <section id="why-now" className="bg-white py-20 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-sm tracking-[0.3em] text-[#e89656] uppercase font-medium">
              Why Now
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight text-slate-950 font-bold">
              Industries Mature When{" "}
              <span className="bg-linear-to-r from-[#e89656] to-[#1a4d4d] bg-clip-text text-transparent">
                Structure Replaces Chaos
              </span>
            </h2>
            <div className="space-y-4 pt-4">
              <p className="text-xl text-slate-700 leading-relaxed">
                Media, Entertainment, and Sports are globalizing faster than
                their systems can handle.
              </p>
              <p className="text-xl text-slate-700 leading-relaxed">
                Performance-driven professionals deserve infrastructure built
                specifically for them.
              </p>
              <div className="pt-4">
                <p className="text-3xl sm:text-4xl text-slate-950 leading-tight font-bold">
                  Worklly exists because this structural shift is{" "}
                  <span className="relative inline-block">
                    <span className="text-[#e89656]">overdue</span>
                    <svg
                      className="absolute -bottom-2 left-0 w-full"
                      height="8"
                      viewBox="0 0 200 8"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M0,4 Q50,0 100,4 T200,4"
                        stroke="#e89656"
                        stroke-width="3"
                        fill="none"
                      ></path>
                    </svg>
                  </span>
                  .
                </p>
              </div>
            </div>
          </div>
          <SectionImage
            src="/images/why-now-image.png"
            alt="Diverse professionals across media, entertainment and sports"
          />
        </div>
      </div>
    </section>
  );
};

export default WhyNow;
