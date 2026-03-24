import React from 'react';
import SectionTitle from './SectionTitle';

const Reviews: React.FC = () => {
  const reviews = [
    {
      name: 'John Doe',
      rating: 5,
      text: 'Amazing food and great service! Highly recommend.'
    },
    {
      name: 'Jane Smith',
      rating: 5,
      text: 'The butter chicken was incredible. Will definitely come back.'
    },
    {
      name: 'Mike Johnson',
      rating: 4,
      text: 'Great atmosphere and delicious dishes. A bit pricey but worth it.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <SectionTitle>Customer Reviews</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="flex items-center mb-4">
                <div className="text-yellow-400 text-xl">
                  {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                </div>
              </div>
              <p className="text-gray-600 mb-4">"{review.text}"</p>
              <p className="font-semibold">- {review.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;