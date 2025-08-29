import React from 'react';
import { Truck, Phone, Mail, Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3 md:py-4">
          {/* Logo */}
          <a href="#hero" className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Truck className="w-6 h-6 md:w-8 md:h-8 text-white" />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-bold text-gray-900">Gruz_Bishkek</h1>
              <p className="text-xs md:text-sm text-gray-500">Бишкек</p>
            </div>
          </a>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Desktop Contact Info */}
          <div className="hidden lg:flex items-center space-x-6">
            <div className="hidden xl:flex items-center space-x-2">
              <Mail className="w-4 h-4 text-gray-500" />
              <span className="text-xs text-gray-700">Syimyknurbek.2000@gmail.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-700">+996 701 886 591</span>
            </div>
            <a 
              href="https://wa.me/996701886591" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
            >
              WhatsApp
            </a>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:block border-t border-gray-200">
          <div className="flex space-x-6 lg:space-x-8 py-4">
            <a 
              href="#hero" 
              className="font-medium transition-colors text-gray-700 hover:text-blue-600"
            >
              Главная
            </a>
            <a 
              href="#about" 
              className="font-medium transition-colors text-gray-700 hover:text-blue-600"
            >
              О компании
            </a>
            <a 
              href="#services" 
              className="font-medium transition-colors text-gray-700 hover:text-blue-600"
            >
              Услуги
            </a>
            <a 
              href="#pricing" 
              className="font-medium transition-colors text-gray-700 hover:text-blue-600"
            >
              Тарифы
            </a>
            <a 
              href="#contacts" 
              className="font-medium transition-colors text-gray-700 hover:text-blue-600"
            >
              Контакты
            </a>
          </div>
        </nav>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a 
                href="#hero" 
                onClick={closeMenu}
                className="block px-3 py-2 rounded-md text-base font-medium transition-colors text-gray-700 hover:text-blue-600 hover:bg-gray-50"
              >
                Главная
              </a>
              <a 
                href="#about" 
                onClick={closeMenu}
                className="block px-3 py-2 rounded-md text-base font-medium transition-colors text-gray-700 hover:text-blue-600 hover:bg-gray-50"
              >
                О компании
              </a>
              <a 
                href="#services" 
                onClick={closeMenu}
                className="block px-3 py-2 rounded-md text-base font-medium transition-colors text-gray-700 hover:text-blue-600 hover:bg-gray-50"
              >
                Услуги
              </a>
              <a 
                href="#pricing" 
                onClick={closeMenu}
                className="block px-3 py-2 rounded-md text-base font-medium transition-colors text-gray-700 hover:text-blue-600 hover:bg-gray-50"
              >
                Тарифы
              </a>
              <a 
                href="#contacts" 
                onClick={closeMenu}
                className="block px-3 py-2 rounded-md text-base font-medium transition-colors text-gray-700 hover:text-blue-600 hover:bg-gray-50"
              >
                Контакты
              </a>
              
              {/* Mobile Contact Actions */}
              <div className="pt-4 border-t border-gray-200 space-y-2">
                <a 
                  href="tel:+996701886591"
                  className="flex items-center space-x-3 px-3 py-2 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  <Phone className="w-5 h-5 text-green-600" />
                  <span>+996 701 886 591</span>
                </a>
                <a 
                  href="https://wa.me/996701886591" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 px-3 py-2 rounded-md bg-green-600 text-white hover:bg-green-700"
                >
                  <span>💬</span>
                  <span>Написать в WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;