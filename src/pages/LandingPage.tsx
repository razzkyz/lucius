import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function LandingPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animations
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from(titleRef.current, {
        opacity: 0,
        y: 100,
        duration: 1.2,
        stagger: 0.2,
      })
        .from(
          subtitleRef.current,
          {
            opacity: 0,
            y: 50,
            duration: 1,
          },
          '-=0.5'
        )
        .from(
          ctaRef.current,
          {
            opacity: 0,
            y: 30,
            duration: 0.8,
          },
          '-=0.3'
        );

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

      // Brand section animation
      gsap.from(brandRef.current, {
        opacity: 0,
        x: -50,
        duration: 1,
        scrollTrigger: {
          trigger: brandRef.current,
          start: 'top center',
          toggleActions: 'play none none none',
        },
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
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0 bg-fixed">
          <img
            src="/img/background.png"
            alt="Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto space-y-8">
          <motion.div
            ref={titleRef}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-center gap-2 text-accent">
              <Sparkles size={16} />
              <p className="text-sm tracking-widest font-semibold">LUXURY FASHION BRAND</p>
              <Sparkles size={16} />
            </div>
            <h1 className="text-6xl md:text-7xl font-bold tracking-widest cinematic-text luxury-gradient">
              LUCIUS STUDIOS
            </h1>
            <p
              ref={subtitleRef}
              className="text-lg md:text-xl text-muted tracking-wider"
            >
              Experience the pinnacle of contemporary desert-inspired luxury fashion
            </p>
          </motion.div>

          <motion.div
            ref={ctaRef}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Link
              to="/collection"
              className="group bg-accent text-background px-8 py-4 text-sm font-semibold tracking-wider hover:bg-accent/90 transition-all duration-300 flex items-center justify-center gap-3"
            >
              EXPLORE COLLECTION
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <Link
              to="/about"
              className="border border-accent/50 text-text px-8 py-4 text-sm font-semibold tracking-wider hover:border-accent hover:bg-accent/5 transition-all duration-300"
            >
              OUR STORY
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-black rounded-full flex items-start justify-center p-2">
            <motion.div
              className="w-1 h-2 bg-black rounded-full"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Featured Collection Preview */}
      <section ref={productsRef} className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-4xl md:text-6xl font-bold tracking-widest mb-4 text-black"
              variants={itemVariants}
            >
              NEW ARRIVALS
            </motion.h2>
            <motion.p
              className="text-gray-600 tracking-wider"
              variants={itemVariants}
            >
              DISCOVER THE LATEST COLLECTION
            </motion.p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <motion.div
                  className="absolute bottom-6 left-6 right-6 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  initial={{ y: 20 }}
                  whileHover={{ y: 0 }}
                >
                  <h3 className="text-white font-semibold tracking-wide mb-2 text-lg">
                    DESERT ELEGANCE {item}
                  </h3>
                  <p className="text-gray-100 font-bold tracking-wider mb-3">$299.00</p>
                  <motion.button
                    className="bg-accent text-background px-4 py-2 text-xs font-semibold tracking-wider"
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
            className="text-center mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link
              to="/collection"
              className="inline-flex items-center gap-3 text-gray-800 hover:text-black transition-colors tracking-wider font-semibold group"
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
      <section className="py-24 px-6 bg-gradient-to-br from-gray-100 via-white to-gray-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            className="aspect-square bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden"
            ref={brandRef}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <img
              src="/img/background.png"
              alt="Brand"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-widest mb-6 text-black">
              THE ART OF
              <br />
              <span className="text-gray-700">DESERT LUXURY</span>
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              Inspired by the timeless elegance of Middle Eastern aesthetics, Lucius Studios
              represents the pinnacle of modern luxury fashion. Each piece is meticulously crafted
              to embody sophistication, quality, and the spirit of cinematic elegance.
            </p>
            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-3">
                <Sparkles className="text-accent" size={20} />
                <span className="text-black font-semibold tracking-wider">Premium Quality</span>
              </div>
              <div className="flex items-center gap-3">
                <Sparkles className="text-accent" size={20} />
                <span className="text-black font-semibold tracking-wider">Sustainable Practices</span>
              </div>
              <div className="flex items-center gap-3">
                <Sparkles className="text-accent" size={20} />
                <span className="text-black font-semibold tracking-wider">Timeless Design</span>
              </div>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="pt-4"
            >
              <Link
                to="/about"
                className="inline-flex items-center gap-3 bg-black text-white px-8 py-4 text-sm font-semibold tracking-wider hover:bg-gray-800 transition-all duration-300 group"
              >
                LEARN MORE
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
