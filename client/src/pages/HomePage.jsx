import React from 'react';
import HeroBanner from '../components/home/HeroBanner';
import FeaturedPerfumes from '../components/home/FeaturedPerfumes';
import CategorySection from '../components/home/CategorySection';
import Testimonials from '../components/home/Testimonials';

const HomePage = () => {
  return (
    <div className="home-page">
      <HeroBanner />
      <FeaturedPerfumes />
      <CategorySection />
      <Testimonials />
    </div>
  );
};

export default HomePage;
