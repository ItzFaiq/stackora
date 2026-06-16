import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedPacks from './components/FeaturedPacks';
import PopularBundles from './components/PopularBundles';
import Freebies from './components/Freebies';
import Membership from './components/Membership';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <FeaturedPacks />
        <PopularBundles />
        <Freebies />
        <Membership />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
