import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Volunteering with NayePankh Foundation has completely changed my perspective on community support. Seeing children smile after receiving food and education materials is incredibly rewarding.",
    author: "Rohan Sharma",
    role: "Lead Education Volunteer",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    quote: "Being a part of the Menstrual Hygiene campaign was eye-opening. The trust the foundation builds with communities is impressive. Transparent and highly impactful NGO.",
    author: "Sneha Patel",
    role: "Health Campaign coordinator",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    quote: "The team is organized, the drives are systematic, and every hour of volunteer effort directly impacts lives. Highly recommend joining NayePankh to anyone seeking to make a change.",
    author: "Arjun Verma",
    role: "Weekend Food Drive Volunteer",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150"
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const prev = () => {
    setIndex((prevIndex) => (prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1));
  };

  const next = () => {
    setIndex((prevIndex) => (prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1));
  };

  return (
    <section id="testimonials" className="py-24 bg-cream-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 bg-mint-100 rounded-full text-mint-600 font-sans text-xs font-semibold uppercase tracking-wider mb-4">
            Testimonials
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-charcoal">
            Voices of Our <span className="text-gradient">Volunteers</span>
          </h2>
          <p className="mt-4 font-sans text-lg text-cream-900">
            Hear inspiring stories from volunteers who have worked hands-on in our drives.
          </p>
        </div>

        {/* Carousel Slider */}
        <div className="max-w-4xl mx-auto relative px-4 md:px-12">
          
          <div className="relative min-h-[380px] sm:min-h-[300px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-3xl p-8 md:p-12 border border-cream-200/50 shadow-xl flex flex-col md:flex-row gap-8 items-center relative"
              >
                {/* Decorative Quote Icon */}
                <Quote className="absolute top-6 right-8 w-16 h-16 text-mint-100 stroke-1 fill-current opacity-60" />

                {/* Author Image */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-mint-500/10 flex-shrink-0">
                  <img 
                    src={testimonials[index].image} 
                    alt={testimonials[index].author} 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Testimonial Text */}
                <div className="flex-grow text-center md:text-left">
                  <p className="font-sans text-base sm:text-lg italic text-cream-950 leading-relaxed">
                    "{testimonials[index].quote}"
                  </p>
                  <div className="mt-6">
                    <h4 className="font-display font-bold text-lg text-charcoal">{testimonials[index].author}</h4>
                    <span className="font-sans text-sm text-mint-600 font-semibold uppercase tracking-wider mt-0.5 block">{testimonials[index].role}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center md:justify-between items-center gap-6 mt-8 md:mt-0 md:absolute md:top-1/2 md:-translate-y-1/2 md:inset-x-0 md:px-0">
            <button
              onClick={prev}
              className="p-3.5 rounded-full bg-white border border-cream-200 hover:border-mint-500 hover:text-mint-500 shadow-md hover:shadow-lg transition-all duration-300 md:-translate-x-12 focus:outline-none"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="p-3.5 rounded-full bg-white border border-cream-200 hover:border-mint-500 hover:text-mint-500 shadow-md hover:shadow-lg transition-all duration-300 md:translate-x-12 focus:outline-none"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Indicator dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${index === idx ? 'w-6 bg-mint-500' : 'w-2 bg-cream-300'}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
