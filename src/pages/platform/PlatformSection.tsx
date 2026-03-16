export default function PlatformSection() {
  return (
    <section id="platform" className="bg-slate-50 py-20 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] text-slate-600 uppercase font-medium mb-4">
            What Worklly Is
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight text-slate-950 font-bold mb-6">
            A Structured Professional{" "}
            <span className="bg-linear-to-r from-[#e89656] to-[#1a4d4d] bg-clip-text text-transparent">
              Ecosystem
            </span>
          </h2>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="px-6 py-2 rounded-full bg-white border border-slate-200">
              <p className="text-slate-400 line-through">Not social media</p>
            </div>
            <div className="px-6 py-2 rounded-full bg-white border border-slate-200">
              <p className="text-slate-400 line-through">Not a job board</p>
            </div>
            <div className="px-6 py-2 rounded-full bg-white border border-slate-200">
              <p className="text-slate-400 line-through">
                Not just a freelance marketplace
              </p>
            </div>
          </div>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Built exclusively for Media, Entertainment, and Sports
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-lg transition-shadow">
            <div className="size-12 rounded-xl bg-linear-to-b from-[#e89656]/20 to-[#1a4d4d]/20 flex items-center justify-center text-[#e89656] mb-4">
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
                className="lucide lucide-shield size-6"
              >
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
              </svg>
            </div>
            <h3 className="text-xl text-slate-950 font-bold mb-2">Verified</h3>
            <p className="text-sm text-slate-600">
              Identity authentication and credential verification
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-lg transition-shadow">
            <div className="size-12 rounded-xl bg-linear-to-br from-[#e89656]/20 to-[#1a4d4d]/20 flex items-center justify-center text-[#e89656] mb-4">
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
                className="lucide lucide-search size-6"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </svg>
            </div>
            <h3 className="text-xl text-slate-950 font-bold mb-2">
              Discoverable
            </h3>
            <p className="text-sm text-slate-600">
              Global visibility for opportunities and collaborations
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-lg transition-shadow">
            <div className="size-12 rounded-xl bg-linear-to-br from-[#e89656]/20 to-[#1a4d4d]/20 flex items-center justify-center text-[#e89656] mb-4">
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
                className="lucide lucide-file-check size-6"
              >
                <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
                <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
                <path d="m9 15 2 2 4-4"></path>
              </svg>
            </div>
            <h3 className="text-xl text-slate-950 font-bold mb-2">
              Contract-protected
            </h3>
            <p className="text-sm text-slate-600">
              Legal safeguards for every engagement
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mt-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-lg transition-shadow">
            <div className="size-12 rounded-xl bg-linear-to-br from-[#e89656]/20 to-[#1a4d4d]/20 flex items-center justify-center text-[#e89656] mb-4">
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
                className="lucide lucide-trending-up size-6"
              >
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
                <polyline points="16 7 22 7 22 13"></polyline>
              </svg>
            </div>
            <h3 className="text-xl text-slate-950 font-bold mb-2">
              Performance-tracked
            </h3>
            <p className="text-sm text-slate-600">
              Measurable metrics for career growth
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-lg transition-shadow">
            <div className="size-12 rounded-xl bg-linear-to-br from-[#e89656]/20 to-[#1a4d4d]/20 flex items-center justify-center text-[#e89656] mb-4">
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
                className="lucide lucide-building2 lucide-building-2 size-6"
              >
                <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path>
                <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path>
                <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path>
                <path d="M10 6h4"></path>
                <path d="M10 10h4"></path>
                <path d="M10 14h4"></path>
                <path d="M10 18h4"></path>
              </svg>
            </div>
            <h3 className="text-xl text-slate-950 font-bold mb-2">
              Institution-ready
            </h3>
            <p className="text-sm text-slate-600">
              Professional credibility for enterprise partnerships
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
