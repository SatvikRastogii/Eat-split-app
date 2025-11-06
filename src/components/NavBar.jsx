import React from 'react';
import { Users, Calculator, BookOpen, Code, Lightbulb, Home } from 'lucide-react';

function NavBar({ currentView, setCurrentView }) {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentView('home')}>
            <Users className="w-6 h-6 text-blue-600" />
            <span className="text-xl font-bold text-gray-800">
              Eat & Split
            </span>
          </div>
          <div className="flex gap-3 flex-wrap">
            <button
              onClick={() => setCurrentView('home')}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-100 transition-colors ${
                currentView === 'home' ? 'bg-blue-600 text-white' : 'text-gray-700'
              }`}
            >
              <Home className="w-4 h-4" />
              Home
            </button>
            <button
              onClick={() => setCurrentView('demo')}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-100 transition-colors ${
                currentView === 'demo' ? 'bg-blue-600 text-white' : 'text-gray-700'
              }`}
            >
              <Calculator className="w-4 h-4" />
              Demo
            </button>
            <button
              onClick={() => setCurrentView('about')}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-100 transition-colors ${
                currentView === 'about' ? 'bg-blue-600 text-white' : 'text-gray-700'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              About
            </button>
            <button
              onClick={() => setCurrentView('features')}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-100 transition-colors ${
                currentView === 'features' ? 'bg-blue-600 text-white' : 'text-gray-700'
              }`}
            >
              <Lightbulb className="w-4 h-4" />
              Features
            </button>
            <button
              onClick={() => setCurrentView('technical')}
              className={`px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-100 transition-colors ${
                currentView === 'technical' ? 'bg-blue-600 text-white' : 'text-gray-700'
              }`}
            >
              <Code className="w-4 h-4" />
              Technical
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;