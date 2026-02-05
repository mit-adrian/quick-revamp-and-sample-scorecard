import { useState, useEffect } from 'react';
import { X, Gift } from 'lucide-react';

export function ExitIntentPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState('');

  useEffect(() => {
    let timeoutId: number;
    
    const handleMouseLeave = (e: MouseEvent) => {
      // Only trigger if mouse is leaving from top of viewport
      if (e.clientY <= 0 && !isVisible) {
        timeoutId = window.setTimeout(() => {
          setIsVisible(true);
        }, 100);
      }
    };

    // Show after 30 seconds as fallback
    const fallbackTimeout = window.setTimeout(() => {
      if (!isVisible) {
        setIsVisible(true);
      }
    }, 30000);

    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      clearTimeout(timeoutId);
      clearTimeout(fallbackTimeout);
    };
  }, [isVisible]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle email submission
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-lg w-full p-8 relative shadow-2xl animate-in zoom-in-95 duration-300">
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Gift className="w-8 h-8 text-white" />
          </div>
          
          <h3 className="text-3xl font-bold text-gray-900 mb-3">
            Wait! Before You Go...
          </h3>
          
          <p className="text-lg text-gray-600">
            Get our <span className="font-bold text-blue-600">FREE Local SEO Checklist</span>
            <br />
            <span className="text-sm">47 actionable steps to boost your local visibility</span>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            required
          />
          
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl"
          >
            Send Me the Checklist
          </button>
        </form>

        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500">
            🔒 We respect your privacy. Unsubscribe anytime.
          </p>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="grid grid-cols-3 gap-4 text-center text-sm">
            <div>
              <div className="font-bold text-gray-900">2,500+</div>
              <div className="text-gray-600">Downloads</div>
            </div>
            <div>
              <div className="font-bold text-gray-900">4.9/5</div>
              <div className="text-gray-600">Rating</div>
            </div>
            <div>
              <div className="font-bold text-gray-900">Free</div>
              <div className="text-gray-600">Forever</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
