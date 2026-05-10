
import React from 'react';
import { useData } from '../../context/DataContext';

const HomePage: React.FC = () => {
  const { pageContent } = useData();

  if (!pageContent) return null;

  const { heroTitle, heroSubtitle } = pageContent.home;

  return (
    <section className="bg-indigo-700 text-white">
      <div className="container mx-auto px-6 py-24 md:py-32 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">{heroTitle}</h1>
        <p className="text-lg md:text-xl text-indigo-200 max-w-3xl mx-auto">{heroSubtitle}</p>
        <a href="#contact" className="mt-8 inline-block bg-white text-indigo-600 font-bold py-3 px-8 rounded-lg text-lg hover:bg-gray-100 transition-colors">
          Get in Touch
        </a>
      </div>
    </section>
  );
};

export default HomePage;
