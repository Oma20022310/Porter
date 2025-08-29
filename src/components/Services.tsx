import React from 'react';
import { Truck, Users, Package, Zap, Home, Wrench, Clock, MapPin } from 'lucide-react';

const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Портер Такси',
      description: 'Быстрая доставка грузов по городу',
      image: 'https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: <Truck className="w-8 h-8 text-blue-600" />
    },
    {
      id: 2,
      title: 'Переезды в Бишкеке',
      description: 'Профессиональная помощь при переезде',
      image: 'https://images.pexels.com/photos/7464230/pexels-photo-7464230.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: <Home className="w-8 h-8 text-green-600" />
    },
    {
      id: 3,
      title: 'Услуги грузчиков',
      description: 'Опытные грузчики для любых задач',
      image: 'https://images.pexels.com/photos/4246120/pexels-photo-4246120.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: <Users className="w-8 h-8 text-red-600" />
    },
    {
      id: 4,
      title: 'Грузоперевозки по Кыргызстану',
      description: 'Доставка по всей республике',
      image: 'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: <MapPin className="w-8 h-8 text-purple-600" />
    },
    {
      id: 5,
      title: 'Доставка грузов',
      description: 'Надежная доставка любых грузов',
      image: 'https://images.pexels.com/photos/4246119/pexels-photo-4246119.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: <Package className="w-8 h-8 text-yellow-600" />
    },
    {
      id: 6,
      title: 'Экспресс перевозки',
      description: 'Срочная доставка в кратчайшие сроки',
      image: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: <Zap className="w-8 h-8 text-orange-600" />
    },
    {
      id: 7,
      title: 'Доставка посылок',
      description: 'Быстрая и безопасная доставка',
      image: 'https://images.pexels.com/photos/4246266/pexels-photo-4246266.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: <Package className="w-8 h-8 text-indigo-600" />
    },
    {
      id: 8,
      title: 'Аренда Спец-Техники',
      description: 'Специализированная техника в аренду',
      image: 'https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=400',
      icon: <Wrench className="w-8 h-8 text-teal-600" />
    }
  ];

  return (
    <section id="services" className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">
            НАШИ УСЛУГИ
            <div className="w-24 h-1 bg-yellow-400 mx-auto mt-4"></div>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Полный спектр транспортных услуг для частных лиц и организаций
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service) => (
            <div key={service.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-gray-100">
              <div className="relative">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4 bg-white p-2 rounded-full shadow-lg">
                  {service.icon}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 text-center">
                  {service.title}
                </h3>
                <p className="text-sm md:text-base text-gray-600 text-center">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;