import { Target, Users, Award, TrendingUp } from "lucide-react";

const stats = [
  { icon: Users, value: "2,500+", label: "Businesses Helped" },
  { icon: Award, value: "98%", label: "Success Rate" },
  { icon: TrendingUp, value: "$47M+", label: "Revenue Generated" },
  { icon: Target, value: "850K+", label: "Customers Acquired" },
];

export function About() {
  return (
    <div id="about" className="py-20 bg-gradient-to-br from-cyan-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left - Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl transform rotate-3"></div>
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop"
              alt="Team analyzing data"
              className="relative rounded-2xl shadow-2xl w-full h-96 object-cover"
            />
          </div>

          {/* Right - Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              We Help Local Businesses Get Found Online
            </h2>
            <p className="text-xl text-gray-700 mb-6 leading-relaxed">
              Local Marketing Audit is a specialized digital marketing
              consultancy focused on helping local businesses dominate their
              market through data-driven strategies and proven local SEO
              techniques.
            </p>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Since 2018, we've helped over 2,500 local businesses increase
              their online visibility, attract more customers, and grow revenue.
              Our comprehensive audits identify exactly what's holding your
              business back from ranking at the top of local search results.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">
                    Data-Driven Approach
                  </h4>
                  <p className="text-gray-600">
                    Every recommendation is backed by real analytics and
                    competitive research
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">
                    Local SEO Experts
                  </h4>
                  <p className="text-gray-600">
                    Specialized in Google Business Profile optimization and
                    local rankings
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm">✓</span>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">
                    Proven Results
                  </h4>
                  <p className="text-gray-600">
                    Average 120% increase in local traffic within 90 days
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
