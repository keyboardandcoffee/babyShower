import React from 'react';
import { EVENT_DETAILS } from '../constants';

const EventDetails: React.FC = () => {
  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Reverted image path to what it was before the Step 2 correction */}
        <div className="rounded-2xl overflow-hidden shadow-2xl transition-transform duration-500 hover:scale-[1.02]">
          <img 
            src="/invite.jpg" 
            alt="Cozy Coffee Scene" 
            className="w-full h-[400px] object-cover"
          />
        </div>
        
        <div className="space-y-8 pl-0 md:pl-8">
          <div>
            <h2 className="text-4xl font-serif text-gray-800 mb-2">The Perfect Blend</h2>
            <div className="w-16 h-1 bg-baby-blue"></div>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <span className="text-2xl" aria-hidden="true">📅</span>
              <div>
                <h4 className="font-semibold text-gray-800">When</h4>
                <p className="text-gray-600">{EVENT_DETAILS.date}</p>
                <p className="text-gray-600">{EVENT_DETAILS.time}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <span className="text-2xl" aria-hidden="true">📍</span>
              <div>
                <h4 className="font-semibold text-gray-800">Where</h4>
                <p className="text-gray-600 font-medium">{EVENT_DETAILS.location}</p>
                <p className="text-gray-600">{EVENT_DETAILS.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="text-2xl" aria-hidden="true">🧸</span>
              <div>
                <h4 className="font-semibold text-gray-800">Theme</h4>
                <p className="text-gray-600">A cozy "Baby Boy is Brewing" celebration. Come as you are, caffeine provided!</p>
              </div>
            </div>
          </div>

          <div className="pt-4">
             <a href="#rsvp" className="inline-block px-8 py-3 bg-sage text-white rounded-full hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
               RSVP
             </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventDetails;