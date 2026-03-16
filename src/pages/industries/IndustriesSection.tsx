export default function IndustriesSection() {
  return (
    <section id="industries" className="bg-slate-50 py-20 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] text-slate-600 uppercase font-medium mb-4">
            Three Industries. One System.
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight text-slate-950 font-bold mb-6">
            The Industries That{" "}
            <span className="bg-linear-to-r from-[#e89656] to-[#1a4d4d] bg-clip-text text-transparent">
              Move the World
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-3">
            Media, entertainment, and sports continue to shape culture,
            creativity, and global audiences.
          </p>
          <p className="text-lg text-slate-700 max-w-3xl mx-auto mb-3">
            Millions of professionals power these industries every day —
            creators, performers, athletes, mentors, and institutions.
          </p>
          <p className="text-lg text-slate-700 font-medium max-w-3xl mx-auto">
            Worklly brings these worlds together into one structured
            professional ecosystem designed for collaboration, growth, and
            global opportunity. MEDIA Filmmakers, editors, designers, production
            teams ENTERTAINMENT Artists, performers, musicians, influencers
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-8 border border-slate-200 hover:border-slate-300 hover:shadow-xl transition-all duration-300">
            <div
              className="size-14 rounded-xl flex items-center justify-center text-white mb-5"
              style={{ backgroundColor: "rgb(26, 77, 77)" }}
            >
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
                className="lucide lucide-film size-7"
                data-fg-b5yn43="39.2868:189.593:/src/app/WorkllyLandingV2.tsx:117:17:5162:54:e:industry.icon"
                data-fgid-b5yn43=":r1qq:"
              >
                <rect width="18" height="18" x="3" y="3" rx="2"></rect>
                <path d="M7 3v18"></path>
                <path d="M3 7.5h4"></path>
                <path d="M3 12h18"></path>
                <path d="M3 16.5h4"></path>
                <path d="M17 3v18"></path>
                <path d="M17 7.5h4"></path>
                <path d="M17 16.5h4"></path>
              </svg>
            </div>
            <h3 className="text-2xl text-slate-950 font-bold mb-3">MEDIA</h3>
            <p className="text-base text-slate-600 leading-relaxed">
              Filmmakers, editors, designers, production teams
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 border border-slate-200 hover:border-slate-300 hover:shadow-xl transition-all duration-300">
            <div
              className="size-14 rounded-xl flex items-center justify-center text-white mb-5"
              style={{ backgroundColor: "rgb(232, 150, 86)" }}
            >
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
                className="lucide lucide-music size-7"
                data-fg-b5yn43="39.2868:189.593:/src/app/WorkllyLandingV2.tsx:117:17:5162:54:e:industry.icon"
                data-fgid-b5yn43=":r1qv:"
              >
                <path d="M9 18V5l12-2v13"></path>
                <circle cx="6" cy="18" r="3"></circle>
                <circle cx="18" cy="16" r="3"></circle>
              </svg>
            </div>
            <h3 className="text-2xl text-slate-950 font-bold mb-3">
              ENTERTAINMENT
            </h3>
            <p className="text-base text-slate-600 leading-relaxed">
              Artists, performers, musicians, influencers
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 border border-slate-200 hover:border-slate-300 hover:shadow-xl transition-all duration-300">
            <div
              className="size-14 rounded-xl flex items-center justify-center text-white mb-5"
              style={{ backgroundColor: "rgb(26, 77, 77)" }}
            >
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
                className="lucide lucide-trophy size-7"
                data-fg-b5yn43="39.2868:189.593:/src/app/WorkllyLandingV2.tsx:117:17:5162:54:e:industry.icon"
                data-fgid-b5yn43=":r1r4:"
              >
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
                <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
                <path d="M4 22h16"></path>
                <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
                <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
                <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
              </svg>
            </div>
            <h3 className="text-2xl text-slate-950 font-bold mb-3">SPORTS</h3>
            <p className="text-base text-slate-600 leading-relaxed">
              Athletes, coaches, academies, trainers, event professionals
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
