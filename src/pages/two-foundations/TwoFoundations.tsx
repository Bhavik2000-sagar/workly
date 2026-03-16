type Props = {};

const TwoFoundations = ({}: Props) => {
  return (
    <section
      id="two-foundations"
      className="bg-linear-to-br from-[#1a4d4d] to-[#0d3333] py-20 px-6 lg:px-8 relative overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      ></div>
      <div className="mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] text-white/70 uppercase font-medium mb-4">
            Built on Two Core Foundations
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight text-white font-bold mb-6">
            Two Core Systems.{" "}
            <span className="bg-linear-to-r from-[#e89656] to-[#f5a870] bg-clip-text text-transparent">
              One Professional Ecosystem.
            </span>
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <div className="flex items-start gap-4">
              <div className="size-12 rounded-xl bg-linear-to-br from-[#e89656] to-[#f5a870] flex items-center justify-center text-white shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-target size-6"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <circle cx="12" cy="12" r="6"></circle>
                  <circle cx="12" cy="12" r="2"></circle>
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-xl text-white font-bold mb-2">
                  Opportunity Infrastructure
                </h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  A unified global discovery and recruitment layer for
                  professionals, institutions, and enterprises.
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
            <div className="flex items-start gap-4">
              <div className="size-12 rounded-xl bg-linear-to-br from-[#e89656] to-[#f5a870] flex items-center justify-center text-white shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-brain size-6"
                >
                  <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"></path>
                  <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"></path>
                  <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"></path>
                  <path d="M17.599 6.5a3 3 0 0 0 .399-1.375"></path>
                  <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"></path>
                  <path d="M3.477 10.896a4 4 0 0 1 .585-.396"></path>
                  <path d="M19.938 10.5a4 4 0 0 1 .585.396"></path>
                  <path d="M6 18a4 4 0 0 1-1.967-.516"></path>
                  <path d="M19.967 17.484A4 4 0 0 1 18 18"></path>
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-xl text-white font-bold mb-2">
                  Career Intelligence Engine
                </h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  Data-driven insights, demand forecasting, and measurable
                  professional development tools designed for long-term growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TwoFoundations;
