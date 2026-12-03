import React from 'react';
import HeroBanner from '../components/home/HeroBanner';
import FeaturedPerfumes from '../components/home/FeaturedPerfumes';
import CategorySection from '../components/home/CategorySection';

const HomePage = () => {
  return (
    <div className="home-page">
      <HeroBanner />
      <FeaturedPerfumes />
      <CategorySection />
    </div>
  );
};

export default HomePage;
