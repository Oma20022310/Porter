import React from 'react';
import { Phone, Mail, MessageCircle, Send } from 'lucide-react';

const Contacts = () => {
  return (
    <section id="contacts" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Контакты</h2>
            <p className="text-xl text-gray-600">Свяжитесь с нами удобным для вас способом</p>
          </div>
            
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* Phone */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="flex items-center space-x-4">
                <div className="bg-blue-100 p-4 rounded-full">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Номер для связи</p>
                  <p className="text-xl font-semibold text-gray-900">+996 701 886 591</p>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
              <div className="flex items-center space-x-4">
                <div className="bg-green-100 p-4 rounded-full">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Электронная почта</p>
                  <p className="text-lg font-semibold text-gray-900 break-all">Syimyknurbek.2000@gmail.com</p>
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 md:col-span-2 lg:col-span-1">
              <div className="flex items-center space-x-4">
                <div className="bg-yellow-100 p-4 rounded-full">
                  <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Режим работы</p>
                  <p className="text-xl font-semibold text-gray-900">24/7</p>
                  <p className="text-sm text-gray-600">Без выходных</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* WhatsApp */}
            <a 
              href="https://wa.me/996701886591" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold py-6 px-8 rounded-2xl hover:from-green-600 hover:to-green-700 transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <MessageCircle className="w-6 h-6" />
              <div className="text-left">
                <div className="font-bold text-lg">WhatsApp</div>
                <div className="text-sm opacity-90">+996 701 886 591</div>
              </div>
            </a>
            
            {/* Telegram */}
            <a 
              href="https://t.me/+996701886591" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold py-6 px-8 rounded-2xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <Send className="w-6 h-6" />
              <div className="text-left">
                <div className="font-bold text-lg">Telegram</div>
                <div className="text-sm opacity-90">+996 701 886 591</div>
              </div>
            </a>
            
            {/* Email */}
            <a 
              href="mailto:Syimyknurbek.2000@gmail.com" 
              className="bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold py-6 px-8 rounded-2xl hover:from-purple-600 hover:to-purple-700 transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <Mail className="w-6 h-6" />
              <div className="text-left">
                <div className="font-bold text-lg">Email</div>
                <div className="text-sm opacity-90">Написать письмо</div>
              </div>
            </a>
          </div>

          {/* Quick Call Button */}
          <div className="mt-12 text-center">
            <a 
              href="tel:+996701886591"
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-red-500 to-red-600 text-white font-bold py-4 px-8 rounded-full hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <Phone className="w-6 h-6" />
              <span className="text-lg">Позвонить сейчас: +996 701 886 591</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contacts;