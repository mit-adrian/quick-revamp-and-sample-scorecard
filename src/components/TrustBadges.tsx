import { Shield, Award, Users, TrendingUp } from 'lucide-react';

export function TrustBadges() {
  const badges = [
    {
      icon: Shield,
      stat: '100%',
      label: 'GDPR Compliant'
    },
    {
      icon: Users,
      stat: '2,847+',
      label: 'Businesses Helped'
    },
    {
      icon: Award,
      stat: '4.9/5',
      label: 'Average Rating'
    },
    {
      icon: TrendingUp,
      stat: '127%',
      label: 'Avg. Traffic Increase'
    }
  ];

  return (
    <div className="bg-gray-50 py-12 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {badges.map((badge, idx) => (
            <div key={idx} className="text-center">
              <badge.icon className="w-8 h-8 mx-auto text-blue-600 mb-2" />
              <div className="text-3xl font-bold text-gray-900 mb-1">{badge.stat}</div>
              <div className="text-sm text-gray-600">{badge.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
