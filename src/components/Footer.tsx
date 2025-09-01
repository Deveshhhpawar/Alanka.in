import { useEffect, useRef, useState } from 'react';
import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const footerLinks = {
    'Collections': ['Rings', 'Necklaces', 'Earrings', 'Bracelets', 'New Arrivals'],
    'Customer Care': ['Contact Us', 'Size Guide', 'Care Instructions', 'Returns', 'Shipping'],
    'About': ['Our Story', 'Craftsmanship', 'Sustainability', 'Press', 'Careers']
  };

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'YouTube' }
  ];

  return (
    <footer ref={sectionRef} className="bg-background py-16 border-t border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className={`lg:col-span-2 fade-up ${isVisible ? 'in-view' : ''}`}>
            <h3 className="text-2xl font-heading font-bold text-secondary mb-4">
              ALANKAA.IN JEWELRY
            </h3>
            <p className="text-secondary/70 font-body leading-relaxed mb-6 max-w-md">
              Discover timeless elegance with our curated collection of luxury jewelry. 
              Each piece tells a story of exceptional craftsmanship and enduring beauty.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className={`w-10 h-10 bg-muted hover:bg-primary rounded-full flex items-center justify-center transition-colors duration-300 group fade-up stagger-${index + 1} ${isVisible ? 'in-view' : ''}`}
                  >
                    <Icon className="w-5 h-5 text-secondary group-hover:text-secondary" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <div key={category} className={`fade-up stagger-${categoryIndex + 2} ${isVisible ? 'in-view' : ''}`}>
              <h4 className="text-lg font-heading font-semibold text-secondary mb-4">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link, linkIndex) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase().replace(' ', '-')}`}
                      className={`text-secondary/70 hover:text-primary font-body transition-colors duration-300 fade-up stagger-${linkIndex + 1} ${isVisible ? 'in-view' : ''}`}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Footer */}
        <div className={`border-t border-border/30 pt-8 fade-up stagger-5 ${isVisible ? 'in-view' : ''}`}>
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-secondary/60 font-body text-sm">
              © 2024 ALANKAA.IN Jewelry. All rights reserved.
            </p>
            
            <div className="flex space-x-6">
              <a href="#privacy" className="text-secondary/60 hover:text-primary font-body text-sm transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#terms" className="text-secondary/60 hover:text-primary font-body text-sm transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#cookies" className="text-secondary/60 hover:text-primary font-body text-sm transition-colors duration-300">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;