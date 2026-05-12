import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Simulate API call - replace with actual implementation
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Header */}
      <div className="bg-gray-100 py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-widest mb-4 text-black">
            CONTACT US
          </h1>
          <p className="text-gray-600 tracking-wider">WE'D LOVE TO HEAR FROM YOU</p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="max-w-3xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white p-8 rounded-lg shadow-lg"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm tracking-wider mb-2 text-gray-600">NAME</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-white border border-gray-300 px-4 py-3 text-black focus:outline-none focus:border-gray-500 transition-colors"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label className="block text-sm tracking-wider mb-2 text-gray-600">EMAIL</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-white border border-gray-300 px-4 py-3 text-black focus:outline-none focus:border-gray-500 transition-colors"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm tracking-wider mb-2 text-gray-600">SUBJECT</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full bg-white border border-gray-300 px-4 py-3 text-black focus:outline-none focus:border-gray-500 transition-colors"
                placeholder="How can we help?"
              />
            </div>

            <div>
              <label className="block text-sm tracking-wider mb-2 text-gray-600">MESSAGE</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full bg-white border border-gray-300 px-4 py-3 text-black focus:outline-none focus:border-gray-500 transition-colors resize-none"
                placeholder="Tell us more about your inquiry..."
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-4 text-sm font-semibold tracking-wider transition-all duration-300 ${
                isSubmitting
                  ? 'bg-gray-400 text-white cursor-not-allowed'
                  : 'bg-black text-white hover:bg-gray-800'
              }`}
            >
              {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
            </motion.button>
          </form>

          {/* Status Messages */}
          {submitStatus === 'success' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 bg-green-100 border border-green-300 text-green-800 text-center rounded-lg"
            >
              Thank you for your message! We'll get back to you soon.
            </motion.div>
          )}

          {submitStatus === 'error' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 bg-red-100 border border-red-300 text-red-800 text-center rounded-lg"
            >
              Something went wrong. Please try again later.
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Contact Info */}
      <div className="bg-gray-100 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <h3 className="text-black font-semibold tracking-wider mb-4">EMAIL</h3>
              <p className="text-gray-600">hello@luciusstudios.com</p>
            </div>

            <div className="text-center">
              <h3 className="text-black font-semibold tracking-wider mb-4">PHONE</h3>
              <p className="text-gray-600">+1 (555) 123-4567</p>
            </div>

            <div className="text-center">
              <h3 className="text-black font-semibold tracking-wider mb-4">ADDRESS</h3>
              <p className="text-gray-600">
                123 Luxury Lane<br />
                Beverly Hills, CA 90210
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
