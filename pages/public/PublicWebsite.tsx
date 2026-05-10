
import React from 'react';
import { useData } from '../../context/DataContext';
import HomePage from './HomePage';
import AboutPage from './AboutPage';
import ServicesPage from './ServicesPage';
import BlogPage from './BlogPage';
import ContactPage from './ContactPage';

const Header: React.FC = () => (
  <header className="bg-white shadow-md sticky top-0 z-40">
    <div className="container mx-auto px-6 py-4 flex justify-between items-center">
      <div className="text-2xl font-bold text-gray-800">BusinessCo</div>
      <nav className="hidden md:flex space-x-8">
        <a href="#home" className="text-gray-600 hover:text-indigo-600">Home</a>
        <a href="#about" className="text-gray-600 hover:text-indigo-600">About</a>
        <a href="#services" className="text-gray-600 hover:text-indigo-600">Services</a>
        <a href="#blog" className="text-gray-600 hover:text-indigo-600">Blog</a>
        <a href="#contact" className="text-gray-600 hover:text-indigo-600">Contact</a>
      </nav>
    </div>
  </header>
);

const Footer: React.FC = () => (
  <footer className="bg-gray-800 text-white py-8">
    <div className="container mx-auto px-6 text-center">
      <p>&copy; 2024 BusinessCo. All rights reserved.</p>
    </div>
  </footer>
);

const PublicWebsite: React.FC = () => {
  const { loading } = useData();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-2xl font-semibold">Loading Website...</div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <Header />
      <main>
        <div id="home"><HomePage /></div>
        <div id="about"><AboutPage /></div>
        <div id="services"><ServicesPage /></div>
        <div id="blog"><BlogPage /></div>
        <div id="contact"><ContactPage /></div>
      </main>
      <Footer />
    </div>
  );
};

export default PublicWebsite;
