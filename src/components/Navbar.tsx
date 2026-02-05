import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import logo from "../assets/Hero-LMA-logo-1.webp";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-lg py-3"
          : "bg-white/95 backdrop-blur-sm py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center group"
            >
              <img src={logo} alt="Local Marketing Audit" className="h-12" />
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-gray-700 hover:text-cyan-600 font-medium transition-colors"
            >
              Home
            </button>

            <button
              onClick={() => scrollToSection("about")}
              className="text-gray-700 hover:text-cyan-600 font-medium transition-colors"
            >
              About
            </button>

            {/* Services Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
                onClick={() => scrollToSection("services")}
                className="text-gray-700 hover:text-cyan-600 font-medium transition-colors flex items-center gap-1"
              >
                Services
                <ChevronDown className="w-4 h-4" />
              </button>

              {isServicesOpen && (
                <div
                  onMouseEnter={() => setIsServicesOpen(true)}
                  onMouseLeave={() => setIsServicesOpen(false)}
                  className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-2"
                >
                  <button
                    onClick={() => scrollToSection("service-tiers")}
                    className="w-full text-left px-4 py-3 hover:bg-cyan-50 text-gray-700 hover:text-cyan-600 transition-colors"
                  >
                    Free Audit
                  </button>
                  <button
                    onClick={() => scrollToSection("service-tiers")}
                    className="w-full text-left px-4 py-3 hover:bg-cyan-50 text-gray-700 hover:text-cyan-600 transition-colors"
                  >
                    Growth Blueprint
                  </button>
                  <button
                    onClick={() => scrollToSection("service-tiers")}
                    className="w-full text-left px-4 py-3 hover:bg-cyan-50 text-gray-700 hover:text-cyan-600 transition-colors"
                  >
                    Done-For-You Service
                  </button>
                </div>
              )}
            </div>

            <button
              onClick={() => scrollToSection("case-studies")}
              className="text-gray-700 hover:text-cyan-600 font-medium transition-colors"
            >
              Case Studies
            </button>

            <button
              onClick={() => scrollToSection("health-quiz")}
              className="text-gray-700 hover:text-cyan-600 font-medium transition-colors"
            >
              Health Quiz
            </button>

            <button
              onClick={() => scrollToSection("footer")}
              className="text-gray-700 hover:text-cyan-600 font-medium transition-colors"
            >
              Contact
            </button>
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => scrollToSection("services")}
              className="px-5 py-2.5 border-2 border-cyan-500 text-cyan-600 rounded-lg font-semibold hover:bg-cyan-50 transition-all"
            >
              Free Consultation
            </button>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all shadow-md hover:shadow-lg"
            >
              Let's Connect
            </button>
          </div>

          {/* Mobile Hamburger Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-cyan-600 transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-6 pb-6 border-t border-gray-200 pt-6">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                  setIsMobileMenuOpen(false);
                }}
                className="text-left text-gray-700 hover:text-cyan-600 font-medium transition-colors py-2"
              >
                Home
              </button>

              <button
                onClick={() => scrollToSection("about")}
                className="text-left text-gray-700 hover:text-cyan-600 font-medium transition-colors py-2"
              >
                About
              </button>

              <button
                onClick={() => scrollToSection("services")}
                className="text-left text-gray-700 hover:text-cyan-600 font-medium transition-colors py-2"
              >
                Services
              </button>

              <button
                onClick={() => scrollToSection("case-studies")}
                className="text-left text-gray-700 hover:text-cyan-600 font-medium transition-colors py-2"
              >
                Case Studies
              </button>

              <button
                onClick={() => scrollToSection("health-quiz")}
                className="text-left text-gray-700 hover:text-cyan-600 font-medium transition-colors py-2"
              >
                Health Quiz
              </button>

              <button
                onClick={() => scrollToSection("footer")}
                className="text-left text-gray-700 hover:text-cyan-600 font-medium transition-colors py-2"
              >
                Contact
              </button>

              <div className="flex flex-col gap-3 pt-4 border-t border-gray-200 mt-4">
                <button
                  onClick={() => {
                    scrollToSection("services");
                  }}
                  className="px-5 py-3 border-2 border-cyan-500 text-cyan-600 rounded-lg font-semibold hover:bg-cyan-50 transition-all text-center"
                >
                  Free Consultation
                </button>
                <button
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                    setIsMobileMenuOpen(false);
                  }}
                  className="px-5 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all shadow-md text-center"
                >
                  Let's Connect
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
