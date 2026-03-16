type Props = {};

const GlobalPlatform = ({}: Props) => {
  return (
    <section className="bg-white py-0 px-0 relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative min-h- lg:min-h-80">
          <img
            src="https://images.unsplash.com/photo-1676818038449-ea22f09981b8?crop=entropy&amp;cs=tinysrgb&amp;fit=max&amp;fm=jpg&amp;ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYSUyMEdhdGV3YXklMjBtb251bWVudCUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzI0NjkyNTV8MA&amp;ixlib=rb-4.1.0&amp;q=80&amp;w=1080"
            alt="India architecture"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-r from-transparent to-[#1a4d4d]/30"></div>
          <div className="absolute bottom-0 left-0 right-0 h-2 flex">
            <div className="flex-1 bg-orange-500"></div>
            <div className="flex-1 bg-white"></div>
            <div className="flex-1 bg-green-600"></div>
          </div>
        </div>
        <div className="bg-linear-to-br from-[#1a4d4d] to-[#0d3333] px-6 lg:px-10 py-8 lg:py-10 flex items-center">
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm tracking-[0.3em] text-[#e89656] uppercase font-medium">
                Global Platform
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight text-white font-bold">
                Creative and performance-driven professionals{" "}
                <span className="text-[#e89656]">
                  no longer work within borders
                </span>
              </h2>
            </div>
            <p className="text-lg text-white/80 leading-relaxed">
              Worklly is built in India to serve global talent, institutions,
              studios, academies, and brands.
            </p>
            <div className="pt-2">
              <div className="inline-block relative">
                <h3 className="text-2xl sm:text-3xl lg:text-4xl text-white font-bold mb-2">
                  Made in India.
                </h3>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl text-[#e89656] font-bold">
                  Designed for the World.
                </h3>
                <div className="absolute -bottom-2 left-0 h-1 w-32 bg-linear-to-r from-[#e89656] to-transparent"></div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-3">
              <div>
                <div className="text-3xl font-bold text-[#e89656] mb-1">3</div>
                <div className="text-sm text-white/70 leading-tight">
                  Industries
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#e89656] mb-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    className="lucide lucide-globe size-8"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
                    <path d="M2 12h20"></path>
                  </svg>
                </div>
                <div className="text-sm text-white/70 leading-tight">
                  Global Talent Network
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#e89656] mb-1">∞</div>
                <div className="text-sm text-white/70 leading-tight">
                  Borderless Opportunities
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalPlatform;
