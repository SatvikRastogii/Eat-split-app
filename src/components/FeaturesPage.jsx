import React, { useState, useEffect } from 'react';
import { Split, Users, Calculator, Eye, Layout, Clock, Shield, Smartphone } from 'lucide-react';

function FeaturesPage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: <Split className="w-8 h-8" />,
      title: "Easy Bill Splitting",
      description: "Split bills effortlessly among any number of participants with just a few clicks",
      color: "from-blue-400 to-blue-600"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Multiple Participants",
      description: "Add and manage any number of participants with their individual contributions",
      color: "from-purple-400 to-purple-600"
    },
    {
      icon: <Calculator className="w-8 h-8" />,
      title: "Automatic Calculations",
      description: "Get instant calculations for equal shares and individual balances",
      color: "from-green-400 to-green-600"
    },
    {
      icon: <Eye className="w-8 h-8" />,
      title: "Clear Overview",
      description: "See who owes what at a glance with an intuitive visual interface",
      color: "from-red-400 to-red-600"
    },
    {
      icon: <Layout className="w-8 h-8" />,
      title: "Intuitive Design",
      description: "Enjoy a clean and user-friendly interface that's easy to navigate",
      color: "from-yellow-400 to-yellow-600"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Real-time Updates",
      description: "Watch calculations update instantly as you add or modify entries",
      color: "from-indigo-400 to-indigo-600"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className={`max-w-6xl mx-auto transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-6">
            Powerful Features
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to split bills fairly and efficiently with your friends and groups
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 
                ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${feature.color} p-4 mb-6 text-white transform hover:rotate-12 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Mobile Responsive</h2>
              <p className="text-gray-600 mb-6">
                Access all features on any device - desktop, tablet, or mobile. The interface adapts 
                perfectly to your screen size for the best experience.
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-blue-600">
                  <Smartphone className="w-5 h-5" />
                  <span className="font-medium">Mobile Ready</span>
                </div>
                <div className="flex items-center gap-2 text-green-600">
                  <Shield className="w-5 h-5" />
                  <span className="font-medium">Secure</span>
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="space-y-4">
                <div className="h-2 bg-blue-100 rounded-full w-3/4"></div>
                <div className="h-2 bg-blue-100 rounded-full w-1/2"></div>
                <div className="h-2 bg-blue-100 rounded-full w-5/6"></div>
                <div className="h-2 bg-blue-100 rounded-full w-2/3"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FeaturesPage;
