import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Product cards scroll animation
      gsap.utils.toArray('.product-card').forEach((card: any, index) => {
        gsap.from(card, {
          opacity: 0,
          y: 50,
          duration: 0.8,
          delay: index * 0.2,
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            toggleActions: 'play none none none',
          },
        });
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, easing: 'easeOut' },
    },
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background Image - Full Width */}
        <div className="absolute inset-0">
          <img
            src="/img/background.png"
            alt="Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 w-full h-full flex items-center justify-center px-4 sm:px-6">
          <motion.div
            className="text-center max-w-4xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <p className="text-xs sm:text-sm md:text-base tracking-widest font-bold text-white/80 mb-3 sm:mb-4">
              OUT NOW
            </p>
            <h2 
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-widest text-white mb-6 sm:mb-8 leading-tight drop-shadow-lg" 
              style={{ textShadow: '0 4px 20px rgba(0,0,0,0.8)' }}
            >
              NEW<br />COLLECTION
            </h2>
            <Link
              to="/collection"
              className="inline-flex items-center justify-center gap-2 sm:gap-3 bg-accent hover:bg-accent/90 text-background px-6 sm:px-8 py-3 sm:py-4 text-xs sm:text-sm font-bold tracking-wider transition-all duration-300 transform hover:scale-105 rounded-full"
            >
              SHOP NOW
              <ArrowRight size={16} className="sm:w-5 sm:h-5" />
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator - Hidden on mobile */}
        <motion.div
          className="hidden sm:block absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
            <motion.div
              className="w-1 h-2 bg-white rounded-full"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Featured Collection Preview */}
      <section ref={productsRef} className="py-12 sm:py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-8 sm:mb-12 md:mb-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-widest mb-3 sm:mb-4 text-black"
              variants={itemVariants}
            >
              NEW ARRIVALS
            </motion.h2>
            <motion.p
              className="text-gray-600 tracking-wider text-sm sm:text-base"
              variants={itemVariants}
            >
              DISCOVER THE LATEST COLLECTION
            </motion.p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[1, 2, 3].map((item) => (
              <motion.div
                key={item}
                className="product-card group relative aspect-[3/4] bg-gray-100 overflow-hidden cursor-pointer"
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
              >
                {/* Product Image */}
                <img
                  src="/img/background.png"
                  alt={`Product ${item}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <motion.div
                  className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  initial={{ y: 20 }}
                  whileHover={{ y: 0 }}
                >
                  <h3 className="text-white font-semibold tracking-wide mb-2 text-base sm:text-lg">
                    DESERT ELEGANCE {item}
                  </h3>
                  <p className="text-gray-100 font-bold tracking-wider mb-3 text-sm sm:text-base">
                    $299.00
                  </p>
                  <motion.button
                    className="bg-accent text-background px-3 sm:px-4 py-2 text-xs font-semibold tracking-wider"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    VIEW PRODUCT
                  </motion.button>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="text-center mt-8 sm:mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link
              to="/collection"
              className="inline-flex items-center gap-2 sm:gap-3 text-gray-800 hover:text-black transition-colors tracking-wider font-semibold group text-sm sm:text-base"
            >
              VIEW ALL COLLECTION
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-gradient-to-br from-gray-100 via-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          <motion.div
            className="aspect-square bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden rounded-lg order-2 lg:order-1"
            ref={brandRef}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            viewport={{ once: true, margin: '-100px' }}
            style={{ willChange: 'transform, opacity' }}
          >
            <img
              src="/img/background.png"
              alt="Brand - The Art of Desert Luxury"
              className={`w-full h-full object-cover transition-transform duration-500 ${imageLoaded ? 'hover:scale-105' : 'scale-100'}`}
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
              onError={(e) => {
                console.error('Image failed to load:', e);
                setImageLoaded(true);
              }}
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4 sm:space-y-6 order-1 lg:order-2 text-center lg:text-left"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-widest mb-4 sm:mb-6 text-black">
              THE ART OF
              <br />
              <span className="text-gray-700">DESERT LUXURY</span>
            </h2>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base md:text-lg">
              Inspired by the timeless elegance of Middle Eastern aesthetics, Lucius Studios
              represents the pinnacle of modern luxury fashion. Each piece is meticulously crafted
              to embody sophistication, quality, and the spirit of cinematic elegance.
            </p>
            <div className="space-y-2 sm:space-y-3 pt-2 sm:pt-4 flex flex-col items-center lg:items-start">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                <span className="text-black font-semibold tracking-wider text-sm sm:text-base">
                  Premium Quality
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                <span className="text-black font-semibold tracking-wider text-sm sm:text-base">
                  Sustainable Practices
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                <span className="text-black font-semibold tracking-wider text-sm sm:text-base">
                  Timeless Design
                </span>
              </div>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="pt-2 sm:pt-4 flex justify-center lg:justify-start"
            >
              <Link
                to="/about"
                className="inline-flex items-center gap-2 sm:gap-3 bg-black text-white px-6 sm:px-8 py-3 sm:py-4 text-xs sm:text-sm font-semibold tracking-wider hover:bg-gray-800 transition-all duration-300 group"
              >
                LEARN MORE
                <ArrowRight
                  size={16}
                  className="sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
