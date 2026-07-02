import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function AboutPage() {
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
      transition: { duration: 0.6, easing: 'easeOut' },
    },
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-20 pb-24 px-6 flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-50 min-h-screen">
        <motion.div
          className="relative z-10 text-center px-6 max-w-5xl mx-auto space-y-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-2 text-accent">
            <Sparkles size={20} />
            <p className="text-sm tracking-widest font-semibold">OUR STORY</p>
            <Sparkles size={20} />
          </div>

          <h1 className="text-6xl md:text-7xl font-bold tracking-widest mb-6 text-black leading-tight">
            ABOUT
            <br />
            <span className="text-gray-700">LUCIUS STUDIOS</span>
          </h1>

          <p className="text-xl text-gray-600 tracking-wider max-w-3xl mx-auto">
            DISCOVER THE STORY BEHIND THE LUXURY
          </p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="pt-6"
          >
            <p className="text-lg text-gray-500 tracking-wide">
              Est. 2024
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div className="space-y-8" variants={itemVariants}>
              <h2 className="text-5xl md:text-6xl font-bold tracking-widest text-black leading-tight">
                OUR
                <br />
                <span className="text-gray-700">HERITAGE</span>
              </h2>

              <div className="space-y-6">
                <p className="text-lg text-gray-600 leading-relaxed">
                  Founded in 2024, Lucius Studios emerged from a vision to redefine luxury fashion through the lens of Middle Eastern aesthetics. Our journey began with a simple question: What if timeless elegance could meet modern cinema?
                </p>

                <p className="text-lg text-gray-600 leading-relaxed">
                  Each piece in our collection tells a story of craftsmanship, attention to detail, and the pursuit of perfection. We believe that true luxury lies not in excess, but in the perfect balance of tradition and innovation.
                </p>

                <p className="text-lg text-gray-600 leading-relaxed">
                  Our designs are inspired by the vast landscapes of the desert, the intricate patterns of traditional architecture, and the warmth of Middle Eastern hospitality. These elements come together to create something uniquely ours.
                </p>
              </div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/collection"
                  className="inline-flex items-center gap-3 bg-black text-white px-8 py-4 text-sm font-semibold tracking-wider hover:bg-gray-800 transition-all duration-300 group"
                >
                  EXPLORE COLLECTION
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              className="relative"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              <div className="aspect-square bg-gray-200 rounded-xl overflow-hidden shadow-2xl">
                <img
                  src="/img/background.png"
                  alt="About Lucius Studios"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-32 px-6 bg-gradient-to-br from-gray-100 via-gray-50 to-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-20"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-5xl md:text-6xl font-bold tracking-widest mb-6 text-black"
              variants={itemVariants}
            >
              OUR VALUES
            </motion.h2>
            <motion.p
              className="text-xl text-gray-600 tracking-wider"
              variants={itemVariants}
            >
              WHAT DRIVES US FORWARD
            </motion.p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                number: '01',
                title: 'CRAFTSMANSHIP',
                description: 'Every stitch, every detail, every finish is executed with precision and care.',
              },
              {
                number: '02',
                title: 'INNOVATION',
                description: 'Blending traditional techniques with modern design and technology.',
              },
              {
                number: '03',
                title: 'EXCELLENCE',
                description: 'Never compromising on quality, always delivering the finest luxury experience.',
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                className="p-10 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-shadow border border-gray-200"
                variants={itemVariants}
                whileHover={{ y: -10 }}
              >
                <motion.div
                  className="w-20 h-20 mx-auto mb-6 bg-black rounded-full flex items-center justify-center"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="text-white text-3xl font-bold">{value.number}</span>
                </motion.div>
                <h3 className="text-2xl font-bold tracking-wider mb-4 text-black">
                  {value.title}
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-5xl md:text-6xl font-bold tracking-widest mb-6 text-black">
              CRAFTED BY VISIONARIES
            </h2>
            <p className="text-xl text-gray-600 tracking-wider">
              A team dedicated to excellence and innovation
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { role: 'Creative Director', name: 'Creative Vision' },
              { role: 'Design Lead', name: 'Design Excellence' },
              { role: 'Sustainability Officer', name: 'Ethical Luxury' },
            ].map((member, index) => (
              <motion.div
                key={index}
                className="text-center"
                variants={itemVariants}
              >
                <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-gray-300 to-gray-400 rounded-full" />
                <h3 className="text-xl font-bold tracking-wider text-black mb-2">
                  {member.name}
                </h3>
                <p className="text-gray-600 tracking-wider">{member.role}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 bg-gradient-to-br from-black to-gray-900 text-white">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold tracking-widest mb-8 leading-tight">
            JOIN THE JOURNEY
          </h2>

          <p className="text-xl text-gray-300 mb-12 leading-relaxed">
            Experience the perfect blend of tradition and modernity.
            Discover pieces that tell a story.
          </p>

          <motion.div
            className="flex flex-col sm:flex-row gap-6 justify-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/collection"
                className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 text-sm font-semibold tracking-wider hover:bg-gray-200 transition-all duration-300 group"
              >
                EXPLORE COLLECTION
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </motion.div>

            <motion.div variants={itemVariants} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 border-2 border-white text-white px-8 py-4 text-sm font-semibold tracking-wider hover:bg-white hover:text-black transition-all duration-300"
              >
                CONTACT US
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
