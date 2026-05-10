
import React from 'react';
import { useData } from '../../context/DataContext';

const ContactPage: React.FC = () => {
  const { pageContent } = useData();

  if (!pageContent) return null;

  const { email, phone } = pageContent.contact;

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Contact Us</h2>
          <p className="text-gray-600 mt-4 text-lg">We'd love to hear from you. Get in touch with us today!</p>
        </div>
        <div className="max-w-lg mx-auto text-center">
            <div className="bg-gray-100 p-8 rounded-lg shadow-md">
                <p className="text-lg text-gray-700 mb-2">
                    <strong>Email:</strong> <a href={`mailto:${email}`} className="text-indigo-600">{email}</a>
                </p>
                <p className="text-lg text-gray-700">
                    <strong>Phone:</strong> <a href={`tel:${phone}`} className="text-indigo-600">{phone}</a>
                </p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;
