import { Search, MapPin, Star, Globe, Users, TrendingUp } from 'lucide-react';

const assessmentAreas = [
  {
    icon: MapPin,
    title: 'Google Business Profile',
    description: 'Complete optimization check including photos, hours, categories, and posts',
    color: 'bg-red-100 text-red-600',
  },
  {
    icon: Search,
    title: 'Local Search Visibility',
    description: 'How you rank for critical local keywords in your service area',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: Globe,
    title: 'Business Listings',
    description: 'NAP consistency across 50+ directories and citation sources',
    color: 'bg-green-100 text-green-600',
  },
  {
    icon: Star,
    title: 'Reviews & Reputation',
    description: 'Review volume, rating, response rate, and sentiment analysis',
    color: 'bg-yellow-100 text-yellow-600',
  },
  {
    icon: TrendingUp,
    title: 'Website SEO',
    description: 'Technical SEO, mobile optimization, speed, and local content',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    icon: Users,
    title: 'Competitor Benchmark',
    description: 'See how you stack up against top competitors in your market',
    color: 'bg-indigo-100 text-indigo-600',
  },
];

export function WhatWeAssess() {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What We Assess
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive audit covers every critical factor that determines your local search visibility and customer discovery
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {assessmentAreas.map((area) => {
            const Icon = area.icon;
            return (
              <div
                key={area.title}
                className="bg-white border-2 border-gray-100 rounded-2xl p-8 hover:border-blue-200 hover:shadow-xl transition-all group"
              >
                <div className={`w-14 h-14 ${area.color} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {area.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {area.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-50 px-6 py-3 rounded-full">
            <span className="text-blue-900 font-semibold">
              All this in one comprehensive report — delivered in minutes
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
