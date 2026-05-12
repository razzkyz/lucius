import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden bg-gray-100">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/50 to-white" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold tracking-widest mb-6 text-black">
            ABOUT
            <br />
            <span className="text-gray-800">LUCIUS STUDIOS</span>
          </h1>
          <p className="text-lg text-gray-600 tracking-wider mb-8">
            DISCOVER THE STORY BEHIND THE LUXURY
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold tracking-widest mb-6 text-black">
                OUR
                <br />
                <span className="text-gray-800">HERITAGE</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Founded in 2024, Lucius Studios emerged from a vision to redefine luxury fashion 
                through the lens of Middle Eastern aesthetics. Our journey began with a simple question: 
                What if timeless elegance could meet modern cinema?
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Each piece in our collection tells a story of craftsmanship, attention to detail, 
                and the pursuit of perfection. We believe that true luxury lies not in excess, 
                but in the perfect balance of tradition and innovation.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our designs are inspired by the vast landscapes of the desert, the intricate patterns 
                of traditional architecture, and the warmth of Middle Eastern hospitality. These elements 
                come together to create something uniquely ours.
              </p>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                <img 
                  src="/img/background.png" 
                  alt="About Lucius Studios" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-6 bg-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-widest mb-6 text-black">
              OUR VALUES
            </h2>
            <p className="text-gray-600 tracking-wider">WHAT DRIVES US FORWARD</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-lg shadow-sm">
              <div className="w-16 h-16 mx-auto mb-4 bg-black rounded-full flex items-center justify-center">
                <span className="text-white text-2xl font-bold">01</span>
              </div>
              <h3 className="text-xl font-bold tracking-wider mb-3 text-black">
                CRAFTSMANSHIP
              </h3>
              <p className="text-gray-600">
                Every stitch, every detail, every finish is executed with precision and care.
              </p>
            </div>
            
            <div className="text-center p-8 bg-white rounded-lg shadow-sm">
              <div className="w-16 h-16 mx-auto mb-4 bg-black rounded-full flex items-center justify-center">
                <span className="text-white text-2xl font-bold">02</span>
              </div>
              <h3 className="text-xl font-bold tracking-wider mb-3 text-black">
                INNOVATION
              </h3>
              <p className="text-gray-600">
                Blending traditional techniques with modern design and technology.
              </p>
            </div>
            
            <div className="text-center p-8 bg-white rounded-lg shadow-sm">
              <div className="w-16 h-16 mx-auto mb-4 bg-black rounded-full flex items-center justify-center">
                <span className="text-white text-2xl font-bold">03</span>
              </div>
              <h3 className="text-xl font-bold tracking-wider mb-3 text-black">
                EXCELLENCE
              </h3>
              <p className="text-gray-600">
                Never compromising on quality, always delivering the finest luxury experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-widest mb-8 text-black">
            JOIN THE JOURNEY
          </h2>
          <p className="text-lg text-gray-600 mb-12">
            Experience the perfect blend of tradition and modernity
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/collection"
              className="bg-black text-white px-8 py-4 text-sm font-semibold tracking-wider hover:bg-gray-800 transition-all duration-300 flex items-center justify-center gap-3"
            >
              EXPLORE COLLECTION
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/contact"
              className="border border-black text-black px-8 py-4 text-sm font-semibold tracking-wider hover:bg-black hover:text-white transition-all duration-300"
            >
              CONTACT US
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
