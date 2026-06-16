import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquareHeart } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    interest: 'Education Support',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API Submission
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ name: '', email: '', interest: 'Education Support', message: '' });
    }, 800);
  };

  const interests = [
    'Education Support',
    'Food Distribution',
    'Menstrual Health Awareness',
    'Clothing Drives',
    'Community Outreach',
    'Youth Empowerment'
  ];

  return (
    <section id="contact" className="py-24 bg-cream-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left Column: Info & Details */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <div className="inline-block px-3 py-1 bg-mint-100 rounded-full text-mint-600 font-sans text-xs font-semibold uppercase tracking-wider mb-4">
                Connect With Us
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-charcoal">
                Start your journey <span className="text-gradient">today</span>
              </h2>
              <p className="mt-4 font-sans text-base text-cream-900 leading-relaxed">
                Have questions about volunteering, donating, or matching with drives? Get in touch with our team. We would love to hear from you!
              </p>
            </div>

            {/* Location & Contact Details */}
            <div className="mt-8 lg:mt-0 space-y-6">
              <div className="flex gap-4 items-center">
                <div className="p-4 bg-white rounded-2xl border border-cream-200 shadow-sm text-mint-500">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-charcoal">Address</h4>
                  <p className="font-sans text-sm text-cream-900">Kanpur, Uttar Pradesh, India</p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="p-4 bg-white rounded-2xl border border-cream-200 shadow-sm text-mint-500">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-charcoal">Phone</h4>
                  <p className="font-sans text-sm text-cream-900">+91 8318500748</p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="p-4 bg-white rounded-2xl border border-cream-200 shadow-sm text-mint-500">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-charcoal">Email</h4>
                  <p className="font-sans text-sm text-cream-900">contact@nayepankh.org</p>
                </div>
              </div>
            </div>

            {/* Social handles visual hint */}
            <div className="mt-8 lg:mt-0 pt-6 border-t border-cream-200/50">
              <span className="font-sans text-xs font-semibold uppercase tracking-wider text-cream-600 block mb-3">Or chat with our AI agent</span>
              <a 
                href="#intake" 
                className="inline-flex items-center gap-2 text-mint-500 font-sans font-bold text-sm hover:underline"
              >
                Launch Volunteer Intake Assistant →
              </a>
            </div>

          </motion.div>

          {/* Right Column: Premium Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 bg-white border border-cream-200/60 rounded-[2.5rem] p-8 sm:p-10 shadow-xl relative overflow-hidden"
          >
            {/* Top decorative glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-mint-500/5 rounded-full blur-2xl" />

            <div className="flex items-center gap-3 mb-8">
              <div className="p-2.5 bg-mint-50 rounded-xl text-mint-500">
                <MessageSquareHeart className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-charcoal">Send a Message</h3>
            </div>

            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-16 h-16 bg-mint-100 text-mint-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">✓</div>
                <h4 className="font-display font-bold text-xl text-charcoal">Thank You!</h4>
                <p className="mt-2 font-sans text-sm text-cream-900 max-w-sm mx-auto">
                  Your message has been sent successfully. One of our volunteer coordinators will reach out to you shortly.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-6 font-sans text-xs font-bold text-mint-500 hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-sans text-xs font-semibold text-cream-900 uppercase tracking-wider mb-2">Your Name</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="John Doe"
                      className="w-full font-sans text-sm bg-cream-50 border border-cream-200 rounded-xl px-4 py-3.5 text-charcoal focus:bg-white focus:outline-none focus:border-mint-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-xs font-semibold text-cream-900 uppercase tracking-wider mb-2">Email Address</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="john@example.com"
                      className="w-full font-sans text-sm bg-cream-50 border border-cream-200 rounded-xl px-4 py-3.5 text-charcoal focus:bg-white focus:outline-none focus:border-mint-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-sans text-xs font-semibold text-cream-900 uppercase tracking-wider mb-2">Volunteer Interest</label>
                  <select 
                    value={formData.interest}
                    onChange={(e) => setFormData({...formData, interest: e.target.value})}
                    className="w-full font-sans text-sm bg-cream-50 border border-cream-200 rounded-xl px-4 py-3.5 text-charcoal focus:bg-white focus:outline-none focus:border-mint-500 transition-colors"
                  >
                    {interests.map((int, i) => (
                      <option key={i} value={int}>{int}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-sans text-xs font-semibold text-cream-900 uppercase tracking-wider mb-2">Your Message</label>
                  <textarea 
                    required
                    rows="4"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Tell us a bit about yourself and how you would like to help..."
                    className="w-full font-sans text-sm bg-cream-50 border border-cream-200 rounded-xl px-4 py-3.5 text-charcoal focus:bg-white focus:outline-none focus:border-mint-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 font-sans font-bold text-white bg-mint-500 hover:bg-mint-600 rounded-2xl shadow-lg shadow-mint-500/10 hover:shadow-mint-500/20 transition-all duration-300"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}

          </motion.div>
        </div>

      </div>
    </section>
  );
}
