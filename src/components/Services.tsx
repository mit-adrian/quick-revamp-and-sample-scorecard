import { Search, MapPin, Star, BarChart, FileText, Users } from "lucide-react";

const services = [
  {
    icon: MapPin,
    title: "Google Business Profile Optimization",
    description:
      "Complete setup and optimization of your GBP including photos, posts, Q&A, and ongoing management to maximize visibility.",
    features: [
      "Profile verification",
      "Category optimization",
      "Photo management",
      "Weekly posts",
    ],
  },
  {
    icon: Search,
    title: "Local SEO Strategy",
    description:
      "Comprehensive local search optimization to help your business rank for high-intent keywords in your service area.",
    features: [
      "Keyword research",
      "On-page optimization",
      "Local content creation",
      "Schema markup",
    ],
  },
  {
    icon: FileText,
    title: "Citation Building & Management",
    description:
      "Build and maintain consistent business listings across 100+ directories to boost local search rankings.",
    features: [
      "Directory submissions",
      "NAP consistency",
      "Duplicate removal",
      "Ongoing monitoring",
    ],
  },
  {
    icon: Star,
    title: "Reputation Management",
    description:
      "Automated review generation and management system to build a 5-star reputation that attracts customers.",
    features: [
      "Review monitoring",
      "Response templates",
      "Review generation",
      "Sentiment analysis",
    ],
  },
  {
    icon: BarChart,
    title: "Competitor Analysis",
    description:
      "In-depth analysis of your top competitors to identify gaps and opportunities in your local market.",
    features: [
      "Competitor research",
      "Gap analysis",
      "Ranking comparison",
      "Strategy insights",
    ],
  },
  {
    icon: Users,
    title: "Local Landing Pages",
    description:
      "Location-specific landing pages optimized for local search to capture customers in your service areas.",
    features: [
      "Custom page design",
      "Local optimization",
      "Conversion focused",
      "Mobile responsive",
    ],
  },
];

export function Services() {
  return (
    <div id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive local marketing solutions designed to get your
            business found by customers searching for your services
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="bg-white border-2 border-gray-100 rounded-2xl p-8 hover:border-cyan-300 hover:shadow-xl transition-all group"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-gray-700"
                    >
                      <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl p-12 text-center text-white">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h3>
          <p className="text-xl text-cyan-50 mb-8 max-w-2xl mx-auto">
            Get a free local marketing audit and discover exactly what's holding
            your business back from ranking at the top
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="bg-white text-cyan-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-cyan-50 transition-all shadow-lg hover:shadow-xl"
          >
            Get Your Free Audit
          </button>
        </div>
      </div>
    </div>
  );
}
