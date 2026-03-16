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
    <img
      src={src}
      alt={alt}
      className="w-full h-auto max-h-[70vh] object-contain object-center"
    />
  </motion.div>
);

export default function AboutSection() {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-4 sm:px-6 lg:px-12 py-16 lg:py-24 bg-white"
    >
      <motion.div
        className="w-full flex flex-col justify-center"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-zinc-900 leading-tight mb-4">
          Made in India. Designed for the World.
        </h2>
        <p className="text-zinc-600 text-base sm:text-lg mb-4">
          We are building the future of work for performance-driven industries —
          where talent finds its true stage and institutions find verified
          professionals.
        </p>
        <p className="text-zinc-500 text-sm sm:text-base">
          Join early access and be part of a unified ecosystem for creators,
          athletes, and professionals worldwide.
        </p>
      </motion.div>
      <SectionImage
        src="/images/hero-image.png"
        alt="Workly team and community worldwide"
      />
    </section>
  );
}
