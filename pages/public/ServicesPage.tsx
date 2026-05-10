
import React from 'react';
import { useData } from '../../context/DataContext';
import { Product } from '../../types';

const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
    <img src={product.imageUrl} alt={product.name} className="w-full h-56 object-cover" />
    <div className="p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
      <p className="text-gray-600 mb-4">{product.description}</p>
      <div className="text-3xl font-bold text-indigo-600">
        ${product.price} <span className="text-lg font-normal text-gray-500">/ month</span>
      </div>
    </div>
  </div>
);

const ServicesPage: React.FC = () => {
  const { products } = useData();

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Our Services</h2>
          <p className="text-gray-600 mt-4 text-lg">Solutions designed to help your business grow.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPage;
