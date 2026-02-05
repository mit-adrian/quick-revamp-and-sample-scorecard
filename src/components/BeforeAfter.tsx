import { TrendingUp, Star, Phone, MapPin } from 'lucide-react';

export function BeforeAfter() {
  const caseStudies = [
    {
      business: 'Elite Plumbing Services',
      industry: 'Home Services',
      location: 'Austin, TX',
      before: {
        gmb: 'Not optimized',
        reviews: 12,
        ranking: 'Not in top 20',
        calls: '15/month'
      },
      after: {
        gmb: 'Fully optimized',
        reviews: 87,
        ranking: '#2 in Local Pack',
        calls: '68/month'
      },
      improvement: '+353% increase in calls',
      timeframe: '4 months'
    },
    {
      business: 'Sunrise Dental Care',
      industry: 'Healthcare',
      location: 'Phoenix, AZ',
      before: {
        gmb: 'Basic listing',
        reviews: 8,
        ranking: '#12',
        calls: '22/month'
      },
      after: {
        gmb: 'Complete with posts',
        reviews: 124,
        ranking: '#1 in Local Pack',
        calls: '89/month'
      },
      improvement: '+304% increase in calls',
      timeframe: '5 months'
    },
    {
      business: 'Metro Auto Repair',
      industry: 'Automotive',
      location: 'Denver, CO',
      before: {
        gmb: 'Incomplete',
        reviews: 19,
        ranking: '#8',
        calls: '31/month'
      },
      after: {
        gmb: 'Optimized + photos',
        reviews: 156,
        ranking: '#1 in Local Pack',
        calls: '127/month'
      },
      improvement: '+310% increase in calls',
      timeframe: '6 months'
    }
  ];

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Real Results from Real Businesses
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how our audits helped local businesses transform their online presence and attract more customers
          </p>
        </div>

        <div className="space-y-12">
          {caseStudies.map((study, idx) => (
            <div key={idx} className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 border-2 border-gray-200">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{study.business}</h3>
                  <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {study.location}
                    </span>
                    <span>•</span>
                    <span>{study.industry}</span>
                  </div>
                </div>
                <div className="mt-4 md:mt-0">
                  <div className="bg-green-500 text-white px-6 py-3 rounded-lg font-bold text-lg">
                    {study.improvement}
                  </div>
                  <div className="text-sm text-gray-600 text-center mt-1">in {study.timeframe}</div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Before */}
                <div className="bg-white rounded-xl p-6 border-2 border-red-200">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="font-bold text-gray-900">BEFORE</span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-gray-700">
                      <MapPin className="w-5 h-5 text-gray-400" />
                      <span className="text-sm">GBP: {study.before.gmb}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Star className="w-5 h-5 text-gray-400" />
                      <span className="text-sm">{study.before.reviews} reviews</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <TrendingUp className="w-5 h-5 text-gray-400" />
                      <span className="text-sm">Ranking: {study.before.ranking}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Phone className="w-5 h-5 text-gray-400" />
                      <span className="text-sm">{study.before.calls}</span>
                    </div>
                  </div>
                </div>

                {/* After */}
                <div className="bg-white rounded-xl p-6 border-2 border-green-200">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="font-bold text-gray-900">AFTER</span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-gray-700">
                      <MapPin className="w-5 h-5 text-green-500" />
                      <span className="text-sm font-semibold">GBP: {study.after.gmb}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Star className="w-5 h-5 text-green-500" />
                      <span className="text-sm font-semibold">{study.after.reviews} reviews</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <TrendingUp className="w-5 h-5 text-green-500" />
                      <span className="text-sm font-semibold">Ranking: {study.after.ranking}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Phone className="w-5 h-5 text-green-500" />
                      <span className="text-sm font-semibold">{study.after.calls}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#audit"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-all shadow-lg"
          >
            Get Similar Results for Your Business
          </a>
        </div>
      </div>
    </div>
  );
}
