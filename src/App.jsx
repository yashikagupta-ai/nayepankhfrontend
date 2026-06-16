import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HeartGallery from './components/HeartGallery';
import Programs from './components/Programs';
import AboutUs from './components/AboutUs';
import Journey from './components/Journey';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-cream-100 min-h-screen selection:bg-mint-500 selection:text-white">
      {/* Sticky Glassmorphic Navbar */}
      <Navbar />

      {/* Main Sections */}
      <main>
        {/* Full-screen Hero Section with counters */}
        <Hero />

        {/* Heart shaped photo gallery with inspirational quote */}
        <HeartGallery />

        {/* Core Programs redesigned cards */}
        <Programs />

        {/* Premium split-layout About Us */}
        <AboutUs />

        {/* Timeline Volunteer Journey */}
        <Journey />

        {/* Testimonials slider */}
        <Testimonials />

        {/* Contact Form & Handles */}
        <Contact />
      </main>

      {/* Multi-column Footer */}
      <Footer />
    </div>
  );
}
