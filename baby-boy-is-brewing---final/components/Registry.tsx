import React from 'react';
import { REGISTRY_LINKS } from '../constants';

const Registry: React.FC = () => {
  return (
    <section className="py-20 bg-transparent">
      <div className="max-w-4xl mx-auto text-center px-4">
        <h2 className="text-4xl font-serif text-gray-800 mb-4">Stocking the Nursery</h2>
        <p className="text-gray-600 mb-2 max-w-md mx-auto">
           Your presence is the greatest gift, but if you wish to help us prepare, we are registered at the following places:
        </p>
        <p className="text-red-600 mb-12 text-sm italic font-medium">
          Note: Bring diapers of all sizes for a chance to win a prize!
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {REGISTRY_LINKS.map((item, idx) => (
            <a 
              key={idx}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-10 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center group border border-gray-100"
            >
              <div className="w-20 h-20 mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <img 
                  src={item.icon} 
                  alt={item.store} 
                  className="max-w-full max-h-full object-contain"
                  onError={(e) => {
                    // Fallback for Target if the specific wikimedia thumbnail fails
                    if (item.store.includes('Target')) {
                      (e.target as HTMLImageElement).src = 'https://cdn-icons-png.flaticon.com/512/825/825561.png';
                    }
                  }}
                />
              </div>
              <span className="font-medium text-gray-700 text-lg">{item.store}</span>
              <span className="text-xs text-sage mt-2 font-semibold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">View Registry</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Registry;