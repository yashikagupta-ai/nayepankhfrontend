import React from 'react';
import { motion } from 'framer-motion';
import { Utensils, GraduationCap, HeartPulse, Shirt, Users, Zap, ArrowRight } from 'lucide-react';

const programs = [
  {
    icon: <Utensils className="w-8 h-8 text-mint-500" />,
    title: 'Food Distribution',
    description: 'Providing nutritious meals and food kits to underprivileged families, eliminating hunger at the grassroot level.',
    accent: 'from-orange-400 to-amber-500'
  },
  {
    icon: <GraduationCap className="w-8 h-8 text-mint-500" />,
    title: 'Education Support',
    description: 'Sponsoring books, tuition, and school supplies for children to ensure every child has access to quality education.',
    accent: 'from-blue-400 to-indigo-500'
  },
  {
    icon: <HeartPulse className="w-8 h-8 text-mint-500" />,
    title: 'Menstrual Health Awareness',
    description: 'Conducting hygiene awareness drives and distributing biodegradable sanitary napkins to underprivileged girls.',
    accent: 'from-pink-400 to-rose-500'
  },
  {
    icon: <Shirt className="w-8 h-8 text-mint-500" />,
    title: 'Clothing Drives',
    description: 'Collecting and distributing neat clothes to protect underprivileged citizens against weather hazards.',
    accent: 'from-teal-400 to-mint-500'
  },
  {
    icon: <Users className="w-8 h-8 text-mint-500" />,
    title: 'Community Outreach',
    description: 'Initiating cleanliness campaigns, health camps, and building sustainable solutions in rural areas.',
    accent: 'from-purple-400 to-fuchsia-500'
  },
  {
    icon: <Zap className="w-8 h-8 text-mint-500" />,
    title: 'Youth Empowerment',
    description: 'Offering vocational training and digital literacy programs to enable youngsters to build careers.',
    accent: 'from-emerald-400 to-teal-500'
  }
];

export default function Programs() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 80, damping: 15 }
    }
  };

  return (
    <section id="programs" className="py-24 bg-cream-50 relative overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-mint-100/30 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 bg-mint-100 rounded-full text-mint-600 font-sans text-xs font-semibold uppercase tracking-wider mb-4"
          >
            What We Do
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-charcoal"
          >
            Our core initiatives for <span className="text-gradient">Empowerment</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 font-sans text-lg text-cream-900"
          >
            We run targeted campaigns to tackle inequality, lack of education, poor hygiene, and nutritional deficits.
          </motion.p>
        </div>

        {/* Programs Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {programs.map((prog, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ 
                y: -10, 
                boxShadow: '0 20px 40px rgba(26, 26, 26, 0.08)'
              }}
              className="relative bg-white border border-cream-200/60 rounded-3xl p-8 hover:border-mint-200/50 transition-all duration-300 cursor-pointer overflow-hidden group flex flex-col justify-between"
            >
              {/* Gradient accent line */}
              <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${prog.accent} transform origin-left transition-transform duration-500`} />

              <div>
                {/* Icon wrapper */}
                <div className="inline-flex items-center justify-center p-4 bg-mint-50 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {prog.icon}
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-xl text-charcoal group-hover:text-mint-500 transition-colors duration-300">
                  {prog.title}
                </h3>

                {/* Description */}
                <p className="mt-4 font-sans text-sm text-cream-900 leading-relaxed">
                  {prog.description}
                </p>
              </div>

              {/* Action Link */}
              <div className="mt-8 pt-4 border-t border-cream-100 flex items-center justify-between text-mint-500 font-sans font-bold text-sm group-hover:translate-x-2 transition-transform duration-300">
                <span>Support Program</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
