'use client';

import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-black/80 backdrop-blur-lg border-t border-white/10 py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Address */}
          <div>
            <h3 className="text-white font-medium mb-4">Address</h3>
            <p className="text-white/70">
              123 Creative Street<br />
              San Francisco, CA 94107<br />
              United States
            </p>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-white font-medium mb-4">Connect</h3>
            <ul className="space-y-2">
              <li>
                <Link href="https://github.com" className="text-white/70 hover:text-cyan-400 transition-colors">GitHub</Link>
              </li>
              <li>
                <Link href="https://linkedin.com" className="text-white/70 hover:text-cyan-400 transition-colors">LinkedIn</Link>
              </li>
              <li>
                <Link href="https://dribbble.com" className="text-white/70 hover:text-cyan-400 transition-colors">Dribbble</Link>
              </li>
              <li>
                <Link href="https://twitter.com" className="text-white/70 hover:text-cyan-400 transition-colors">Twitter</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-medium mb-4">Newsletter</h3>
            <p className="text-white/70 mb-4">Stay updated with my latest projects.</p>
            <form className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-black/50 border border-white/10 rounded-l-lg p-2 text-white focus:border-cyan-400 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-cyan-400 text-black font-bold px-4 rounded-r-lg hover:bg-cyan-300 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* Footer Navigation */}
          <div>
            <h3 className="text-white font-medium mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-white/70 hover:text-cyan-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-white/70 hover:text-cyan-400 transition-colors">Portfolio</Link>
              </li>
              <li>
                <Link href="/about" className="text-white/70 hover:text-cyan-400 transition-colors">About</Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/70 hover:text-cyan-400 transition-colors">Contact</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-8" />

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} Your Name. All rights reserved.
          </p>

          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-white/50 hover:text-cyan-400 text-sm transition-colors">Privacy</Link>
            <Link href="/terms" className="text-white/50 hover:text-cyan-400 text-sm transition-colors">Terms</Link>
            <Link href="/cookies" className="text-white/50 hover:text-cyan-400 text-sm transition-colors">Cookies</Link>
          </div>
        </div>
      </div>

      {/* Keep Scrolling Transition Element */}
      <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/50">
          <path d="M12 5v14M5 12l7-7 7 7" />
        </svg>
      </div>
    </footer>
  );
};

export default Footer;