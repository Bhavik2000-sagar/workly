import { useState } from "react";

type Props = {};

const Navbar = ({}: Props) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  return (
    <nav className="mx-auto max-w-7xl px-6 lg:px-8 h-20 flex items-center justify-between">
      <div className="flex items-center">
        <img
          src="figma:asset/77468757a95af00cb3535921f20ab3b20488d9ca.png"
          alt="Worklly"
          className="h-8"
        />
      </div>
      <div className="hidden lg:flex items-center gap-10">
        <a
          href="#industries"
          className="text-sm text-slate-600 hover:text-slate-950 transition-colors"
        >
          Industries
        </a>
        <a
          href="#platform"
          className="text-sm text-slate-600 hover:text-slate-950 transition-colors"
        >
          Platform
        </a>
        <a
          href="#founder"
          className="text-sm text-slate-600 hover:text-slate-950 transition-colors"
        >
          About
        </a>
      </div>
      <button
        type="button"
        className="lg:hidden p-2 text-slate-700"
        onClick={toggleMenu}
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
      >
        {menuOpen ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-x size-6"
          >
            <path d="M18 6 6 18"></path>
            <path d="m6 6 12 12"></path>
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-menu size-6"
          >
            <line x1="4" x2="20" y1="12" y2="12"></line>
            <line x1="4" x2="20" y1="6" y2="6"></line>
            <line x1="4" x2="20" y1="18" y2="18"></line>
          </svg>
        )}
      </button>
      <div
        className={`absolute top-20 left-0 right-0 bg-white border-b border-slate-200 lg:hidden ${menuOpen ? "" : "hidden"}`}
      >
        <div className="px-6 py-6 space-y-4">
          <a
            href="#industries"
            className="block text-slate-600 hover:text-slate-950 py-2"
            onClick={() => setMenuOpen(false)}
          >
            Industries
          </a>
          <a
            href="#platform"
            className="block text-slate-600 hover:text-slate-950 py-2"
            onClick={() => setMenuOpen(false)}
          >
            Platform
          </a>
          <a
            href="#founder"
            className="block text-slate-600 hover:text-slate-950 py-2"
            onClick={() => setMenuOpen(false)}
          >
            About
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
