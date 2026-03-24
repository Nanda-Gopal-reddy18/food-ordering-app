import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-gray-800 text-white py-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Tasty Bites</h3>
            <p className="text-gray-300">Authentic Indian cuisine in the heart of the city.</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <p className="text-gray-300">123 Main Street<br />City, State 12345</p>
            <p className="text-gray-300">Phone: (123) 456-7890</p>
            <p className="text-gray-300">Email: info@tastybites.com</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Hours</h4>
            <p className="text-gray-300">Mon-Thu: 11am - 10pm</p>
            <p className="text-gray-300">Fri-Sat: 11am - 11pm</p>
            <p className="text-gray-300">Sun: 12pm - 9pm</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white">Facebook</a>
              <a href="#" className="text-gray-300 hover:text-white">Instagram</a>
              <a href="#" className="text-gray-300 hover:text-white">Twitter</a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">&copy; 2024 Tasty Bites. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;