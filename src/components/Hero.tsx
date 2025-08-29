import React from 'react';

const Hero = () => {
  return (
    <section id="hero" className="relative bg-gradient-to-br from-blue-900 via-blue-700 to-indigo-600 min-h-[500px] md:min-h-[700px] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-30"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-5 w-32 h-32 md:top-20 md:left-10 md:w-72 md:h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-20 right-5 w-40 h-40 md:top-40 md:right-10 md:w-96 md:h-96 bg-cyan-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-4 left-10 w-36 h-36 md:-bottom-8 md:left-20 md:w-80 md:h-80 bg-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        {/* Left Content */}
        <div className="text-white">
          <div className="bg-white bg-opacity-10 p-6 md:p-10 rounded-2xl md:rounded-3xl backdrop-blur-lg border border-white border-opacity-20 shadow-2xl">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 md:mb-8 leading-tight">
              <span className="text-yellow-300 drop-shadow-lg">Gruz_Bishkek</span>
            </h1>
            <div className="space-y-3 md:space-y-5 text-base md:text-xl leading-relaxed">
              <p className="text-blue-100">Надёжные грузоперевозки по Бишкеку и Чуйской области.</p>
              <p className="text-blue-100">Быстро, качественно, с гарантией сохранности груза.</p>
              <div className="mt-6 md:mt-8 p-3 md:p-4 bg-yellow-400 bg-opacity-20 rounded-xl border-l-4 border-yellow-300">
                <p className="font-bold text-yellow-200 text-xl md:text-2xl">От 900 сом/час</p>
                <p className="text-yellow-100 text-sm md:text-lg">Работаем 24/7 без выходных</p>
              </div>
            </div>
            
            <div className="mt-6 md:mt-8 flex flex-col sm:flex-row gap-3 md:gap-4">
              <button 
                onClick={() => window.open('https://wa.me/996701886591?text=Здравствуйте! Хочу заказать грузоперевозку', '_blank')}
                className="bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold py-3 md:py-4 px-6 md:px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg text-sm md:text-base"
              >
                Заказать сейчас
              </button>
              <button 
                onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-white text-white hover:bg-white hover:text-gray-900 font-semibold py-3 md:py-4 px-6 md:px-8 rounded-xl transition-all duration-300 text-sm md:text-base"
              >
                Рассчитать стоимость
              </button>
            </div>
          </div>
        </div>

        {/* Right Content - Truck Image */}
        <div className="flex justify-center lg:justify-end mt-8 lg:mt-0">
          <div className="relative">
            <img 
              src="https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=800" 
              alt="Портер такси" 
              className="w-full max-w-sm md:max-w-lg rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute -bottom-2 -right-2 md:-bottom-4 md:-right-4 bg-yellow-400 text-gray-900 p-2 md:p-4 rounded-xl shadow-lg">
              <p className="font-bold text-sm md:text-lg">Грузоподъёмность</p>
              <p className="text-lg md:text-2xl font-black">1.5 тонны</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;