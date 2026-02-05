import { Star, Quote } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Michael Chen',
      business: 'Chen Family Dentistry',
      location: 'San Diego, CA',
      rating: 5,
      text: "The audit showed us exactly what we were missing. Within 3 months of implementing their recommendations, we went from page 2 to the #1 spot in the Local Pack. Phone calls have doubled!",
      result: '2x increase in calls'
    },
    {
      name: 'Sarah Martinez',
      business: 'Martinez Law Firm',
      location: 'Miami, FL',
      rating: 5,
      text: "I had no idea my Google Business Profile was so incomplete. The detailed audit gave me a clear roadmap. Now we consistently show up in the top 3 for all our practice areas.",
      result: 'Top 3 rankings'
    },
    {
      name: 'David Thompson',
      business: 'Thompson HVAC',
      location: 'Dallas, TX',
      rating: 5,
      text: "Best investment I've made in marketing. The audit revealed issues with our listings I never knew existed. Fixed them and saw immediate improvement in visibility and leads.",
      result: '+180% more leads'
    },
    {
      name: 'Jennifer Wu',
      business: 'Bella Vita Spa',
      location: 'Seattle, WA',
      rating: 5,
      text: "The competitor analysis was eye-opening. Seeing exactly where we fell short and what to fix made all the difference. Our bookings have increased by over 200%!",
      result: '+200% bookings'
    },
    {
      name: 'Robert Johnson',
      business: 'Johnson & Sons Plumbing',
      location: 'Chicago, IL',
      rating: 5,
      text: "I was skeptical at first, but the audit proved invaluable. They found inconsistencies across dozens of directories that were hurting our rankings. After fixing them, we jumped from #8 to #2.",
      result: '#2 in Local Pack'
    },
    {
      name: 'Lisa Anderson',
      business: 'Anderson Insurance Group',
      location: 'Portland, OR',
      rating: 5,
      text: "The detailed report gave us actionable steps we could actually implement. Three months later, our website traffic is up 150% and we're getting quality leads daily.",
      result: '+150% traffic'
    }
  ];

  return (
    <div className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What Business Owners Are Saying
          </h2>
          <p className="text-xl text-gray-600">
            Join thousands of local businesses that improved their online presence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-blue-200" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-gray-700 mb-6 relative z-10">
                "{testimonial.text}"
              </p>

              <div className="border-t border-gray-200 pt-4">
                <div className="font-bold text-gray-900">{testimonial.name}</div>
                <div className="text-sm text-gray-600">{testimonial.business}</div>
                <div className="text-sm text-gray-500">{testimonial.location}</div>
                <div className="mt-3 inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                  {testimonial.result}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 text-gray-600">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-2xl font-bold text-gray-900">4.9/5</span>
            <span>from 500+ reviews</span>
          </div>
        </div>
      </div>
    </div>
  );
}
