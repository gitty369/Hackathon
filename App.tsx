
import React, { useState } from 'react';
import { LanguageSelector } from './components/LanguageSelector';
import { Dashboard } from './components/Dashboard';
import { ChatInterface } from './components/ChatInterface';
import { Language } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'intelligence'>('intelligence');
  const [language, setLanguage] = useState<Language>('en');

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight leading-none">IndicFlow</h1>
              <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">Bharat Funding Intelligence</span>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <nav className="hidden md:flex bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setActiveTab('intelligence')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'intelligence' 
                  ? 'bg-white text-indigo-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Intelligence AI
              </button>
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  activeTab === 'dashboard' 
                  ? 'bg-white text-indigo-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Funding Dashboard
              </button>
            </nav>
            <LanguageSelector currentLang={language} onSelect={setLanguage} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        <div className="mb-8 text-center md:text-left">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-2">
            {activeTab === 'intelligence' ? 'Funding Intelligence Assistant' : 'Venture Capital Trends'}
          </h2>
          <p className="text-slate-500 text-lg">
            {activeTab === 'intelligence' 
              ? 'Real-time multilingual support for Indian founders.' 
              : 'Market insights and investment data for Bharat.'}
          </p>
        </div>

        {activeTab === 'dashboard' ? (
          <Dashboard />
        ) : (
          <ChatInterface currentLang={language} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-slate-400 text-sm">
          <div>© 2024 IndicFlow • Built for Hackathon Excellence</div>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Founder Guides</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
