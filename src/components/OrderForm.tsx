import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Phone } from 'lucide-react';

const OrderForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone: '+996 ',
    agreed: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Перенаправляем на страницу заказа с предзаполненными данными
    navigate(`/order?tariff=standard&name=${encodeURIComponent(formData.name)}&phone=${encodeURIComponent(formData.phone)}`);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <section id="order" className="relative bg-gradient-to-br from-indigo-900 via-blue-800 to-purple-900 py-12 md:py-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-20"></div>
        <div className="absolute top-5 right-5 w-32 h-32 md:top-10 md:right-10 md:w-64 md:h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-5 left-5 w-40 h-40 md:bottom-10 md:left-10 md:w-80 md:h-80 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="text-white relative z-10">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-6 md:mb-8 leading-tight">Готовы заказать перевозку?</h2>
            <p className="text-base md:text-xl mb-8 md:mb-10 opacity-90 leading-relaxed">
              Оставьте заявку, и наш менеджер свяжется с вами в течение 5 минут для уточнения деталей
            </p>
            
            <div className="space-y-6 md:space-y-8">
              <div className="flex items-start space-x-6">
                <CheckCircle className="w-6 h-6 md:w-8 md:h-8 text-yellow-400 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg md:text-2xl font-semibold mb-2 md:mb-3">Точный расчёт стоимости</h3>
                  <p className="text-sm md:text-lg opacity-80">Определим цену с учётом всех особенностей вашего заказа</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-6">
                <CheckCircle className="w-6 h-6 md:w-8 md:h-8 text-yellow-400 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg md:text-2xl font-semibold mb-2 md:mb-3">Индивидуальный подход</h3>
                  <p className="text-sm md:text-lg opacity-80">Подберём оптимальный тариф и время выполнения работ</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-6">
                <CheckCircle className="w-6 h-6 md:w-8 md:h-8 text-yellow-400 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-lg md:text-2xl font-semibold mb-2 md:mb-3">Быстрая подача</h3>
                  <p className="text-sm md:text-lg opacity-80">Автомобиль прибудет к вам в течение 30-60 минут</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Form */}
          <div className="bg-white rounded-2xl md:rounded-3xl p-6 md:p-10 shadow-2xl relative z-10 border border-gray-100 mt-8 lg:mt-0">
            <div className="text-center mb-8">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Оставить заявку</h3>
              <p className="text-sm md:text-base text-gray-600">Заполните форму для быстрого расчёта</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 md:mb-3">Ваше имя</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Введите ваше имя"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 md:px-6 py-3 md:py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-base md:text-lg transition-all duration-300"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 md:mb-3">Номер телефона</label>
                <div className="flex items-center">
                  <span className="bg-red-500 text-white px-3 md:px-4 py-3 md:py-4 rounded-l-xl font-semibold text-sm md:text-base">
                    🇰🇬
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+996 (555) 123-456"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="flex-1 px-4 md:px-6 py-3 md:py-4 border-2 border-l-0 border-gray-200 rounded-r-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none text-base md:text-lg transition-all duration-300"
                    required
                  />
                </div>
              </div>

              <div className="flex items-start space-x-3 md:space-x-4 p-3 md:p-4 bg-gray-50 rounded-xl">
                <input
                  type="checkbox"
                  name="agreed"
                  id="agreed"
                  checked={formData.agreed}
                  onChange={handleInputChange}
                  className="mt-0.5 md:mt-1 w-4 h-4 md:w-5 md:h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-200"
                  required
                />
                <label htmlFor="agreed" className="text-xs md:text-sm text-gray-700 leading-relaxed">
                  Я согласен на обработку персональных данных в соответствии с 
                  <a href="#" className="text-blue-600 hover:underline ml-1">политикой конфиденциальности</a>
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 md:py-5 px-6 md:px-8 rounded-xl transition-all duration-300 text-base md:text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Перейти к оформлению заказа
              </button>
              
              <p className="text-center text-xs md:text-sm text-gray-500 mt-4">
                Или позвоните нам прямо сейчас: 
                <a href="tel:+996701886591" className="text-blue-600 font-semibold hover:underline ml-1">
                  +996 701 886 591
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderForm;