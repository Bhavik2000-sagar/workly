type Props = {};

const Footer = ({}: Props) => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-20 px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <img
              src="figma:asset/261fa47bb9a24aa230dae658abbcdf042f8eb21e.png"
              alt="Worklly"
              className="h-10 mb-6"
            />
            <p className="text-sm leading-relaxed mb-6">
              The professional growth system for Media, Entertainment, and
              Sports.
            </p>
            <div className="space-y-2">
              <p className="text-sm text-white font-medium">Contact Us</p>
              <a
                href="mailto:jay@maximusmediatech.com"
                className="text-sm text-[#e89656] hover:text-[#f5a870] transition-colors block"
              >
                jay@maximusmediatech.com
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-sm text-white mb-4 font-medium">Platform</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#industries"
                  className="text-sm hover:text-white transition-colors"
                >
                  Industries
                </a>
              </li>
              <li>
                <a
                  href="#problem"
                  className="text-sm hover:text-white transition-colors"
                >
                  The Problem
                </a>
              </li>
              <li>
                <a
                  href="#platform"
                  className="text-sm hover:text-white transition-colors"
                >
                  What Worklly Is
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className="text-sm hover:text-white transition-colors"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href="#why-now"
                  className="text-sm hover:text-white transition-colors"
                >
                  Why Now
                </a>
              </li>
              <li>
                <a
                  href="#trust"
                  className="text-sm hover:text-white transition-colors"
                >
                  Trust
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm text-white mb-4 font-medium">Company</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#founder"
                  className="text-sm hover:text-white transition-colors"
                >
                  Founder
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm hover:text-white transition-colors"
                >
                  Investor Inquiries
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <div className="text-slate-500 text-center md:text-left">
              <p>
                © 2026 Worklly. All rights reserved. An initiative of Maximus
                Mediatech Private Limited.
              </p>
              <p className="mt-1">Built in India. Designed for the World.</p>
            </div>
            <div className="flex flex-wrap justify-center md:justify-end gap-6">
              <a
                className="hover:text-white transition-colors"
                href="/privacy-policy"
                data-discover="true"
              >
                Privacy Policy
              </a>
              <a
                className="hover:text-white transition-colors"
                href="/terms-of-service"
                data-discover="true"
              >
                Terms of Service
              </a>
              <a
                className="hover:text-white transition-colors"
                href="/cookie-policy"
                data-discover="true"
              >
                Cookie Policy
              </a>
              <a
                className="hover:text-white transition-colors"
                href="/early-access-terms"
                data-discover="true"
              >
                Early Access Terms
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
