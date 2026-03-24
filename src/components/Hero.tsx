import React from 'react';
import Button from './Button';

const Hero: React.FC = () => {
  return (
    <section id="home" className="bg-gradient-to-r from-red-500 to-red-600 text-white py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Authentic Indian Cuisine</h1>
        <p className="text-xl md:text-2xl mb-8">Experience the flavors of India in every bite</p>
        <Button variant="secondary">Explore Menu</Button>
      </div>
    </section>
  );
};

export default Hero;