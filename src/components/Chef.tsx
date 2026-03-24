import React from 'react';
import SectionTitle from './SectionTitle';

const Chef: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3" alt="Chef" className="w-full h-64 object-cover rounded-lg shadow-lg" />
          </div>
          <div className="md:w-1/2 md:pl-8">
            <SectionTitle>Meet Our Chef</SectionTitle>
            <p className="text-lg mb-4">With over 20 years of experience in Indian cuisine, our chef brings authentic flavors from traditional recipes to your table.</p>
            <p className="text-gray-600">Specializing in North Indian and South Indian dishes, our chef ensures every meal is prepared with the finest ingredients and traditional techniques.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Chef;