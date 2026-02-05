import { Check, Zap, Rocket, Crown } from 'lucide-react';

const tiers = [
  {
    name: 'Free Audit',
    icon: Zap,
    price: '$0',
    description: 'Perfect for DIY businesses who want to understand their gaps',
    features: [
      'Instant local marketing scorecard',
      'Google Business Profile analysis',
      'Basic visibility report',
      'Top 3 priority recommendations',
      'Competitor overview',
    ],
    cta: 'Get Free Audit',
    highlighted: false,
  },
  {
    name: 'Growth Blueprint',
    icon: Rocket,
    price: '$197',
    originalPrice: '$397',
    description: 'Complete roadmap with prioritized action plan',
    features: [
      'Everything in Free Audit, plus:',
      'Deep-dive 25-page audit report',
      'Competitor benchmarking (top 5)',
      'Review strategy & templates',
      'Citation audit (100+ directories)',
      'Website SEO analysis',
      'Keyword opportunity report',
      'Revenue impact projections',
      '60-minute strategy call',
    ],
    cta: 'Get Growth Blueprint',
    highlighted: true,
    badge: 'Most Popular',
  },
  {
    name: 'Done-For-You',
    icon: Crown,
    price: 'Custom',
    description: 'We implement everything for you',
    features: [
      'Everything in Growth Blueprint, plus:',
      'Full Google Business optimization',
      'Citation building (100+ sites)',
      'Review generation system',
      'Local landing page creation',
      'Monthly reporting & optimization',
      'Dedicated account manager',
      'Priority support',
    ],
    cta: 'Schedule Consultation',
    highlighted: false,
  },
];

export function ServiceTiers() {
  return (
    <div className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your Path to Local Dominance
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Whether you want to DIY or have us handle everything, we've got you covered
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {tiers.map((tier) => {
            const Icon = tier.icon;
            return (
              <div
                key={tier.name}
                className={`bg-white rounded-2xl p-8 relative ${
                  tier.highlighted
                    ? 'ring-4 ring-blue-600 shadow-2xl scale-105'
                    : 'border-2 border-gray-200 shadow-lg'
                }`}
              >
                {tier.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      {tier.badge}
                    </div>
                  </div>
                )}

                <div className="text-center mb-6">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${
                    tier.highlighted
                      ? 'bg-gradient-to-br from-blue-600 to-indigo-600'
                      : 'bg-gray-100'
                  }`}>
                    <Icon className={`w-8 h-8 ${tier.highlighted ? 'text-white' : 'text-gray-600'}`} />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {tier.name}
                  </h3>
                  
                  <div className="mb-3">
                    {tier.originalPrice && (
                      <span className="text-gray-400 line-through mr-2">
                        {tier.originalPrice}
                      </span>
                    )}
                    <span className="text-4xl font-bold text-gray-900">
                      {tier.price}
                    </span>
                  </div>
                  
                  <p className="text-gray-600">
                    {tier.description}
                  </p>
                </div>

                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        tier.highlighted ? 'text-blue-600' : 'text-green-600'
                      }`} />
                      <span className={
                        feature.includes('Everything in')
                          ? 'font-semibold text-gray-900'
                          : 'text-gray-700'
                      }>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-4 rounded-lg font-semibold text-lg transition-all ${
                    tier.highlighted
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {tier.cta}
                </button>
              </div>
            );
          })}
        </div>

        {/* Guarantee */}
        <div className="mt-16 max-w-3xl mx-auto bg-white rounded-2xl p-8 shadow-lg border-2 border-green-200">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              30-Day Money-Back Guarantee
            </h3>
            <p className="text-gray-700">
              If you're not completely satisfied with your Growth Blueprint or Done-For-You service, 
              we'll refund 100% of your investment—no questions asked.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
