import React from 'react';
import shoppingHero from '../assets/shopping-hero.jpg';

const Hero: React.FC = () => {
  return (
    <section className="bg-blue-50 py-16">
  <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
    <div className="md:w-1/2 text-center md:text-left">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
        Bienvenido a <span className="text-blue-600 underline underline-offset-4">BaraOferta</span>
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        Los mejores productos a precios increíbles.
      </p>
      <a
        href="#productos"
        className="bg-blue-600 text-white px-6 py-3 rounded-xl text-lg font-medium hover:bg-blue-700 transition-transform transform hover:scale-105"
      >
        Ver productos
      </a>
    </div>
    <div className="md:w-1/2 mt-10x md:mt-0">
      <img src={shoppingHero} alt="Compras en línea" className="w-full max-w-md mx-auto" />
    </div>
  </div>
</section>

  );
};

export default Hero;
