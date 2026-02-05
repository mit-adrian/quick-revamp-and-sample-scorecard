import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";
import logo from "../assets/Hero-LMA-logo-1.webp";

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer
      id="footer"
      className="bg-gradient-to-br from-slate-800 via-slate-900 to-gray-900 text-gray-300"
    >
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="mb-6">
              <img src={logo} alt="Local Marketing Audit" className="h-12" />
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Helping local businesses dominate their market with data-driven
              marketing audits and proven growth strategies.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-cyan-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-cyan-600 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-cyan-600 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-cyan-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                  className="hover:text-cyan-400 transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("what-we-assess")}
                  className="hover:text-cyan-400 transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("service-tiers")}
                  className="hover:text-cyan-400 transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("results-showcase")}
                  className="hover:text-cyan-400 transition-colors"
                >
                  Case Studies
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("interactive-audit")}
                  className="hover:text-cyan-400 transition-colors"
                >
                  Free Audit
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("content-hub")}
                  className="hover:text-cyan-400 transition-colors"
                >
                  Resources
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection("service-tiers")}
                  className="hover:text-cyan-400 transition-colors"
                >
                  Free Local Marketing Audit
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("service-tiers")}
                  className="hover:text-cyan-400 transition-colors"
                >
                  Growth Blueprint Package
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("service-tiers")}
                  className="hover:text-cyan-400 transition-colors"
                >
                  Done-For-You Service
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("what-we-assess")}
                  className="hover:text-cyan-400 transition-colors"
                >
                  Google Business Optimization
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("what-we-assess")}
                  className="hover:text-cyan-400 transition-colors"
                >
                  Local SEO Consulting
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("what-we-assess")}
                  className="hover:text-cyan-400 transition-colors"
                >
                  Reputation Management
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">
                  123 Marketing Street
                  <br />
                  Suite 456
                  <br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <a
                  href="tel:+15551234567"
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  (555) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <a
                  href="mailto:hello@localmarketingaudit.com"
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                >
                  hello@localmarketingaudit.com
                </a>
              </li>
            </ul>

            {/* Newsletter Signup */}
            <div className="mt-6">
              <h4 className="text-white font-semibold mb-3">Stay Updated</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
                <button className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-600 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Local Marketing Audit. All rights
              reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <button className="text-gray-400 hover:text-cyan-400 transition-colors">
                Privacy Policy
              </button>
              <button className="text-gray-400 hover:text-cyan-400 transition-colors">
                Terms of Service
              </button>
              <button className="text-gray-400 hover:text-cyan-400 transition-colors">
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
