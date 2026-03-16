type Props = {};

const Founder = ({}: Props) => {
  return (
    <section id="founder" className="bg-white py-32 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <p className="text-sm tracking-[0.3em] text-[#e89656] uppercase font-medium">
              Founder Message
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight text-slate-950 font-bold">
              Built by Someone Who{" "}
              <span className="bg-linear-to-r from-[#e89656] to-[#1a4d4d] bg-clip-text text-transparent">
                Lived the Journey
              </span>
            </h2>
            <div className="relative">
              <div className="absolute -left-4 top-0 text-6xl text-[#e89656]/20 font-serif leading-none">
                \"
              </div>
              <blockquote className="pl-8 space-y-6">
                <p className="text-xl text-slate-700 leading-relaxed">
                  After years of working across media and performance-driven
                  industries, one truth became clear.
                </p>
                <p className="text-2xl text-slate-950 font-semibold leading-relaxed">
                  Talent thrives when the right systems exist to support it.
                </p>
                <p className="text-xl text-slate-700 leading-relaxed">
                  Worklly was created to bring structure, verification, and
                  trust to professional careers — empowering creators,
                  performers, and athletes to grow globally.
                </p>
              </blockquote>
            </div>
            <div className="pl-8 pt-4 border-l-2 border-[#e89656]">
              <p className="text-lg text-slate-950 font-bold">— Jay Nayak</p>
              <p className="text-base text-slate-600">Founder &amp; CEO</p>
            </div>
          </div>
          <div className="relative flex items-center justify-center lg:justify-end">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="absolute size-80 rounded-full bg-linear-to-br from-[#e89656]/20 to-transparent blur-3xl"></div>
              <div className="absolute size-64 rounded-full bg-[#1a4d4d]/10 blur-2xl translate-x-12 translate-y-12"></div>
            </div>
            <div className="relative z-10 group">
              <div className="absolute -inset-4 bg-linear-to-br from-[#e89656] via-[#1a4d4d] to-[#e89656] rounded-3xl opacity-75 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute -inset-3 bg-white rounded-3xl"></div>
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src="/images/founder-image.png"
                  alt="Jay Nayak - Founder &amp; CEO"
                  className="w-full h-auto max-w-md object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Founder;
