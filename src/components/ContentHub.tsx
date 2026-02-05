import { FileText, Download, BookOpen } from 'lucide-react';

const resources = [
  {
    type: 'Checklist',
    icon: FileText,
    title: 'Local SEO Audit Checklist',
    description: 'Complete 47-point checklist to audit your own local presence',
    cta: 'Download Free',
  },
  {
    type: 'Guide',
    icon: BookOpen,
    title: 'Google Business Profile Optimization Guide',
    description: 'Step-by-step guide to maximize your GBP visibility',
    cta: 'Get the Guide',
  },
  {
    type: 'Template',
    icon: Download,
    title: 'Review Response Templates',
    description: '15 proven templates for responding to positive and negative reviews',
    cta: 'Download Templates',
  },
];

const blogPosts = [
  {
    title: '7 Local SEO Mistakes Costing You Customers',
    excerpt: 'Discover the most common errors that keep local businesses invisible—and how to fix them fast.',
    readTime: '5 min read',
    image: 'business strategy meeting',
  },
  {
    title: 'How to Get More Google Reviews (Without Being Pushy)',
    excerpt: 'Ethical, effective strategies to build a 5-star reputation that attracts customers.',
    readTime: '6 min read',
    image: 'customer review feedback',
  },
  {
    title: 'Local Citation Building: The Complete Guide',
    excerpt: 'Everything you need to know about citations and why they matter for local rankings.',
    readTime: '8 min read',
    image: 'local business directory',
  },
];

export function ContentHub() {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Free Resources */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Free Resources
            </h2>
            <p className="text-xl text-gray-600">
              Actionable tools and guides to improve your local marketing
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {resources.map((resource) => {
              const Icon = resource.icon;
              return (
                <div
                  key={resource.title}
                  className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border-2 border-blue-100 hover:border-blue-300 hover:shadow-xl transition-all group"
                >
                  <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <div className="text-xs font-semibold text-blue-600 mb-2 uppercase tracking-wide">
                    {resource.type}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {resource.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6">
                    {resource.description}
                  </p>
                  
                  <button className="text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-2 group-hover:gap-3 transition-all">
                    {resource.cta}
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Blog Section */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Latest Insights
            </h2>
            <p className="text-xl text-gray-600">
              Expert tips and strategies for local business growth
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article
                key={post.title}
                className="bg-white border-2 border-gray-100 rounded-2xl overflow-hidden hover:border-blue-200 hover:shadow-xl transition-all group cursor-pointer"
              >
                <div className="h-48 bg-gray-200 overflow-hidden">
                  <img
                    src={`https://images.unsplash.com/photo-${
                      index === 0 ? '1552664730-d307ca884978' : 
                      index === 1 ? '1556742502-ec7c0e9f34b1' : 
                      '1557804506-669a67965ba0'
                    }?w=600&h=400&fit=crop`}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div className="p-6">
                  <div className="text-sm text-blue-600 font-semibold mb-3">
                    {post.readTime}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4">
                    {post.excerpt}
                  </p>
                  
                  <button className="text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-2">
                    Read More →
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-gray-100 text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-all">
              View All Articles
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
