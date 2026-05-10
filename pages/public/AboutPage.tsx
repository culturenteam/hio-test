
import React from 'react';
import { useData } from '../../context/DataContext';

const AboutPage: React.FC = () => {
  const { pageContent } = useData();
  
  if (!pageContent) return null;

  const { title, content } = pageContent.about;

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">{title}</h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            {content}
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
