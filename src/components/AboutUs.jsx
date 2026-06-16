import React, { useEffect, useState } from 'react';
import { motion, animate } from 'framer-motion';
import { Target, Eye, ShieldCheck } from 'lucide-react';

// Import local image to prevent hotlinking/CORS blockages
import aboutVolunteerImg from '../assets/about_volunteer.png';

function StatCounter({ to, duration = 2 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let isMounted = true;
    const controls = animate(0, to, {
      duration,
      onUpdate: (value) => {
        if (isMounted) setCount(Math.floor(value));
      },
    });
    return () => {
      isMounted = false;
      controls.stop();
    };
  }, [to, duration]);

  return <span>{count}</span>;
}

export default function AboutUs() {
  const values = [
    { icon: <Target className="w-6 h-6 text-mint-500" />, title: 'Our Mission', desc: 'To provide basic necessities, quality education, and healthcare access to the underprivileged sectors of society.' },
    { icon: <Eye className="w-6 h-6 text-mint-500" />, title: 'Our Vision', desc: 'To build a self-sustainable society where inequality is replaced with opportunities, enabling everyone to fly high.' },
    { icon: <ShieldCheck className="w-6 h-6 text-mint-500" />, title: 'Our Values', desc: 'Compassion, transparency, relentless hard work, and a commitment to positive social transformation.' },
  ];

  return (
    <section id="about" className="py-24 bg-cream-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Large image of volunteers */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            {/* Soft decorative shadow/border decoration */}
            <div className="absolute -inset-4 bg-mint-500/10 rounded-[2.5rem] rotate-2 scale-95 blur-sm" />
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white/60 aspect-[4/3] sm:aspect-[16/11]">
              <img 
                src={aboutVolunteerImg} 
                alt="NayePankh Volunteers in action" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent" />
            </div>
          </motion.div>

          {/* Right Side: Mission, Vision, Values */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6"
          >
            <div className="inline-block px-3 py-1 bg-mint-100 rounded-full text-mint-600 font-sans text-xs font-semibold uppercase tracking-wider mb-4">
              Who We Are
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-charcoal leading-tight">
              Giving wings to the <span className="text-gradient">underprivileged</span>
            </h2>
            <p className="mt-4 font-sans text-base text-cream-900 leading-relaxed">
              NayePankh Foundation is a registered NGO committed to bringing lasting change. By conducting food drives, sanitary awareness, clothing donation, and running classrooms, we help bridge the gap.
            </p>

            {/* Core Pillars (Mission/Vision/Values) */}
            <div className="mt-8 space-y-6">
              {values.map((val, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-2xl bg-white/50 border border-white/40 hover:bg-white transition-all duration-300 shadow-sm">
                  <div className="flex-shrink-0 p-3 bg-mint-50 rounded-xl h-fit">
                    {val.icon}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-charcoal">{val.title}</h3>
                    <p className="mt-1 font-sans text-sm text-cream-800 leading-relaxed">{val.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Counters Grid below */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto text-center border-t border-cream-200/50 pt-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 bg-white/40 rounded-3xl border border-white/30 shadow-sm"
          >
            <div className="font-display font-black text-4xl sm:text-5xl text-mint-500 tracking-tight">
              <StatCounter to={5000} />+
            </div>
            <div className="font-sans text-sm font-semibold text-cream-950 uppercase tracking-widest mt-2">
              Lives Impacted
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-6 bg-white/40 rounded-3xl border border-white/30 shadow-sm"
          >
            <div className="font-display font-black text-4xl sm:text-5xl text-mint-500 tracking-tight">
              <StatCounter to={1000} />+
            </div>
            <div className="font-sans text-sm font-semibold text-cream-950 uppercase tracking-widest mt-2">
              Volunteers
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-6 bg-white/40 rounded-3xl border border-white/30 shadow-sm"
          >
            <div className="font-display font-black text-4xl sm:text-5xl text-mint-500 tracking-tight">
              <StatCounter to={100} />+
            </div>
            <div className="font-sans text-sm font-semibold text-cream-950 uppercase tracking-widest mt-2">
              Community Events
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
