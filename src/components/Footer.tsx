import React from 'react';
import { Truck, MessageCircle, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-100 py-6 md:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Truck className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <div>
              <h3 className="text-base md:text-lg font-bold text-gray-900">Gruz_Bishkek</h3>
              <p className="text-xs md:text-sm text-gray-500">Бишкек</p>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-sm md:text-base text-gray-600">
              Gruz_Bishkek © 2020-2024 Все права защищены
            </p>
          </div>

          {/* Social Links */}
          <div className="flex space-x-3 md:space-x-4">
            <a 
              href="https://wa.me/996701886591" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white p-2 md:p-3 rounded-full transition-colors"
            >
              <MessageCircle className="w-4 h-4 md:w-5 md:h-5" />
            </a>
            <a 
              href="https://t.me/+996701886591" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-blue-500 hover:bg-blue-600 text-white p-2 md:p-3 rounded-full transition-colors"
            >
              <Send className="w-4 h-4 md:w-5 md:h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;