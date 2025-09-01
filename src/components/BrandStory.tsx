import { useEffect, useRef, useState } from 'react';

const BrandStory = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 md:py-24 bg-gradient-pearl">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className={`fade-up ${isVisible ? 'in-view' : ''}`}>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-secondary mb-8 leading-tight">
              Jewelry is more than just an accessory.
              <span className="block text-primary mt-2">It's an expression.</span>
            </h2>
            
            <div className={`space-y-6 fade-up stagger-1 ${isVisible ? 'in-view' : ''}`}>
              <p className="text-lg text-secondary/80 font-body leading-relaxed">
                That's the reason why each piece in our collection is thoughtfully curated and expertly crafted using only the highest quality materials.
              </p>
              
              <p className="text-lg text-secondary/80 font-body leading-relaxed">
                Every design tells a story of timeless beauty, modern sophistication, and the artistry that goes into creating something truly exceptional.
              </p>
            </div>

            <div className={`mt-8 fade-up stagger-2 ${isVisible ? 'in-view' : ''}`}>
              <button className="text-secondary hover:text-primary font-body font-medium underline-offset-4 hover:underline transition-colors duration-300">
                Learn More About Our Craft →
              </button>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className={`relative scale-entrance stagger-1 ${isVisible ? 'in-view' : ''}`}>
            <div className="relative">
              {/* Geometric Shapes */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl"></div>
              
              {/* Content Box */}
              <div className="relative bg-background/80 backdrop-blur-sm rounded-2xl p-8 shadow-soft border border-border/50">
                <div className="text-center space-y-6">
                  <div className="w-16 h-16 bg-gradient-gold rounded-full mx-auto flex items-center justify-center">
                    <span className="text-2xl text-secondary">✨</span>
                  </div>
                  
                  <h3 className="text-xl font-heading font-semibold text-secondary">
                    Timeless Beauty
                  </h3>
                  
                  <p className="text-secondary/70 font-body leading-relaxed">
                    Each piece in our collection is designed to be treasured for generations, 
                    combining classic elegance with contemporary style.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;