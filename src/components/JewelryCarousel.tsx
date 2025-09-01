import { useRef } from "react";
import { motion, useAnimationFrame } from "framer-motion";
import ringImage from "@/assets/ring-category.jpg";
import earringsImage from "@/assets/earrings-category.jpg";
import necklaceImage from "@/assets/necklace-category.jpg";
import braceletImage from "@/assets/bracelet-category.jpg";

const products = [
  { id: "1", name: "Diamond Ring", image: ringImage },
  { id: "2", name: "Gold Necklace", image: necklaceImage },
  { id: "3", name: "Luxury Earrings", image: earringsImage },
  { id: "4", name: "Diamond Bracelet", image: braceletImage },
  // Duplicate for seamless loop
  { id: "5", name: "Diamond Ring", image: ringImage },
  { id: "6", name: "Gold Necklace", image: necklaceImage },
  { id: "7", name: "Luxury Earrings", image: earringsImage },
  { id: "8", name: "Diamond Bracelet", image: braceletImage },
];

const CARD_WIDTH = 250;
const GAP = 32; // px
const TOTAL_WIDTH = (CARD_WIDTH + GAP) * products.length;

const JewelryCarousel = () => {
  const xLeft = useRef(0);
  const xRight = useRef(0);
  const containerLeftRef = useRef<HTMLDivElement>(null);
  const containerRightRef = useRef<HTMLDivElement>(null);

  // Left-moving row
  useAnimationFrame((t, delta) => {
    xLeft.current -= delta * 0.08;
    if (xLeft.current <= -TOTAL_WIDTH / 2) {
      xLeft.current = 0;
    }
    if (containerLeftRef.current) {
      containerLeftRef.current.style.transform = `translateX(${xLeft.current}px)`;
    }
  });

  // Right-moving row
  useAnimationFrame((t, delta) => {
    xRight.current += delta * 0.08;
    if (xRight.current >= 0) {
      xRight.current = -TOTAL_WIDTH / 2;
    }
    if (containerRightRef.current) {
      containerRightRef.current.style.transform = `translateX(${xRight.current}px)`;
    }
  });

  return (
    <section className="py-16 md:py-24 bg-background">
      <h2 className="text-3xl md:text-5xl font-heading font-bold text-secondary text-center mb-12">
        Our Signature Pieces
      </h2>
      <div className="overflow-hidden w-full">
        {/* Row 1: moves left */}
        <div
          ref={containerLeftRef}
          className="flex"
          style={{
            width: TOTAL_WIDTH,
            willChange: "transform",
          }}
        >
          {products.map((product, idx) => (
            <motion.div
              key={"left-" + product.id + "-" + idx}
              className="bg-white rounded-xl shadow-luxury mx-4 flex-shrink-0"
              style={{
                width: CARD_WIDTH,
                height: 320,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
              whileHover={{
                scale: 1.06,
                boxShadow: "0 20px 40px -12px rgba(220, 180, 80, 0.15)",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="w-full h-48 rounded-t-xl overflow-hidden flex items-center justify-center bg-background">
                <img
                  src={product.image}
                  alt={product.name}
                  className="object-cover w-full h-full transition-transform duration-500"
                  draggable={false}
                  style={{ pointerEvents: "none", userSelect: "none" }}
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-lg font-heading font-semibold text-secondary mb-1">
                  {product.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
        {/* Row 2: moves right */}
        <div
          ref={containerRightRef}
          className="flex mt-8"
          style={{
            width: TOTAL_WIDTH,
            willChange: "transform",
          }}
        >
          {products.map((product, idx) => (
            <motion.div
              key={"right-" + product.id + "-" + idx}
              className="bg-white rounded-xl shadow-luxury mx-4 flex-shrink-0"
              style={{
                width: CARD_WIDTH,
                height: 320,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
              whileHover={{
                scale: 1.06,
                boxShadow: "0 20px 40px -12px rgba(220, 180, 80, 0.15)",
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div className="w-full h-48 rounded-t-xl overflow-hidden flex items-center justify-center bg-background">
                <img
                  src={product.image}
                  alt={product.name}
                  className="object-cover w-full h-full transition-transform duration-500"
                  draggable={false}
                  style={{ pointerEvents: "none", userSelect: "none" }}
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-lg font-heading font-semibold text-secondary mb-1">
                  {product.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JewelryCarousel;