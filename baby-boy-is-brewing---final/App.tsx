
import React, { useState } from 'react';
import Hero from './components/Hero';
import EventDetails from './components/EventDetails';
import Registry from './components/Registry';
import RSVPForm from './components/RSVPForm';
import GuestList from './components/GuestList';

const HOST_PASSWORD = "babybrew2026";

const App: React.FC = () => {
  const [showDashboard, setShowDashboard] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [showPasswordPrompt, setShowPasswordPrompt] = useState(false);
  const [error, setError] = useState('');

  const handleHostAccessClick = () => {
    if (isAuthenticated) {
      setShowDashboard(!showDashboard);
    } else {
      setShowPasswordPrompt(true);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === HOST_PASSWORD) {
      setIsAuthenticated(true);
      setShowDashboard(true);
      setShowPasswordPrompt(false);
      setError('');
    } else {
      setError('Incorrect password');
      setPasswordInput('');
    }
  };

  return (
    <div className="min-h-screen">
      {/* Subtle background texture overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]"></div>
      
      <main>
        {showPasswordPrompt ? (
          <div className="min-h-screen bg-sage bg-opacity-5 flex items-center justify-center px-4">
            <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-sm w-full text-center border border-sage border-opacity-20">
              <div className="text-4xl mb-4">🔐</div>
              <h2 className="text-2xl font-serif text-gray-800 mb-6">Host Authentication</h2>
              <form onSubmit={handleLogin} className="space-y-4">
                <input 
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter Password"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-sage focus:ring-1 focus:ring-sage outline-none text-center"
                  autoFocus
                />
                {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
                <button 
                  type="submit"
                  className="w-full py-3 bg-sage text-white rounded-xl font-medium hover:bg-opacity-90 transition-all shadow-md"
                >
                  Unlock Dashboard
                </button>
                <button 
                  type="button"
                  onClick={() => setShowPasswordPrompt(false)}
                  className="text-xs text-gray-400 hover:text-gray-600 underline mt-4 block mx-auto"
                >
                  Cancel
                </button>
              </form>
            </div>
          </div>
        ) : !showDashboard ? (
          <>
            <Hero />
            <div className="relative">
                {/* Visual transition separator */}
                <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-transparent pointer-events-none"></div>
                <EventDetails />
                <Registry />
                <RSVPForm />
            </div>
          </>
        ) : (
          <div className="min-h-screen bg-sage bg-opacity-5 py-20 px-4">
            <div className="max-w-5xl mx-auto">
              <button 
                onClick={() => setShowDashboard(false)}
                className="mb-8 flex items-center gap-2 text-sage hover:text-opacity-80 font-medium"
              >
                ← Back to Invitation
              </button>
              <GuestList />
            </div>
          </div>
        )}
      </main>

      <footer className="py-12 text-center border-t border-gray-200">
        <p className="font-serif text-2xl text-sage mb-2 italic">Baby Boy is Brewing</p>
        <p className="text-gray-400 text-sm font-light uppercase tracking-widest">KNo Web Designs</p>
        <p className="text-gray-400 text-sm font-light uppercase tracking-widest">Est. 2025</p>
        
        <div className="mt-8 flex justify-center gap-4 text-gray-300">
            <span>☕</span>
            <span>🧸</span>
            <span>🍃</span>
        </div>

        <div className="mt-12">
          <button 
            onClick={handleHostAccessClick}
            className="text-[10px] text-gray-300 uppercase tracking-[0.2em] hover:text-sage transition-colors"
          >
            {showDashboard ? "Exit Dashboard" : "Host Access"}
          </button>
        </div>
      </footer>
      
      {/* Sticky Bottom Bar for Mobile Navigation */}
      {!showDashboard && !showPasswordPrompt && (
        <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
          <a 
            href="#rsvp" 
            className="bg-baby-blue text-white px-8 py-3 rounded-full shadow-2xl font-medium tracking-wide flex items-center gap-2"
          >
            <span>RSVP Now</span>
            <span>→</span>
          </a>
        </div>
      )}
    </div>
  );
};

export default App;
