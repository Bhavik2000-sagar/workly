type Props = {};

const HowItWorks = ({}: Props) => {
  return (
    <section id="how-it-works" className="bg-white py-20 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] text-slate-600 uppercase font-medium mb-4">
            How The Ecosystem Works
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight text-slate-950 font-bold">
            Not Just Gig Access.{" "}
            <span className="bg-linear-to-r from-[#e89656] to-[#1a4d4d] bg-clip-text text-transparent">
              Career Architecture.
            </span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-[#e89656]/30 transition-colors">
            <div>
              <h3 className="text-xl text-slate-950 font-bold mb-3">
                Professional Identity
              </h3>
              <p className="text-base text-slate-600 leading-relaxed">
                Create a verified professional profile. Your skills, work
                history, performance data, and achievements are structured and
                authenticated.
              </p>
            </div>
          </div>
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-[#e89656]/30 transition-colors">
            <div>
              <h3 className="text-xl text-slate-950 font-bold mb-3">
                Intelligent Opportunity Access
              </h3>
              <p className="text-base text-slate-600 leading-relaxed">
                AI-assisted matching connects professionals with relevant
                brands, studios, academies, institutions, and enterprises.
              </p>
            </div>
          </div>
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-[#e89656]/30 transition-colors">
            <div>
              <h3 className="text-xl text-slate-950 font-bold mb-3">
                Secure Engagement Infrastructure
              </h3>
              <p className="text-base text-slate-600 leading-relaxed">
                Structured proposals, digital contracts, protected payments, and
                transparent workflows ensure professional security.
              </p>
            </div>
          </div>
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:border-[#e89656]/30 transition-colors">
            <div>
              <h3 className="text-xl text-slate-950 font-bold mb-3">
                Career Intelligence
              </h3>
              <p className="text-base text-slate-600 leading-relaxed">
                Track growth. Measure performance. Build a long-term
                professional record that travels across borders.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
