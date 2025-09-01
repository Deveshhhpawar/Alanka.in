import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-jewelry.jpg';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  // Framer Motion scroll hooks
  const { scrollY } = useScroll();
  const bgScale = useTransform(scrollY, [0, 300], [1, 0.85]);
  const bgOpacity = useTransform(scrollY, [0, 300], [1, 0.3]);

  // Parallax for heading + paragraph
  const headingY = useTransform(scrollY, [0, 300], [0, -50]);
  const paraY = useTransform(scrollY, [0, 300], [0, -30]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Zoom + Fade */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ y: 100, opacity: 0 }}
        animate={isVisible ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1, ease: 'easeOut' }}
        style={{ scale: bgScale, opacity: bgOpacity }}
      >
        <img
          src={heroImage}
          alt="Luxury jewelry collection"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/30"></div>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Heading with parallax */}
       <motion.h1
          initial={{ y: 60, opacity: 0, scale: 0.95 }}
          animate={isVisible ? { y: 0, opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          style={{ y: headingY }}
          className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-secondary mb-6 leading-tight"
        >
          Timeless
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
            className="block text-primary shimmer"
          >
            Elegance
          </motion.span>
        </motion.h1>

        {/* Paragraph with parallax */}
        <motion.div
  initial={{ y: 60, opacity: 0 }}
  animate={isVisible ? { y: 0, opacity: 1 } : {}}
  transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
  style={{ y: paraY }}
>
  <p className="text-lg md:text-xl text-secondary/80 mb-8 max-w-2xl mx-auto font-body leading-relaxed">
    Discover our curated collection of luxury jewelry. Each piece is thoughtfully designed 
    and expertly crafted using the highest quality materials.
  </p>
</motion.div>

        {/* Buttons with staggered animation */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ y: 60, opacity: 0 }}
          animate={isVisible ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.6 }}
        >
          <Button variant="luxury" size="xl" className="group">
            <span className="relative">Explore Collection</span>
          </Button>
          <Button variant="hero" size="xl">
            Watch Our Story
          </Button>
        </motion.div>

        {/* Scroll Indicator with fade-in */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut', delay: 1 }}
        >
          <div className="w-6 h-10 border-2 border-secondary/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-secondary/50 rounded-full mt-2 animate-bounce"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
