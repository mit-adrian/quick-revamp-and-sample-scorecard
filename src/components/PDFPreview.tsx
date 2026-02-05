import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Download, FileText } from "lucide-react";

interface PDFPreviewProps {
  score?: number;
  onClose: () => void;
}

export function PDFPreview({ score = 47, onClose }: PDFPreviewProps) {
  const [currentPage, setCurrentPage] = useState(0);

  const pages = [
    // Page 1: Cover Page
    <div
      key="cover"
      className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-8 md:p-12 min-h-full flex flex-col justify-between"
    >
      <div>
        <div className="text-sm font-semibold mb-8 opacity-90">
          LOCAL MARKETING AUDIT
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Your Dominance Scorecard
        </h1>
        <p className="text-lg md:text-xl opacity-90">
          Comprehensive Local Marketing Analysis
        </p>
      </div>

      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/20 my-8">
        <div className="text-5xl md:text-6xl font-bold mb-2">{score}/100</div>
        <div className="text-base md:text-lg opacity-90">
          Your Current Score
        </div>
      </div>

      <div className="text-sm opacity-75">
        <p>Generated: February 2026</p>
        <p>Confidential Report</p>
      </div>
    </div>,

    // Page 2: Executive Summary
    <div
      key="summary"
      className="bg-white p-8 md:p-12 min-h-full overflow-auto"
    >
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
        Executive Summary
      </h2>

      <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 mb-8">
        <p className="font-semibold text-yellow-900 mb-2">
          Status: Vulnerable Position
        </p>
        <p className="text-yellow-800">
          Your business is losing an estimated{" "}
          <span className="font-bold">$8,000-$12,000 per month</span> to
          competitors with stronger local presence.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-red-50 p-4 rounded-lg border border-red-200">
          <div className="text-3xl font-bold text-red-600 mb-1">3</div>
          <div className="text-sm text-red-800">Critical Issues</div>
        </div>
        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
          <div className="text-3xl font-bold text-yellow-600 mb-1">5</div>
          <div className="text-sm text-yellow-800">Needs Improvement</div>
        </div>
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <div className="text-3xl font-bold text-green-600 mb-1">2</div>
          <div className="text-sm text-green-800">Strengths</div>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Key Findings</h3>
        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-gray-700">
              <span className="font-semibold">Google Business Profile:</span>{" "}
              Not fully optimized, missing 60% of potential local searches
            </p>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-gray-700">
              <span className="font-semibold">Review Strategy:</span> Only 8
              reviews vs. competitor average of 47
            </p>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-gray-700">
              <span className="font-semibold">Website Performance:</span> Mobile
              speed issues affecting 40% of visitors
            </p>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-gray-700">
              <span className="font-semibold">NAP Consistency:</span> Business
              info is consistent across major platforms
            </p>
          </li>
        </ul>
      </div>
    </div>,

    // Page 3: Detailed Scorecard
    <div key="scorecard" className="bg-white p-12 h-full overflow-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">
        Detailed Score Breakdown
      </h2>

      <div className="space-y-6">
        {[
          {
            category: "Google Business Profile",
            score: 45,
            max: 100,
            status: "critical",
          },
          {
            category: "Online Reviews & Reputation",
            score: 30,
            max: 100,
            status: "critical",
          },
          {
            category: "Local SEO & Keywords",
            score: 55,
            max: 100,
            status: "warning",
          },
          {
            category: "Website Quality & Speed",
            score: 60,
            max: 100,
            status: "warning",
          },
          {
            category: "Directory Listings (NAP)",
            score: 75,
            max: 100,
            status: "good",
          },
          {
            category: "Social Media Presence",
            score: 40,
            max: 100,
            status: "warning",
          },
          {
            category: "Content Marketing",
            score: 35,
            max: 100,
            status: "critical",
          },
          {
            category: "Mobile Optimization",
            score: 50,
            max: 100,
            status: "warning",
          },
        ].map((item) => (
          <div key={item.category}>
            <div className="flex justify-between items-center mb-2">
              <span className="font-semibold text-gray-900">
                {item.category}
              </span>
              <span className="text-lg font-bold text-gray-700">
                {item.score}/{item.max}
              </span>
            </div>
            <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full ${
                  item.status === "critical"
                    ? "bg-red-500"
                    : item.status === "warning"
                      ? "bg-yellow-500"
                      : "bg-green-500"
                }`}
                style={{ width: `${item.score}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-gray-50 p-6 rounded-lg border border-gray-200">
        <p className="text-sm text-gray-600">
          <span className="font-semibold">Overall Score: {score}/100</span> -
          This places you in the bottom 35% of local businesses in your market.
        </p>
      </div>
    </div>,

    // Page 4: Competitor Comparison
    <div key="competitors" className="bg-white p-12 h-full overflow-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">
        Competitive Benchmarking
      </h2>

      <p className="text-gray-600 mb-8">
        Here's how you stack up against direct competitors in your area:
      </p>

      <div className="space-y-4 mb-8">
        {[
          { name: "Your Business", score: 47, highlight: true },
          { name: "Competitor A (Top Ranked)", score: 89, highlight: false },
          { name: "Competitor B", score: 76, highlight: false },
          { name: "Competitor C", score: 68, highlight: false },
          { name: "Industry Average", score: 62, highlight: false },
        ].map((competitor) => (
          <div
            key={competitor.name}
            className={`${competitor.highlight ? "bg-blue-50 border-2 border-blue-500" : "bg-gray-50"} p-4 rounded-lg`}
          >
            <div className="flex justify-between items-center mb-2">
              <span
                className={`font-semibold ${competitor.highlight ? "text-blue-900" : "text-gray-900"}`}
              >
                {competitor.name}
              </span>
              <span className="text-lg font-bold">{competitor.score}/100</span>
            </div>
            <div className="h-3 bg-white rounded-full overflow-hidden">
              <div
                className={`h-full ${competitor.highlight ? "bg-blue-600" : "bg-gray-400"}`}
                style={{ width: `${competitor.score}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-red-50 border-l-4 border-red-500 p-6">
        <p className="font-semibold text-red-900 mb-2">Gap Analysis</p>
        <p className="text-red-800">
          You're <span className="font-bold">42 points behind</span> the market
          leader. This gap represents significant lost revenue and market share.
        </p>
      </div>
    </div>,

    // Page 5: Action Plan
    <div key="action" className="bg-white p-12 h-full overflow-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">
        Priority Action Plan
      </h2>

      <p className="text-gray-600 mb-8">
        Based on your assessment, here are the highest-impact actions to improve
        your local dominance:
      </p>

      <div className="space-y-6">
        <div className="border-l-4 border-red-500 pl-6 py-2">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              CRITICAL
            </span>
            <h3 className="font-bold text-gray-900">
              1. Optimize Google Business Profile
            </h3>
          </div>
          <p className="text-gray-700 mb-2">
            Complete all profile sections, add photos, enable messaging, post
            weekly updates
          </p>
          <div className="flex gap-4 text-sm">
            <span className="text-gray-600">⏱ Timeline: 1-2 weeks</span>
            <span className="text-green-600 font-semibold">
              💰 ROI: +25-35%
            </span>
          </div>
        </div>

        <div className="border-l-4 border-red-500 pl-6 py-2">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              CRITICAL
            </span>
            <h3 className="font-bold text-gray-900">
              2. Implement Review Generation System
            </h3>
          </div>
          <p className="text-gray-700 mb-2">
            Create automated follow-up emails, SMS campaigns, QR codes for
            in-person reviews
          </p>
          <div className="flex gap-4 text-sm">
            <span className="text-gray-600">⏱ Timeline: 2-4 weeks</span>
            <span className="text-green-600 font-semibold">
              💰 ROI: +30-40%
            </span>
          </div>
        </div>

        <div className="border-l-4 border-yellow-500 pl-6 py-2">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded">
              HIGH
            </span>
            <h3 className="font-bold text-gray-900">
              3. Fix Mobile Website Performance
            </h3>
          </div>
          <p className="text-gray-700 mb-2">
            Optimize images, improve loading speed, ensure mobile responsiveness
          </p>
          <div className="flex gap-4 text-sm">
            <span className="text-gray-600">⏱ Timeline: 1-2 weeks</span>
            <span className="text-green-600 font-semibold">
              💰 ROI: +15-20%
            </span>
          </div>
        </div>

        <div className="border-l-4 border-yellow-500 pl-6 py-2">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded">
              HIGH
            </span>
            <h3 className="font-bold text-gray-900">
              4. Local Keyword Optimization
            </h3>
          </div>
          <p className="text-gray-700 mb-2">
            Create location-specific landing pages, optimize meta tags, add
            schema markup
          </p>
          <div className="flex gap-4 text-sm">
            <span className="text-gray-600">⏱ Timeline: 2-3 weeks</span>
            <span className="text-green-600 font-semibold">
              💰 ROI: +20-25%
            </span>
          </div>
        </div>

        <div className="border-l-4 border-blue-500 pl-6 py-2">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded">
              MEDIUM
            </span>
            <h3 className="font-bold text-gray-900">
              5. Content Marketing Strategy
            </h3>
          </div>
          <p className="text-gray-700 mb-2">
            Publish weekly blog posts targeting local topics, create video
            content
          </p>
          <div className="flex gap-4 text-sm">
            <span className="text-gray-600">⏱ Timeline: Ongoing</span>
            <span className="text-green-600 font-semibold">
              💰 ROI: +10-15%
            </span>
          </div>
        </div>
      </div>
    </div>,

    // Page 6: Revenue Impact
    <div key="revenue" className="bg-white p-12 h-full overflow-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">
        Revenue Impact Projections
      </h2>

      <p className="text-gray-600 mb-8">
        Based on your current score and industry benchmarks, here's the
        potential financial impact:
      </p>

      <div className="grid grid-cols-2 gap-6 mb-8">
        <div className="bg-red-50 p-6 rounded-lg border border-red-200">
          <div className="text-sm font-semibold text-red-800 mb-2">
            CURRENT MONTHLY LOSS
          </div>
          <div className="text-4xl font-bold text-red-600">$8,000</div>
          <p className="text-sm text-red-700 mt-2">
            Estimated revenue lost to better-optimized competitors
          </p>
        </div>

        <div className="bg-green-50 p-6 rounded-lg border border-green-200">
          <div className="text-sm font-semibold text-green-800 mb-2">
            POTENTIAL MONTHLY GAIN
          </div>
          <div className="text-4xl font-bold text-green-600">$12,000</div>
          <p className="text-sm text-green-700 mt-2">
            After implementing priority fixes (90 days)
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-xl border border-blue-200 mb-8">
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          12-Month Revenue Forecast
        </h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-700">Current Annual Revenue (Lost)</span>
            <span className="text-2xl font-bold text-red-600">-$96,000</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-700">
              Potential Annual Revenue (Optimized)
            </span>
            <span className="text-2xl font-bold text-green-600">+$144,000</span>
          </div>
          <div className="border-t-2 border-blue-300 pt-3 mt-3">
            <div className="flex justify-between items-center">
              <span className="font-bold text-gray-900">
                Total Annual Impact
              </span>
              <span className="text-3xl font-bold text-blue-600">$240,000</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg">
        <p className="text-sm text-gray-600">
          <span className="font-semibold">Methodology:</span> Projections based
          on average local search volume, conversion rates in your industry, and
          competitive gap analysis. Actual results may vary.
        </p>
      </div>
    </div>,

    // Page 7: Next Steps
    <div
      key="next"
      className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white p-12 h-full flex flex-col justify-between"
    >
      <div>
        <h2 className="text-4xl font-bold mb-6">
          Ready to Dominate Your Market?
        </h2>

        <p className="text-xl opacity-90 mb-8">
          You've seen the gaps. You know the opportunity. Now it's time to take
          action.
        </p>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 mb-8">
          <h3 className="text-2xl font-bold mb-6">What Happens Next:</h3>

          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="bg-white/20 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">
                1
              </div>
              <div>
                <h4 className="font-semibold mb-1">Free Strategy Call</h4>
                <p className="opacity-90 text-sm">
                  We'll review your specific results and create a custom roadmap
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-white/20 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">
                2
              </div>
              <div>
                <h4 className="font-semibold mb-1">90-Day Game Plan</h4>
                <p className="opacity-90 text-sm">
                  Choose your engagement level: DIY guidance, managed service,
                  or done-for-you
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-white/20 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">
                3
              </div>
              <div>
                <h4 className="font-semibold mb-1">Implementation & Results</h4>
                <p className="opacity-90 text-sm">
                  Watch your visibility, traffic, and revenue grow month over
                  month
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white text-gray-900 rounded-xl p-6 text-center">
          <p className="font-semibold mb-2">📞 Book Your Free Consultation</p>
          <p className="text-2xl font-bold text-blue-600 mb-1">
            (555) 123-4567
          </p>
          <p className="text-sm text-gray-600">hello@localmarketingaudit.com</p>
        </div>
      </div>

      <div className="text-center text-sm opacity-75">
        <p>© 2026 Local Marketing Audit. All rights reserved.</p>
      </div>
    </div>,
  ];

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6 text-blue-600" />
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                Sample Dominance Scorecard Report
              </h3>
              <p className="text-sm text-gray-600">
                Page {currentPage + 1} of {pages.length}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* PDF Content */}
        <div className="flex-1 overflow-hidden bg-gray-100">
          <div className="h-full p-4 md:p-8 overflow-y-auto">
            <div className="max-w-3xl mx-auto bg-white shadow-2xl rounded-lg overflow-hidden">
              <div className="p-8 md:p-12 overflow-y-auto max-h-[600px]">
                {pages[currentPage]}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Controls */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
            disabled={currentPage === 0}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </button>

          <div className="flex gap-2">
            {pages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentPage
                    ? "bg-blue-600"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() =>
              setCurrentPage(Math.min(pages.length - 1, currentPage + 1))
            }
            disabled={currentPage === pages.length - 1}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Download CTA */}
        <div className="px-6 pb-6 bg-gray-50">
          <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all shadow-lg">
            <Download className="w-5 h-5" />
            Get Your Personalized Report (Free)
          </button>
        </div>
      </div>
    </div>
  );
}
