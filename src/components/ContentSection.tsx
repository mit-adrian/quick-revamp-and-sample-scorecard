import { FileText, Download, BookOpen, Video } from "lucide-react";

export function ContentSection() {
  const resources = [
    {
      icon: FileText,
      title: "Local SEO Audit Checklist",
      description: "Step-by-step checklist to audit your own local presence",
      type: "PDF Download",
      cta: "Download Free",
    },
    {
      icon: BookOpen,
      title: "Ultimate Guide to Google Business Profile",
      description: "Everything you need to know to optimize your GBP",
      type: "Free Guide",
      cta: "Read Now",
    },
    {
      icon: Video,
      title: "How to Get More Google Reviews",
      description: "Proven strategies to grow your review count ethically",
      type: "Video Tutorial",
      cta: "Watch Free",
    },
    {
      icon: Download,
      title: "Local Citation Sources List",
      description: "Top 50 directories that impact your local rankings",
      type: "Spreadsheet",
      cta: "Get List",
    },
  ];

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Free Resources to Boost Your Local Presence
          </h2>
          <p className="text-xl text-gray-600">
            Expert guides and tools to help you succeed
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {resources.map((resource, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 border-2 border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all group"
            >
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors">
                  <resource.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <div className="flex-1">
                  <div className="text-sm text-blue-600 font-semibold mb-1">
                    {resource.type}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {resource.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{resource.description}</p>
                  <button className="text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-2">
                    {resource.cta}
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Blog preview section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Latest Articles
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "10 Local SEO Mistakes That Are Costing You Customers",
                excerpt:
                  "Avoid these common pitfalls that keep local businesses from ranking...",
                readTime: "5 min read",
              },
              {
                title: "How to Respond to Negative Reviews (With Templates)",
                excerpt:
                  "Turn unhappy customers into loyal fans with these proven response strategies...",
                readTime: "7 min read",
              },
              {
                title: "Google Business Profile Updates for 2026",
                excerpt:
                  "Stay ahead of the curve with these latest GBP features and algorithm changes...",
                readTime: "6 min read",
              },
            ].map((article, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg border-2 border-gray-200 p-6 hover:border-blue-500 hover:shadow-lg transition-all"
              >
                <div className="h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg mb-4"></div>
                <div className="text-sm text-gray-500 mb-2">
                  {article.readTime}
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">
                  {article.title}
                </h4>
                <p className="text-gray-600 mb-4 text-sm">{article.excerpt}</p>
                <button className="text-blue-600 font-semibold hover:text-blue-700">
                  Read More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
