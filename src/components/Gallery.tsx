import React from 'react';
import SectionTitle from './SectionTitle';

const Gallery: React.FC = () => {
  const images = [
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3',
    'https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3',
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3',
    'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3',
    'https://images.unsplash.com/photo-1551782450-17144efb5723?ixlib=rb-4.0.3',
    'https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3'
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <SectionTitle>Our Gallery</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {images.map((img, index) => (
            <img key={index} src={img} alt={`Gallery ${index + 1}`} className="w-full h-64 object-cover rounded-lg shadow-md hover:shadow-lg transition" />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;