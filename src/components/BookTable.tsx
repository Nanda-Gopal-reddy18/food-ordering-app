import React from 'react';
import SectionTitle from './SectionTitle';
import Button from './Button';

const BookTable: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <SectionTitle>Book Your Table</SectionTitle>
            <p className="text-lg mb-6">Experience our warm hospitality and delicious cuisine in a cozy atmosphere.</p>
            <Button>Reserve Now</Button>
          </div>
          <div className="md:w-1/2">
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3" alt="Restaurant interior" className="w-full h-64 object-cover rounded-lg shadow-lg" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookTable;