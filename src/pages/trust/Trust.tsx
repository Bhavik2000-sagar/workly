type Props = {};

const Trust = ({}: Props) => {
  return (
    <section id="trust" className="bg-slate-50 py-20 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] text-slate-600 uppercase font-medium mb-6">
            Built for Trust
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight text-slate-950 font-bold mb-6">
            Trust is the foundation of every{" "}
            <span className="bg-linear-to-r from-[#e89656] to-[#1a4d4d] bg-clip-text text-transparent">
              professional ecosystem
            </span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Worklly is designed to support secure and structured collaboration.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-lg transition-shadow text-center">
            <div className="size-14 rounded-xl bg-linear-to-br from-[#e89656]/20 to-[#1a4d4d]/20 flex items-center justify-center text-[#e89656] mb-4 mx-auto">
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
                className="lucide lucide-shield size-7"
              >
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
              </svg>
            </div>
            <p className="text-sm text-slate-950 font-medium leading-relaxed">
              Verified professional identities
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-lg transition-shadow text-center">
            <div className="size-14 rounded-xl bg-linear-to-br from-[#e89656]/20 to-[#1a4d4d]/20 flex items-center justify-center text-[#e89656] mb-4 mx-auto">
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
                className="lucide lucide-file-check size-7"
              >
                <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
                <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
                <path d="m9 15 2 2 4-4"></path>
              </svg>
            </div>
            <p className="text-sm text-slate-950 font-medium leading-relaxed">
              Secure digital agreements
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-lg transition-shadow text-center">
            <div className="size-14 rounded-xl bg-linear-to-br from-[#e89656]/20 to-[#1a4d4d]/20 flex items-center justify-center text-[#e89656] mb-4 mx-auto">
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
                className="lucide lucide-eye size-7"
              >
                <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            </div>
            <p className="text-sm text-slate-950 font-medium leading-relaxed">
              Transparent professional workflows
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-lg transition-shadow text-center">
            <div className="size-14 rounded-xl bg-linear-to-br from-[#e89656]/20 to-[#1a4d4d]/20 flex items-center justify-center text-[#e89656] mb-4 mx-auto">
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
                className="lucide lucide-database size-7"
              >
                <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
                <path d="M3 5V19A9 3 0 0 0 21 19V5"></path>
                <path d="M3 12A9 3 0 0 0 21 12"></path>
              </svg>
            </div>
            <p className="text-sm text-slate-950 font-medium leading-relaxed">
              Protected professional records
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-lg transition-shadow text-center">
            <div className="size-14 rounded-xl bg-linear-to-br from-[#e89656]/20 to-[#1a4d4d]/20 flex items-center justify-center text-[#e89656] mb-4 mx-auto">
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
                className="lucide lucide-building2 lucide-building-2 size-7"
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
            <p className="text-sm text-slate-950 font-medium leading-relaxed">
              Structured engagement systems
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Trust;
