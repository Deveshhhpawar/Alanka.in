import { useEffect } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ProductGrid from '@/components/ProductGrid';
import BrandStory from '@/components/BrandStory';
import DesignerFeature from '@/components/DesignerFeature';
import ServicesSection from '@/components/ServicesSection';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';
import JewelryCarousel from '@/components/JewelryCarousel';

const Index = () => {
  // Initialize intersection observer for scroll animations
  useEffect(() => {
    const observeElements = () => {
      const elements = document.querySelectorAll('.fade-up, .fade-in, .scale-entrance');
      
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
            }
          });
        },
        {
          threshold: 0.1,
          rootMargin: '50px 0px',
        }
      );

      elements.forEach((el) => observer.observe(el));
      
      return () => observer.disconnect();
    };

    // Delay to ensure all components are mounted
    const timer = setTimeout(observeElements, 100);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <ProductGrid />
      <JewelryCarousel />
      <BrandStory />
      <DesignerFeature />
      <ServicesSection />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Index;
