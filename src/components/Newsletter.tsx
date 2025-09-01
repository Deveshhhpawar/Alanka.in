import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Newsletter = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState('');
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-secondary text-secondary-foreground relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-2xl"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Content */}
        <div className={`fade-up ${isVisible ? 'in-view' : ''}`}>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6 leading-tight">
            Subscribe to our
            <span className="block text-primary shimmer">Newsletter</span>
          </h2>
        </div>

        <div className={`fade-up stagger-1 ${isVisible ? 'in-view' : ''}`}>
          <p className="text-lg text-secondary-foreground/80 mb-8 max-w-2xl mx-auto font-body leading-relaxed">
            Stay informed about our latest collections, exclusive events, and special offers. 
            Be the first to discover new arrivals and limited-edition pieces.
          </p>
        </div>

        {/* Newsletter Form */}
        <div className={`scale-entrance stagger-2 ${isVisible ? 'in-view' : ''}`}>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <Input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 bg-background/10 border-border/30 text-secondary-foreground placeholder:text-secondary-foreground/50 focus:border-primary focus:ring-primary"
            />
            <Button type="submit" variant="luxury" size="lg" className="shimmer">
              Subscribe
            </Button>
          </form>
        </div>

        {/* Trust Indicators */}
        <div className={`mt-8 fade-up stagger-3 ${isVisible ? 'in-view' : ''}`}>
          <p className="text-sm text-secondary-foreground/60 font-body">
            Join over 10,000 jewelry enthusiasts • No spam, unsubscribe anytime
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;