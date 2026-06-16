import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, Sparkles, HeartHandshake, Award } from 'lucide-react';

const steps = [
  {
    icon: <UserCheck className="w-6 h-6" />,
    title: '1. Register',
    subtitle: 'Quick Sign Up',
    desc: 'Create your account and complete your volunteer profile in just 2 minutes.'
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: '2. Get Matched',
    subtitle: 'AI Recommendations',
    desc: 'Our intelligent platform matches you with the best drives based on your interests.'
  },
  {
    icon: <HeartHandshake className="w-6 h-6" />,
    title: '3. Participate',
    subtitle: 'Join Hands On',
    desc: 'Join active food distribution, education mentoring, or cleanliness drives near you.'
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: '4. Create Impact',
    subtitle: 'Track & Certificate',
    desc: 'Earn volunteer points, track hours, and receive your official certificate of appreciation.'
  }
];

export default function Journey() {
  return (
    <section id="timeline" className="py-24 bg-cream-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block px-3 py-1 bg-mint-100 rounded-full text-mint-600 font-sans text-xs font-semibold uppercase tracking-wider mb-4">
            How It Works
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-charcoal">
            Your Volunteer <span className="text-gradient">Journey</span>
          </h2>
          <p className="mt-4 font-sans text-lg text-cream-900">
            Becoming a force for positive change is simple. Follow these four steps to start your journey.
          </p>
        </div>

        {/* Timeline Path (Desktop horizontal timeline) */}
        <div className="relative hidden lg:block max-w-5xl mx-auto py-8">
          {/* Connector Line */}
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="absolute top-1/2 left-[10%] right-[10%] h-1 bg-gradient-to-r from-mint-300 via-mint-500 to-mint-300 -translate-y-1/2 origin-left rounded-full"
          />

          <div className="grid grid-cols-4 gap-8 relative z-10">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="text-center"
              >
                {/* Animated Circle Icon */}
                <motion.div 
                  whileHover={{ scale: 1.15 }}
                  className="w-16 h-16 bg-white border-4 border-mint-500 rounded-full flex items-center justify-center text-mint-500 mx-auto shadow-lg shadow-mint-500/10 cursor-pointer"
                >
                  {step.icon}
                </motion.div>
                
                {/* Step Details */}
                <h3 className="font-display font-bold text-lg text-charcoal mt-6">{step.title}</h3>
                <span className="block font-sans text-xs font-semibold text-mint-600 uppercase tracking-wider mt-1">{step.subtitle}</span>
                <p className="mt-3 font-sans text-sm text-cream-900 leading-relaxed max-w-[220px] mx-auto">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Timeline (Mobile vertical timeline) */}
        <div className="relative lg:hidden max-w-md mx-auto">
          {/* Vertical line connector */}
          <div className="absolute left-[30px] top-4 bottom-4 w-1 bg-mint-200 rounded-full" />

          <div className="space-y-12">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex gap-6 relative items-start"
              >
                <div className="w-16 h-16 flex-shrink-0 bg-white border-4 border-mint-500 rounded-full flex items-center justify-center text-mint-500 shadow-md z-10">
                  {step.icon}
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-charcoal">{step.title}</h3>
                  <span className="block font-sans text-xs font-semibold text-mint-600 uppercase tracking-wider mt-0.5">{step.subtitle}</span>
                  <p className="mt-2 font-sans text-sm text-cream-900 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
