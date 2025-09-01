import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import ringImage from '@/assets/ring-category.jpg';
import earringsImage from '@/assets/earrings-category.jpg';
import necklaceImage from '@/assets/necklace-category.jpg';
import braceletImage from '@/assets/bracelet-category.jpg';

interface Product {
  id: string;
  name: string;
  image: string;
  category: string;
}

const products: Product[] = [
  { id: '1', name: 'Diamond Rings', image: ringImage, category: 'Rings' },
  { id: '2', name: 'Luxury Earrings', image: earringsImage, category: 'Earrings' },
  { id: '3', name: 'Gold Necklaces', image: necklaceImage, category: 'Necklaces' },
  { id: '4', name: 'Diamond Bracelets', image: braceletImage, category: 'Bracelets' },
];

const ProductGrid = () => {
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleItems(prev => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    const elements = document.querySelectorAll('[data-animate="product"]');
    elements.forEach((el) => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-secondary mb-6 fade-up in-view">
            Our Collections
          </h2>
          <p className="text-lg text-secondary/70 max-w-2xl mx-auto font-body fade-up in-view stagger-1">
            Explore our signature collections, each piece meticulously crafted to embody timeless beauty and modern sophistication.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              id={`product-${product.id}`}
              data-animate="product"
              initial={{ scale: 0.85, opacity: 0, rotateY: 30 }}
              animate={
                visibleItems.has(`product-${product.id}`)
                  ? { scale: 1, opacity: 1, rotateY: 0 }
                  : { scale: 0.85, opacity: 0, rotateY: 30 }
              }
              transition={{ duration: 0.6, delay: index * 0.12, type: 'spring' }}
              className="group cursor-pointer"
              style={{ perspective: 1000 }} // for 3D effect
            >
              {/* Product Image */}
              <div className="relative overflow-hidden rounded-lg mb-6 aspect-square">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/10 transition-colors duration-300"></div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-background/95 backdrop-blur-sm px-6 py-3 rounded-full shadow-luxury">
                    <span className="text-secondary font-medium font-body">Shop Now</span>
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="text-center">
                <h3 className="text-xl font-heading font-semibold text-secondary mb-2 group-hover:text-primary transition-colors duration-300">
                  {product.name}
                </h3>
                <p className="text-secondary/60 font-body">{product.category}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="text-secondary hover:text-primary font-body font-medium underline-offset-4 hover:underline transition-colors duration-300 fade-up in-view stagger-5">
            View All Collections →
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;