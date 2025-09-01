import { useEffect, useRef, useState } from 'react';
import designerImage from '@/assets/designer-feature.jpg';

const DesignerFeature = () => {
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
    <section ref={sectionRef} className="py-16 md:py-24 bg-secondary text-secondary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className={`relative scale-entrance ${isVisible ? 'in-view' : ''}`}>
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={designerImage}
                alt="Featured designer creating jewelry"
                className="w-full h-96 lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/50 to-transparent"></div>
            </div>
            
            {/* Floating Badge */}
            <div className={`absolute -bottom-6 -right-6 bg-primary text-secondary px-6 py-4 rounded-full shadow-gold fade-up stagger-1 ${isVisible ? 'in-view' : ''}`}>
              <span className="font-heading font-semibold">Master Craftsman</span>
            </div>
          </div>

          {/* Content */}
          <div className={`fade-up ${isVisible ? 'in-view' : ''}`}>
            <div className="mb-6">
              <span className="text-primary font-body font-medium tracking-wider uppercase">
                Featured Designer
              </span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-8 leading-tight">
              ALANKAA.IN X
              <span className="block text-primary">BROOKE GREGSON</span>
            </h2>
            
            <div className={`space-y-6 fade-up stagger-1 ${isVisible ? 'in-view' : ''}`}>
              <p className="text-lg text-secondary-foreground/80 font-body leading-relaxed">
                Discover our exclusive collaboration with renowned designer Brooke Gregson, 
                featuring unique pieces that blend traditional craftsmanship with contemporary innovation.
              </p>
              
              <p className="text-lg text-secondary-foreground/80 font-body leading-relaxed">
                Each piece in this limited collection showcases the perfect harmony between 
                artistic vision and exceptional quality, creating jewelry that transcends time.
              </p>
            </div>

            <div className={`mt-8 fade-up stagger-2 ${isVisible ? 'in-view' : ''}`}>
              <button className="text-primary hover:text-primary-glow font-body font-medium underline-offset-4 hover:underline transition-colors duration-300">
                Discover Collection →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignerFeature;