import { ArrowUpRight, Phone, Users, MapPin } from "lucide-react";

const caseStudies = [
  {
    business: "Downtown Dental Care",
    industry: "Healthcare",
    location: "Austin, TX",
    image: "healthcare dental office",
    before: {
      calls: 45,
      visibility: 23,
      reviews: 12,
    },
    after: {
      calls: 142,
      visibility: 87,
      reviews: 68,
    },
    improvement: "+220% more calls",
    testimonial:
      "The audit showed us exactly what was holding us back. Within 60 days, we tripled our patient inquiries.",
    author: "Dr. Sarah Chen",
  },
  {
    business: "Summit Legal Group",
    industry: "Legal Services",
    location: "Denver, CO",
    image: "law office professional",
    before: {
      calls: 32,
      visibility: 28,
      reviews: 15,
    },
    after: {
      calls: 118,
      visibility: 89,
      reviews: 67,
    },
    improvement: "+269% client inquiries",
    testimonial:
      "The local SEO strategy transformed our practice. We're now the top-rated law firm in our area and turning away cases.",
    author: "Attorney Michael Foster",
  },
  {
    business: "Bella Vista Restaurant",
    industry: "Restaurant",
    location: "Portland, OR",
    image: "modern restaurant interior",
    before: {
      calls: 52,
      visibility: 42,
      reviews: 34,
    },
    after: {
      calls: 168,
      visibility: 94,
      reviews: 112,
    },
    improvement: "+185% reservations",
    testimonial:
      "The Google Business Profile optimization alone brought us 50+ new customers per week.",
    author: "Antonio Russo",
  },
];

export function ResultsShowcase() {
  return (
    <div
      id="results-showcase"
      className="py-20 bg-gradient-to-br from-gray-50 to-blue-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Real Results from Real Businesses
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how our audit and implementation transformed local visibility
            for businesses just like yours
          </p>
        </div>

        <div className="space-y-12">
          {caseStudies.map((study, index) => (
            <div
              key={study.business}
              className="bg-white rounded-2xl shadow-xl overflow-hidden"
            >
              <div className="grid lg:grid-cols-2 gap-8 p-8 md:p-10">
                {/* Left - Image and Business Info */}
                <div>
                  <img
                    src={
                      index === 0
                        ? "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=600&fit=crop"
                        : index === 1
                          ? "https://images.unsplash.com/photo-1758310999515-645097b709db?w=800&h=600&fit=crop"
                          : "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop"
                    }
                    alt={study.business}
                    className="w-full h-64 object-cover rounded-xl mb-6"
                  />

                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {study.business}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {study.location}
                      </span>
                      <span>•</span>
                      <span>{study.industry}</span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6">
                    <div className="text-4xl font-bold text-blue-600 mb-2">
                      {study.improvement}
                    </div>
                    <p className="text-gray-700 italic mb-4">
                      "{study.testimonial}"
                    </p>
                    <div className="text-sm text-gray-600">
                      — {study.author}
                    </div>
                  </div>
                </div>

                {/* Right - Before/After Metrics */}
                <div>
                  <div className="mb-8">
                    <h4 className="text-lg font-semibold text-gray-900 mb-6">
                      Performance Transformation
                    </h4>

                    <div className="space-y-6">
                      {/* Calls */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2 text-gray-700">
                            <Phone className="w-5 h-5" />
                            <span className="font-medium">Monthly Calls</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-green-600 font-bold flex items-center gap-1">
                              +
                              {Math.round(
                                ((study.after.calls - study.before.calls) /
                                  study.before.calls) *
                                  100,
                              )}
                              %
                              <ArrowUpRight className="w-4 h-4" />
                            </span>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-gray-100 rounded-lg p-4">
                            <div className="text-xs text-gray-500 mb-1">
                              Before
                            </div>
                            <div className="text-2xl font-bold text-gray-900">
                              {study.before.calls}
                            </div>
                          </div>
                          <div className="bg-green-100 rounded-lg p-4">
                            <div className="text-xs text-green-700 mb-1">
                              After
                            </div>
                            <div className="text-2xl font-bold text-green-700">
                              {study.after.calls}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Local Visibility */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2 text-gray-700">
                            <MapPin className="w-5 h-5" />
                            <span className="font-medium">
                              Local Visibility Score
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-green-600 font-bold flex items-center gap-1">
                              +
                              {study.after.visibility - study.before.visibility}
                              pts
                              <ArrowUpRight className="w-4 h-4" />
                            </span>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-gray-100 rounded-lg p-4">
                            <div className="text-xs text-gray-500 mb-1">
                              Before
                            </div>
                            <div className="text-2xl font-bold text-gray-900">
                              {study.before.visibility}/100
                            </div>
                          </div>
                          <div className="bg-green-100 rounded-lg p-4">
                            <div className="text-xs text-green-700 mb-1">
                              After
                            </div>
                            <div className="text-2xl font-bold text-green-700">
                              {study.after.visibility}/100
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Reviews */}
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2 text-gray-700">
                            <Users className="w-5 h-5" />
                            <span className="font-medium">Google Reviews</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-green-600 font-bold flex items-center gap-1">
                              +{study.after.reviews - study.before.reviews}
                              <ArrowUpRight className="w-4 h-4" />
                            </span>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-gray-100 rounded-lg p-4">
                            <div className="text-xs text-gray-500 mb-1">
                              Before
                            </div>
                            <div className="text-2xl font-bold text-gray-900">
                              {study.before.reviews}
                            </div>
                          </div>
                          <div className="bg-green-100 rounded-lg p-4">
                            <div className="text-xs text-green-700 mb-1">
                              After
                            </div>
                            <div className="text-2xl font-bold text-green-700">
                              {study.after.reviews}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-100">
                    <div className="text-sm font-semibold text-blue-900 mb-2">
                      Key Actions Taken:
                    </div>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 mt-1">✓</span>
                        <span>
                          Optimized Google Business Profile with complete
                          information
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 mt-1">✓</span>
                        <span>
                          Fixed NAP inconsistencies across 40+ directories
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 mt-1">✓</span>
                        <span>Implemented review generation strategy</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-blue-600 mt-1">✓</span>
                        <span>Created location-specific landing pages</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl">
            Get Similar Results for Your Business
          </button>
        </div>
      </div>
    </div>
  );
}
