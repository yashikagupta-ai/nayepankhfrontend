import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

// Import local images to prevent hotlinking/CORS blockages
import youthEmpowermentImg from '../assets/youth_empowerment.png';
import everySmileImg from '../assets/every_smile.png';

const galleryImages = [
  // Top Left lobes
  {
    url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=400',
    title: 'Education Support',
    gridClass: 'col-start-2 row-start-1 col-span-1 row-span-1'
  },
  // Top Right lobes
  {
    url: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=400',
    title: 'Food Distribution',
    gridClass: 'col-start-4 row-start-1 col-span-1 row-span-1'
  },
  // Middle Row
  {
    url: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&q=80&w=400',
    title: 'Children Education',
    gridClass: 'col-start-1 row-start-2 col-span-1 row-span-1'
  },
  {
    url: 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&q=80&w=600',
    title: 'Volunteer Activities',
    gridClass: 'col-start-2 row-start-2 col-span-2 row-span-2' // Center Focal Image
  },
  {
    url: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&q=80&w=400',
    title: 'Women Empowerment',
    gridClass: 'col-start-5 row-start-2 col-span-1 row-span-1'
  },
  // Third Row
  {
    url: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=400',
    title: 'Community Outreach',
    gridClass: 'col-start-1 row-start-3 col-span-1 row-span-1'
  },
  {
    url: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400',
    title: 'Health Awareness',
    gridClass: 'col-start-5 row-start-3 col-span-1 row-span-1'
  },
  // Fourth Row
  {
    url: youthEmpowermentImg,
    title: 'Youth Empowerment',
    gridClass: 'col-start-2 row-start-4 col-span-1 row-span-1'
  },
  {
    url: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&q=80&w=400',
    title: 'Clothing Drive',
    gridClass: 'col-start-4 row-start-4 col-span-1 row-span-1'
  },
  // Bottom Tip
  {
    url: everySmileImg,
    title: 'Every Smile',
    gridClass: 'col-start-3 row-start-5 col-span-1 row-span-1'
  }
];

export default function HeartGallery() {
  return (
    <section id="gallery" className="py-24 bg-cream-100 relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-mint-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center p-3 bg-mint-50 rounded-2xl text-mint-500 mb-4"
          >
            <Heart className="w-6 h-6 fill-current" />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-charcoal"
          >
            Every Smile Has a Story
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 font-sans text-lg text-cream-900 leading-relaxed"
          >
            Our volunteers transform compassion into action through education, food support, health awareness, and community development.
          </motion.p>
        </div>

        {/* Heart Grid Layout (Visible on MD and larger screens) */}
        <div className="hidden md:grid grid-cols-5 grid-rows-5 gap-4 max-w-4xl mx-auto aspect-square mb-20 items-stretch">
          {galleryImages.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ 
                scale: 1.05, 
                zIndex: 10,
                boxShadow: '0 20px 40px rgba(0, 161, 155, 0.25)'
              }}
              className={`${img.gridClass} relative rounded-2xl overflow-hidden shadow-md border border-white/40 cursor-pointer group`}
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="font-display font-bold text-sm text-white uppercase tracking-wider">{img.title}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Responsive Masonry / Flex Layout (Mobile & Tablet) */}
        <div className="grid md:hidden grid-cols-2 gap-4 max-w-2xl mx-auto mb-16">
          {galleryImages.slice(0, 8).map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="relative aspect-square rounded-2xl overflow-hidden shadow-md group"
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-charcoal/40 flex items-end p-3">
                <span className="font-display font-bold text-xs text-white uppercase tracking-wider">{img.title}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Inspirational Quote below the Heart */}
        <div className="text-center max-w-4xl mx-auto mt-12 bg-white/40 border border-white/50 backdrop-blur-sm p-10 md:p-14 rounded-[2rem] shadow-sm">
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="font-display italic font-semibold text-xl sm:text-2xl md:text-3xl text-cream-950 leading-relaxed"
          >
            "Small acts, when multiplied by thousands of people, can transform entire communities."
          </motion.p>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 w-24 bg-mint-500 mx-auto mt-6 rounded-full"
          />
        </div>

      </div>
    </section>
  );
}
