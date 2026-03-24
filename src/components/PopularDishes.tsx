import React, { useState, useEffect } from 'react';
import { Dish } from '../types';
import SectionTitle from './SectionTitle';

const PopularDishes: React.FC = () => {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://nxtwave-assessments-backend-nxtwave-media-static.s3-ap-south-1.amazonaws.com/topin_beta/media/content_loading/uploads/5ba7588b-5c53-4aef-a473-b5eaf2e6dca4_food.json')
      .then(res => res.json())
      .then(data => {
        setDishes(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <section id="menu" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <SectionTitle>Featured Dishes</SectionTitle>
        {loading ? (
          <p className="text-center">Loading dishes...</p>
        ) : (
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex space-x-6 pb-4 snap-x">
              {dishes.map(dish => (
                <div key={dish.id} className="flex-shrink-0 w-64 bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition snap-start">
                  <img src={dish.image} alt={dish.dish_name} className="w-full h-48 object-cover" />
                  <div className="p-4">
                    <h3 className="text-xl font-semibold mb-2">{dish.dish_name}</h3>
                    <p className="text-red-600 font-bold text-lg">{dish.currency}{dish.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default PopularDishes;