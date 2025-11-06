import React, { useState, useEffect } from 'react';
import { Users, Calculator, Target, ChevronDown, Star } from 'lucide-react';

function HomePage({ setCurrentView }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className={`text-center mb-16 transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="relative inline-block">
            <div className="inline-block p-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mb-6 shadow-lg transform hover:scale-105 transition-transform duration-300">
              <Users className="w-16 h-16 text-white animate-pulse" />
            </div>
            <div className="absolute -top-2 -right-2">
              <Star className="w-8 h-8 text-yellow-400 animate-spin-slow" />
            </div>
          </div>
          <h1 className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-4">
            Eat & Split App
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            The Ultimate Bill-Splitting Solution for Modern Groups
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => setCurrentView('demo')}
              className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 font-semibold w-64 sm:w-auto"
            >
              <span className="flex items-center justify-center">
                Try Live Demo
                <ChevronDown className="w-5 h-5 ml-2 group-hover:animate-bounce" />
              </span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 rounded-lg transition-opacity duration-300"></div>
            </button>
            <button
              onClick={() => setCurrentView('about')}
              className="px-8 py-4 bg-white text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition-all duration-300 font-semibold hover:shadow-lg w-64 sm:w-auto"
            >
              Learn More
            </button>
          </div>
        </div>

        <div className={`grid md:grid-cols-3 gap-6 mb-12 transition-all duration-1000 delay-300 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-100">
            <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center mb-6 transform hover:rotate-12 transition-transform duration-300">
              <Target className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Fair Splitting</h3>
            <p className="text-gray-600 leading-relaxed">Automatically calculates equal shares and determines who owes whom with perfect accuracy</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-100">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center mb-6 transform hover:rotate-12 transition-transform duration-300">
              <Calculator className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Real-Time Calculation</h3>
            <p className="text-gray-600 leading-relaxed">Watch your bill splits update instantly as you add participants and contributions</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-100">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center mb-6 transform hover:rotate-12 transition-transform duration-300">
              <Users className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-3">User-Friendly</h3>
            <p className="text-gray-600 leading-relaxed">Enjoy a clean, intuitive interface designed for the best possible user experience</p>
          </div>
        </div>

        <div className={`bg-white rounded-xl shadow-xl p-8 transition-all duration-1000 delay-500 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-8 text-center">
            Project Overview
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <span className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-red-600 font-bold">!</span>
                </span>
                Problem Statement
              </h3>
              <p className="text-gray-700 leading-relaxed">
                In today's social dining scenarios, determining individual payments becomes complex and time-consuming. 
                Manual calculations are prone to errors, leading to awkward situations and potential disputes among friends.
              </p>
            </div>
            <div className="p-6 bg-gradient-to-br from-green-50 to-teal-50 rounded-xl">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4 flex items-center">
                <span className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-green-600 font-bold">✓</span>
                </span>
                Our Solution
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Eat & Split revolutionizes bill splitting with smart automation and perfect accuracy. 
                Our app ensures transparency, eliminates calculation errors, and maintains harmony in group payments.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;