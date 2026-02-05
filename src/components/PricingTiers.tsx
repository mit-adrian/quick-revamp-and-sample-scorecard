import { Check, Zap, Crown, Rocket } from 'lucide-react';

export function PricingTiers() {
  const tiers = [
    {
      name: 'Starter Audit',
      icon: Zap,
      price: 'Free',
      period: '',
      description: 'Perfect for getting started and understanding your baseline',
      features: [
        'Google Business Profile score',
        'Local visibility assessment',
        'Basic competitor comparison',
        '10-page PDF report',
        'Top 5 priority action items',
        'Email support'
      ],
      cta: 'Get Free Audit',
      highlighted: false
    },
    {
      name: 'Growth Blueprint',
      icon: Crown,
      price: '$297',
      period: 'one-time',
      description: 'Comprehensive analysis with a custom growth roadmap',
      features: [
        'Everything in Starter Audit, plus:',
        'Complete 50+ directory audit',
        'Detailed competitor deep-dive (top 5)',
        'Custom keyword research',
        'Review strategy & templates',
        '30-page detailed report',
        '90-day implementation roadmap',
        '30-min strategy consultation',
        'Priority email & chat support'
      ],
      cta: 'Get Growth Blueprint',
      highlighted: true,
      badge: 'Most Popular'
    },
    {
      name: 'Done-For-You',
      icon: Rocket,
      price: '$997',
      period: '/month',
      description: 'We handle everything while you focus on your business',
      features: [
        'Everything in Growth Blueprint, plus:',
        'Full GBP optimization & management',
        'Weekly Google Posts',
        'Review generation & monitoring',
        'Monthly content updates',
        'Directory submission & cleanup',
        'Monthly performance reports',
        'Dedicated account manager',
        '24/7 priority support'
      ],
      cta: 'Schedule Consultation',
      highlighted: false
    }
  ];

  return (
    <div className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Choose Your Path to Local Dominance
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Whether you prefer DIY or done-for-you, we have a solution that fits your needs
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {tiers.map((tier, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-8 ${
                tier.highlighted
                  ? 'bg-white text-gray-900 shadow-2xl ring-4 ring-yellow-400 transform lg:scale-105'
                  : 'bg-white/10 backdrop-blur-sm border-2 border-white/20'
              } relative`}
            >
              {tier.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 px-4 py-1 rounded-full text-sm font-bold">
                    {tier.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <tier.icon className={`w-12 h-12 mb-4 ${tier.highlighted ? 'text-blue-600' : 'text-blue-300'}`} />
                <h3 className={`text-2xl font-bold mb-2 ${tier.highlighted ? 'text-gray-900' : 'text-white'}`}>
                  {tier.name}
                </h3>
                <p className={tier.highlighted ? 'text-gray-600' : 'text-blue-200'}>
                  {tier.description}
                </p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-2">
                  <span className={`text-5xl font-bold ${tier.highlighted ? 'text-gray-900' : 'text-white'}`}>
                    {tier.price}
                  </span>
                  {tier.period && (
                    <span className={tier.highlighted ? 'text-gray-600' : 'text-blue-200'}>
                      {tier.period}
                    </span>
                  )}
                </div>
              </div>

              <button
                className={`w-full py-3 rounded-lg font-bold mb-6 transition-all ${
                  tier.highlighted
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-lg'
                    : 'bg-white/20 text-white hover:bg-white/30 border-2 border-white/30'
                }`}
              >
                {tier.cta}
              </button>

              <div className="space-y-3">
                {tier.features.map((feature, featureIdx) => (
                  <div key={featureIdx} className="flex items-start gap-3">
                    {feature.endsWith(':') ? (
                      <div className={`font-semibold ${tier.highlighted ? 'text-gray-900' : 'text-white'} pt-2`}>
                        {feature}
                      </div>
                    ) : (
                      <>
                        <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                          tier.highlighted ? 'text-green-600' : 'text-green-400'
                        }`} />
                        <span className={tier.highlighted ? 'text-gray-700' : 'text-blue-100'}>
                          {feature}
                        </span>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl p-6 max-w-2xl mx-auto">
            <p className="text-lg text-blue-100 mb-4">
              🎁 <span className="font-bold">Limited Time Bonus:</span> Get a free Google Review Response Templates Pack ($97 value) with any paid plan
            </p>
            <p className="text-sm text-blue-200">
              All plans come with a 30-day money-back guarantee
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
