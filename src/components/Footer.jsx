import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { 
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M9 8H7v3h2v9h3v-9h3l1-3h-4V7c0-.5.5-1 1-1h3V3h-3c-2.5 0-4.5 2-4.5 4.5V8z" />
        </svg>
      ), 
      href: 'https://facebook.com' 
    },
    { 
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M18.2 2.4h3.3L14.3 10.7l8.5 11.2h-6.7l-5.2-6.8-6 6.8H1.6l7.7-8.8L1.1 2.4h6.9l4.7 6.2 5.5-6.2zm-1.2 17.5h1.8L7.1 4.2H5.1l11.9 15.7z" />
        </svg>
      ), 
      href: 'https://twitter.com' 
    },
    { 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ), 
      href: 'https://instagram.com' 
    },
    { 
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ), 
      href: 'https://linkedin.com' 
    }
  ];

  return (
    <footer className="bg-charcoal text-white pt-20 pb-10 relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-mint-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Logo & Description */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-mint-500 rounded-xl text-white">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight">
                Naye<span className="text-mint-400 font-extrabold">Pankh</span>
              </span>
            </div>
            <p className="mt-4 font-sans text-sm text-gray-400 leading-relaxed max-w-xs">
              NayePankh Foundation is a registered NGO (80G & 12A) on a mission to feed the hungry, educate underprivileged children, and uplift communities across India.
            </p>
            {/* Social media handles */}
            <div className="flex gap-4 mt-6">
              {socialLinks.map((soc, idx) => (
                <a 
                  key={idx} 
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-mint-400 hover:bg-white/10 hover:border-mint-500/30 transition-all duration-300"
                >
                  {soc.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-gray-300">Quick Links</h4>
            <ul className="mt-6 space-y-4 font-sans text-sm text-gray-400">
              <li><a href="#home" className="hover:text-mint-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-mint-400 transition-colors">About Us</a></li>
              <li><a href="#programs" className="hover:text-mint-400 transition-colors">Our Programs</a></li>
              <li><a href="#timeline" className="hover:text-mint-400 transition-colors">Journey</a></li>
            </ul>
          </div>

          {/* Programs */}
          <div className="lg:col-span-3">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-gray-300">Our Programs</h4>
            <ul className="mt-6 space-y-4 font-sans text-sm text-gray-400">
              <li><a href="#programs" className="hover:text-mint-400 transition-colors">Food Distribution</a></li>
              <li><a href="#programs" className="hover:text-mint-400 transition-colors">Education Support</a></li>
              <li><a href="#programs" className="hover:text-mint-400 transition-colors">Menstrual Health Drives</a></li>
              <li><a href="#programs" className="hover:text-mint-400 transition-colors">Youth Empowerment</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-gray-300">Contact Info</h4>
            <ul className="mt-6 space-y-4 font-sans text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <span>Kanpur, Uttar Pradesh, India</span>
              </li>
              <li className="flex items-center gap-2">
                <span>+91 8318500748</span>
              </li>
              <li className="flex items-center gap-2">
                <a href="mailto:contact@nayepankh.org" className="hover:text-mint-400 transition-colors">contact@nayepankh.org</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright section */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-sans text-gray-500">
          <span>© 2026 NayePankh Foundation. All Rights Reserved. Regd No: KAP 04397/2021-22.</span>
          <button 
            onClick={handleScrollTop}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-mint-500 hover:text-mint-400 hover:bg-white/10 transition-all duration-300"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
