import React, { useState } from 'react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-red-600">Tasty Bites</div>
        <nav className="hidden md:flex space-x-6">
          <a href="#home" className="text-gray-700 hover:text-red-600 transition">Home</a>
          <a href="#menu" className="text-gray-700 hover:text-red-600 transition">Menu</a>
          <a href="#about" className="text-gray-700 hover:text-red-600 transition">About</a>
          <a href="#experience" className="text-gray-700 hover:text-red-600 transition">Experience</a>
          <a href="#contact" className="text-gray-700 hover:text-red-600 transition">Contact</a>
        </nav>
        <div className="flex items-center space-x-4">
          <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition hidden sm:block">Book a Table</button>
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-700">☰</button>
        </div>
      </div>
      {isOpen && (
        <nav className="md:hidden bg-white shadow-md">
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            <a href="#home" className="text-gray-700 hover:text-red-600 transition" onClick={() => setIsOpen(false)}>Home</a>
            <a href="#menu" className="text-gray-700 hover:text-red-600 transition" onClick={() => setIsOpen(false)}>Menu</a>
            <a href="#about" className="text-gray-700 hover:text-red-600 transition" onClick={() => setIsOpen(false)}>About</a>
            <a href="#experience" className="text-gray-700 hover:text-red-600 transition" onClick={() => setIsOpen(false)}>Experience</a>
            <a href="#contact" className="text-gray-700 hover:text-red-600 transition" onClick={() => setIsOpen(false)}>Contact</a>
            <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition self-start">Book a Table</button>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;