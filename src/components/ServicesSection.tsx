import { useEffect, useRef, useState } from 'react';
import { Gift, Truck, Package } from 'lucide-react';

const services = [
  {
    icon: Gift,
    title: 'Gift Wrapping',
    description: 'Complimentary premium gift wrapping for all purchases',
    detail: 'Every piece comes beautifully packaged in our signature luxury boxes'
  },
  {
    icon: Truck,
    title: 'Shipping & Return',
    description: 'Complimentary shipping on orders over $500',
    detail: '30-day return policy with white-glove service'
  },
  {
    icon: Package,
    title: 'Jewelry Packaging',
    description: 'Signature luxury packaging for every order',
    detail: 'Elegant presentation boxes that enhance the unboxing experience'
  }
];

 const ServicesSection = () => {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleItems(prev => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.2, rootMargin: '50px' }
    );

    const elements = document.querySelectorAll('[data-service]');
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-secondary mb-6 fade-up in-view">
            Luxury Services
          </h2>
          <p className="text-lg text-secondary/70 max-w-2xl mx-auto font-body fade-up in-view stagger-1">
            Experience unparalleled service that matches the quality of our jewelry collection.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                data-service
                data-index={index}
                className={`text-center group fade-up stagger-${index + 1} ${
                  visibleItems.has(index) ? 'in-view' : ''
                }`}
              >
                {/* Icon */}
                <div className="w-16 h-16 bg-gradient-gold rounded-full mx-auto mb-6 flex items-center justify-center group-hover:shadow-gold transition-shadow duration-300">
                  <Icon className="w-8 h-8 text-secondary" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-heading font-semibold text-secondary mb-3 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-secondary/80 font-body mb-4 leading-relaxed">
                  {service.description}
                </p>
                
                <p className="text-sm text-secondary/60 font-body">
                  {service.detail}
                </p>

                {/* Learn More Link */}
                <div className="mt-4">
                  <button className="text-primary hover:text-primary-glow font-body font-medium text-sm underline-offset-4 hover:underline transition-colors duration-300 opacity-0 group-hover:opacity-100">
                    Learn More
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;