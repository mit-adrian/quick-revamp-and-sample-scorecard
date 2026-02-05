import { Star, Shield, Award, TrendingUp } from "lucide-react";

const testimonials = [
  {
    name: "Jennifer Martinez",
    business: "Martinez Law Firm",
    rating: 5,
    text: "The audit revealed issues I had no idea existed. Fixed them and saw a 300% increase in consultation requests within 8 weeks.",
    image: "professional businesswoman lawyer",
  },
  {
    name: "Tom Bradley",
    business: "Bradley's Auto Repair",
    rating: 5,
    text: "Best investment I've made. The detailed roadmap made it easy to implement changes, even without tech skills.",
    image: "mechanic auto repair professional",
  },
  {
    name: "Lisa Chen",
    business: "Zen Wellness Spa",
    rating: 5,
    text: "Went from invisible on Google to top 3 for all our service keywords. New customers tell us they found us through search.",
    image: "spa wellness professional woman",
  },
  {
    name: "Robert Thompson",
    business: "Thompson Realty Group",
    rating: 5,
    text: "The competitor analysis alone was worth it. Now I know exactly what my top competitors are doing and how to beat them.",
    image: "real estate agent professional",
  },
];

const badges = [
  {
    icon: Shield,
    title: "GDPR Compliant",
    description: "Your data is protected",
  },
  {
    icon: Award,
    title: "Industry Recognized",
    description: "Trusted by 2,500+ businesses",
  },
  {
    icon: TrendingUp,
    title: "Proven Results",
    description: "120% avg. traffic increase",
  },
];

export function TrustSection() {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust Badges */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {badges.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.title}
                className="flex flex-col items-center text-center p-6"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {badge.title}
                </h3>
                <p className="text-gray-600">{badge.description}</p>
              </div>
            );
          })}
        </div>

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Trusted by Local Businesses Nationwide
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className="w-6 h-6 fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>
            <span className="text-xl font-semibold text-gray-900">4.9/5</span>
            <span className="text-gray-600">from 847 reviews</span>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 border-2 border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-600">
                    {testimonial.business}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">2,500+</div>
              <div className="text-blue-100">Businesses Served</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">850K+</div>
              <div className="text-blue-100">New Customers Generated</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">98%</div>
              <div className="text-blue-100">Satisfaction Rate</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">$47M+</div>
              <div className="text-blue-100">Revenue Impact</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
