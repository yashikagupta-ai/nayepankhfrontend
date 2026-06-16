import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { Users, MapPin, Apple, GraduationCap, ArrowRight } from 'lucide-react';

function Counter({ from, to, duration = 2, suffix = "" }) {
  const [count, setCount] = useState(from);

  useEffect(() => {
    const controls = animate(from, to, {
      duration,
      onUpdate: (value) => setCount(Math.floor(value)),
    });
    return () => controls.stop();
  }, [from, to, duration]);

  return <span>{count}{suffix}</span>;
}

export default function Hero() {
  const stats = [
    { icon: <Users className="w-6 h-6 text-mint-500" />, label: 'Active Volunteers', value: 1000, suffix: '+' },
    { icon: <MapPin className="w-6 h-6 text-mint-500" />, label: 'Communities Served', value: 50, suffix: '+' },
    { icon: <Apple className="w-6 h-6 text-mint-500" />, label: 'Food Drives Organized', value: 200, suffix: '+' },
    { icon: <GraduationCap className="w-6 h-6 text-mint-500" />, label: 'Education Programs', value: 150, suffix: '+' },
  ];

  return (
    <div id="home" className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden bg-cream-50">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1920')` 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cream-100/95 via-cream-100/85 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-cream-100 via-transparent to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12 flex-grow flex items-center">
        <div className="max-w-2xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-mint-100 border border-mint-200/50 text-mint-600 font-sans text-xs font-semibold uppercase tracking-wider mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-mint-500 animate-pulse" />
            Registered NGO (80G & 12A)
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-charcoal leading-tight"
          >
            Give Wings <br />
            To <span className="text-gradient">Real Change</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 font-sans text-lg text-cream-900 leading-relaxed max-w-lg"
          >
            Join NayePankh Foundation in transforming compassion into action. We empower underprivileged communities through food security, quality education, and health awareness.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a 
              href="#contact" 
              className="inline-flex items-center gap-2 px-8 py-4 font-sans font-bold text-white bg-mint-500 hover:bg-mint-600 rounded-2xl shadow-xl shadow-mint-500/20 hover:shadow-mint-500/30 transition-all duration-300 hover:-translate-y-1 group"
            >
              Become a Volunteer
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#about" 
              className="px-8 py-4 font-sans font-bold text-charcoal hover:text-mint-500 bg-white/80 hover:bg-white border border-cream-300 hover:border-mint-500 rounded-2xl shadow-sm transition-all duration-300 hover:-translate-y-1"
            >
              Learn More
            </a>
          </motion.div>
        </div>
      </div>

      {/* Stats Counter Section */}
      <div className="relative z-10 bg-cream-100/90 border-t border-cream-200/50 backdrop-blur-sm py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + idx * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white/50 border border-white/40 hover:bg-white transition-all duration-300 shadow-sm"
              >
                <div className="p-3 bg-mint-50 rounded-xl">
                  {stat.icon}
                </div>
                <div>
                  <div className="font-display font-extrabold text-2xl sm:text-3xl text-charcoal tracking-tight">
                    <Counter from={0} to={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="font-sans text-xs font-semibold text-cream-600 uppercase tracking-wider mt-0.5">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
