import { useState } from 'react';

export default function Footer() {
	const [email, setEmail] = useState('');
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [submitError, setSubmitError] = useState<string | null>(null);
	const [submitSuccess, setSubmitSuccess] = useState(false);

	const handleNewsletterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setSubmitError(null);
		setSubmitSuccess(false);

		const endpoint = (import.meta.env.VITE_NEWSLETTER_ENDPOINT as string | undefined) ??
			'https://script.google.com/macros/s/AKfycbyYNVpH3Q-X1grLeWYYrU3s3CsCVbq0H6BWZbMEoan__fZ1DEXt-e5j76V_lI5z8Ztz/exec';
		const url = import.meta.env.DEV ? '/api/newsletter' : endpoint;

		const requestId = `${Date.now()}-${Math.random().toString(16).slice(2)}`;

		if (!url) {
			setSubmitError('Missing newsletter endpoint. Set VITE_NEWSLETTER_ENDPOINT in your environment.');
			return;
		}

		setIsSubmitting(true);
		try {
			console.groupCollapsed(`[Newsletter] submit start (${requestId})`);
			console.log('mode', import.meta.env.MODE);
			console.log('dev', import.meta.env.DEV);
			console.log('url', url);
			if (!import.meta.env.DEV) {
				console.log('endpoint', endpoint);
			}

			const res = await fetch(url, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					email,
					page: window.location.href,
					createdAt: new Date().toISOString()
				})
			});

			console.log('status', res.status, res.statusText);
			console.log('response headers', {
				'content-type': res.headers.get('content-type'),
				location: res.headers.get('location'),
			});

			const responseText = await res.text().catch(() => '');
			console.log('response body', responseText);
			if (!res.ok) {
				throw new Error(responseText || `Request failed (${res.status})`);
			}

			setSubmitSuccess(true);
			setEmail('');
		} catch (err) {
			setSubmitError(err instanceof Error ? err.message : 'Failed to submit form');
		} finally {
			console.groupEnd();
			setIsSubmitting(false);
		}
	};

  return (
    <footer className="bg-black text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Left Side - Connect With Us */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-6">
              <img 
                src="/images/home/Spartans_logo.webp" 
                alt="Spartans FC Logo" 
                className="h-12 w-auto"
              />
              <span className="font-black text-2xl">SPARTANS FC</span>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4">Connect With Us</h3>
              <div className="flex space-x-4">
                <a 
                  href="https://www.facebook.com/TucsonPremierLeague/#" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors"
                  aria-label="Facebook"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a 
                  href="/comingsoon" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors"
                  aria-label="Instagram"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right Side - Newsletter */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Subscribe to our Newsletter</h3>
            <p className="text-gray-400 text-sm">
              Sign up to hear from us about games, tryouts, and special events.
            </p>
            <form className="space-y-3" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                placeholder="Email Address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white/40 transition-colors"
              />

              {submitError && (
                <div className="text-sm text-red-300 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
                  {submitError}
                </div>
              )}

              {submitSuccess && (
                <div className="text-sm text-green-300 bg-green-500/10 border border-green-500/20 rounded-lg px-4 py-3">
                  Thanks! You’re subscribed.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Signing up…' : 'Sign up'}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 text-sm mb-2">
            BYLAWS:{' '}
            <a
              href="/bylaws"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-200 hover:underline"
            >
              Spartans Soccer Club Academy
            </a>
          </p>
          <p className="text-gray-400 text-sm">
            Copyright © 2025 Spartans Futbol Club - All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
