import { useState } from 'react';
import { copy, cta, typography } from '../../utils/constants';
import Button from '../common/Button';

const NewsletterSignup = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const validateEmail = email => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = e => {
    e.preventDefault();
    setError('');

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setSubscribed(true);
    // Here you would typically make an API call to subscribe the email
  };

  return (
    <section className="py-16 md:py-24 bg-tertiary">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className={`${typography.h2} text-text-primary mb-4`}>
            {copy.newsletter.headline}
          </h2>
          <p className={`${typography.body} text-text-secondary mb-8`}>
            {copy.newsletter.subheadline}
          </p>

          {subscribed ? (
            <div className="bg-accent/10 border border-accent rounded-lg p-6">
              <svg
                className="w-12 h-12 text-accent mx-auto mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="text-text-primary text-lg font-semibold mb-2">
                Thanks for subscribing!
              </p>
              <p className="text-text-secondary">
                We'll send you the latest drops and restocks.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-4"
            >
              <div className="flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-6 py-3 bg-secondary border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200"
                />
                {error && (
                  <p className="text-red-400 text-sm mt-2 text-left">{error}</p>
                )}
              </div>
              <Button type="submit" size="lg" variant="primary">
                {cta.newsletter}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default NewsletterSignup;
