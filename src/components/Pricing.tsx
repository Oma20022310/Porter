import React from 'react';
import { Truck, Users, Calculator, MessageCircle } from 'lucide-react';

const Pricing = () => {
  return (
    <section id="pricing" className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
            НАШИ ТАРИФЫ
            <div className="w-24 h-1 bg-yellow-400 mx-auto mt-4"></div>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Прозрачные цены на все виды услуг
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-12">
          {/* Портер */}
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300 border-2 border-blue-500">
            <div className="text-center mb-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Портер</h3>
              <p className="text-gray-600">Автомобиль с водителем</p>
            </div>
            
            <div className="text-center mb-6">
              <span className="text-2xl md:text-3xl font-bold text-blue-600">от 700</span>
              <span className="text-lg text-gray-600"> сом/час</span>
            </div>
            
            <ul className="space-y-3 mb-8">
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-gray-700">Грузоподъемность до 1.5 тонн</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-gray-700">По городу Бишкек</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-gray-700">Опытный водитель</span>
              </li>
            </ul>
            
            <button 
              onClick={() => window.open('https://wa.me/996701886591?text=Здравствуйте! Хочу заказать портер', '_blank')}
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-xl hover:bg-blue-700 transition-colors font-semibold"
            >
              Заказать
            </button>
          </div>

          {/* Услуги грузчиков */}
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300 border-2 border-green-500">
            <div className="text-center mb-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Услуги грузчиков</h3>
              <p className="text-gray-600">Профессиональные грузчики</p>
            </div>
            
            <div className="text-center mb-6">
              <span className="text-2xl md:text-3xl font-bold text-green-600">от 400</span>
              <span className="text-lg text-gray-600"> сом и выше</span>
            </div>
            
            <ul className="space-y-3 mb-8">
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-700">Погрузка/разгрузка</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-700">Подъем на этаж</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-700">Упаковка груза</span>
              </li>
            </ul>
            
            <button 
              onClick={() => window.open('https://wa.me/996701886591?text=Здравствуйте! Нужны услуги грузчиков', '_blank')}
              className="w-full bg-green-600 text-white py-3 px-6 rounded-xl hover:bg-green-700 transition-colors font-semibold"
            >
              Заказать
            </button>
          </div>

          {/* Цена договорная */}
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300 border-2 border-yellow-500">
            <div className="text-center mb-6">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calculator className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Индивидуальный расчет</h3>
              <p className="text-gray-600">Для сложных заказов</p>
            </div>
            
            <div className="text-center mb-6">
              <span className="text-2xl md:text-3xl font-bold text-yellow-600">Цена</span>
              <span className="text-lg text-gray-600"> договорная</span>
            </div>
            
            <ul className="space-y-3 mb-8">
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-gray-700">Межгород перевозки</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-gray-700">Крупногабаритные грузы</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-gray-700">Специальные условия</span>
              </li>
            </ul>
            
            <button 
              onClick={() => window.open('https://wa.me/996701886591?text=Здравствуйте! Нужен индивидуальный расчет стоимости', '_blank')}
              className="w-full bg-yellow-600 text-white py-3 px-6 rounded-xl hover:bg-yellow-700 transition-colors font-semibold"
            >
              Узнать цену
            </button>
          </div>
        </div>

        {/* Contact for pricing */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 md:p-8 text-white text-center">
          <h3 className="text-xl md:text-2xl font-bold mb-4">Нужна консультация по ценам?</h3>
          <p className="text-blue-100 mb-6">Свяжитесь с нами для получения точной стоимости услуг</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:+996701886591"
              className="bg-white text-blue-600 px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors font-semibold inline-flex items-center justify-center space-x-2"
            >
              <span>📞</span>
              <span>+996 701 886 591</span>
            </a>
            <button 
              onClick={() => window.open('https://wa.me/996701886591?text=Здравствуйте! Хочу узнать стоимость услуг', '_blank')}
              className="bg-green-500 text-white px-6 py-3 rounded-xl hover:bg-green-600 transition-colors font-semibold inline-flex items-center justify-center space-x-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;