import React from 'react';
import { CheckCircle, Users, Award, Clock } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4">О компании Gruz_Bishkek</h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Мы — надежная транспортная компания с многолетним опытом работы в сфере грузоперевозок по Бишкеку и Кыргызстану
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-12 md:mb-20">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 md:mb-8">Наша миссия</h3>
            <p className="text-base md:text-lg text-gray-700 mb-4 md:mb-6 leading-relaxed">
              Обеспечить быстрые, надежные и доступные грузоперевозки для жителей и бизнеса Бишкека. 
              Мы стремимся сделать процесс перевозки максимально удобным и безопасным для наших клиентов.
            </p>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed">
              За годы работы мы завоевали доверие тысяч клиентов благодаря профессиональному подходу, 
              современному автопарку и индивидуальному подходу к каждому заказу.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl mt-8 lg:mt-0">
            <img 
              src="https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&w=800" 
              alt="Наша команда" 
              className="w-full rounded-xl"
            />
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <div className="text-center bg-white rounded-2xl p-6 md:p-8 shadow-lg">
            <div className="bg-blue-100 w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 md:w-8 md:h-8 text-blue-600" />
            </div>
            <h4 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">5000+</h4>
            <p className="text-sm md:text-base text-gray-600">Довольных клиентов</p>
          </div>
          
          <div className="text-center bg-white rounded-2xl p-6 md:p-8 shadow-lg">
            <div className="bg-green-100 w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-6 h-6 md:w-8 md:h-8 text-green-600" />
            </div>
            <h4 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">4 года</h4>
            <p className="text-sm md:text-base text-gray-600">Опыта работы</p>
          </div>
          
          <div className="text-center bg-white rounded-2xl p-6 md:p-8 shadow-lg">
            <div className="bg-yellow-100 w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-6 h-6 md:w-8 md:h-8 text-yellow-600" />
            </div>
            <h4 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">24/7</h4>
            <p className="text-sm md:text-base text-gray-600">Работаем круглосуточно</p>
          </div>
          
          <div className="text-center bg-white rounded-2xl p-6 md:p-8 shadow-lg">
            <div className="bg-purple-100 w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-6 h-6 md:w-8 md:h-8 text-purple-600" />
            </div>
            <h4 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">100%</h4>
            <p className="text-sm md:text-base text-gray-600">Гарантия качества</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;