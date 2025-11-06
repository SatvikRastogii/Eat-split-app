import React, { useState } from 'react';
import NavBar from './components/NavBar';
import HomePage from './components/HomePage';
import AboutPage from './components/AboutPage';
import FeaturesPage from './components/FeaturesPage';
import TechnicalPage from './components/TechnicalPage';
import DemoPage from './components/DemoPage';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [participants, setParticipants] = useState([]);
  const [name, setName] = useState('');
  const [contribution, setContribution] = useState('');
  const [totalBill, setTotalBill] = useState('');
  const [showResults, setShowResults] = useState(false);

  const addParticipant = () => {
    if (name.trim() && contribution && parseFloat(contribution) >= 0) {
      setParticipants([
        ...participants,
        {
          id: Date.now(),
          name: name.trim(),
          contribution: parseFloat(contribution)
        }
      ]);
      setName('');
      setContribution('');
      setShowResults(false);
    }
  };

  const removeParticipant = (id) => {
    setParticipants(participants.filter(p => p.id !== id));
    setShowResults(false);
  };

  const calculateSplit = () => {
    if (participants.length === 0 || !totalBill) return null;

    const bill = parseFloat(totalBill);
    const equalShare = bill / participants.length;
    
    return participants.map(p => ({
      ...p,
      equalShare,
      balance: p.contribution - equalShare,
      owes: p.contribution < equalShare,
      amount: Math.abs(p.contribution - equalShare)
    }));
  };

  const handleCalculate = () => {
    if (participants.length > 0 && totalBill) {
      setShowResults(true);
    }
  };

  const results = showResults ? calculateSplit() : null;
  const totalContributions = participants.reduce((sum, p) => sum + p.contribution, 0);

  const appState = {
    participants,
    name,
    setName,
    contribution,
    setContribution,
    totalBill,
    setTotalBill,
    showResults,
    results,
    totalContributions,
    addParticipant,
    removeParticipant,
    handleCalculate,
    setShowResults
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar currentView={currentView} setCurrentView={setCurrentView} />
      {currentView === 'home' && <HomePage setCurrentView={setCurrentView} />}
      {currentView === 'about' && <AboutPage />}
      {currentView === 'features' && <FeaturesPage />}
      {currentView === 'technical' && <TechnicalPage />}
      {currentView === 'demo' && <DemoPage {...appState} />}
    </div>
  );
}

export default App;