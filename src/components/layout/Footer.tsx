import Link from "next/link";
import { MapPin, Phone, Mail, Instagram } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-dark-950 pt-20 pb-10 text-white border-t-4 border-primary-500">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <Link href="/" className="flex items-center space-x-3 mb-6 group">
              <div className="relative flex h-11 w-11 items-center justify-center rounded-xl overflow-hidden shadow-md border border-white/80 bg-white p-0.5 shrink-0 group-hover:scale-105 transition-transform">
                <img
                  src="/apple-touch-icon.png"
                  alt="Shrinika Travels Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-serif font-bold text-white leading-none">
                  Shrinika Travels
                </span>
                <span className="text-[10px] uppercase text-gray-400 tracking-wider mt-1">
                  Taxi, Homestay &amp; Tour Circuits
                </span>
              </div>
            </Link>
            <p className="text-gray-400 leading-relaxed max-w-sm text-sm pl-0 mb-5">
              Your trusted partner for dependable taxi services, cozy homestays,
              and fully furnished rented houses—anytime and anywhere.
            </p>
            <a
              href="https://www.instagram.com/murdeshwar_travels8898?utm_source=qr&bqrl=eHFxNGZrNWczZnM%3D"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Shrinika Travels on the Instagram"
              className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-white/10 hover:bg-primary-500 text-white hover:text-dark-950 text-xs font-bold transition-colors border border-white/15"
            >
              <Instagram className="w-7 h-7" />
            </a>
          </div>

          <div>
            <h2 className="text-xl font-serif font-semibold mb-6 text-white">
              Useful Links
            </h2>
            <ul className="space-y-3">
              {[
                { n: "Home", p: "/" },
                { n: "Tour Packages", p: "/packages" },
                { n: "Travel Guides", p: "/guides" },
                { n: "Vehicle Fleet", p: "/fleet" },
                { n: "Services", p: "/services" },
                { n: "Homestays & Stays", p: "/homestays" },
                { n: "Book a Cab", p: "/get-a-cab" },
                { n: "About Us", p: "/about" },
                { n: "Contacts", p: "/contact" },
              ].map((link) => (
                <li
                  key={link.n}
                  className="flex items-center text-gray-400 hover:text-primary-500 transition-colors"
                >
                  <span className="text-primary-500 mr-2 text-xs">▶</span>
                  <Link href={link.p}>{link.n}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-serif font-semibold mb-6 text-white">
              Contact Info
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start text-gray-400">
                <Mail className="h-5 w-5 text-primary-500 mr-3 mt-0.5 shrink-0" />
                <a
                  href="mailto:shrinikatravels8898@gmail.com"
                  className="hover:text-primary-500 transition-colors break-all"
                >
                  shrinikatravels8898@gmail.com
                </a>
              </li>
              <li className="flex items-start text-gray-400">
                <Phone className="h-5 w-5 text-primary-500 mr-3 mt-0.5 shrink-0" />
                <div className="flex flex-col space-y-1">
                  <a
                    href="tel:7353837847"
                    className="hover:text-primary-500 transition-colors"
                  >
                    +91 7353837847
                  </a>
                  <a
                    href="tel:7204948389"
                    className="hover:text-primary-500 transition-colors"
                  >
                    +91 7204948389
                  </a>
                </div>
              </li>
              <li className="flex items-start text-gray-400">
                <MapPin className="h-5 w-5 text-primary-500 mr-3 mt-0.5 shrink-0" />
                <a
                  href="https://maps.app.goo.gl/jMgWvxBj5hL8N4yT8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-500 transition-colors"
                >
                  Bastimakki, Doddbalse, Murdesawar, Bailur, Karnataka 581350
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-serif font-semibold mb-6 text-white">
              Legal
            </h2>
            <ul className="space-y-3">
              {[
                { n: "Privacy Policy", p: "/privacy-policy" },
                { n: "Refund Policy", p: "/refund-policy" },
                { n: "Terms of Service", p: "/terms-of-service" },
              ].map((link) => (
                <li
                  key={link.n}
                  className="flex items-center text-gray-400 hover:text-primary-500 transition-colors"
                >
                  <span className="text-primary-500 mr-2 text-xs">▶</span>
                  <Link href={link.p}>{link.n}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 text-center flex flex-col md:flex-row justify-between items-center gap-2 text-sm text-gray-500">
          <p>
            Shrinika Travels &copy; {new Date().getFullYear()}. All Rights
            Reserved.
          </p>
          <p>
            Designed &amp; Developed by{' '}
            <a
              href="https://elaries-digital-studio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-400 hover:text-primary-300 font-semibold transition-colors"
            >
              Elaris
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
