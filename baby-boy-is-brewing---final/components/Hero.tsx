import React from 'react';
import { CoffeeIcon, CoffeeBeanIcon } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-sage opacity-10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-baby-blue opacity-10 rounded-full translate-x-1/3 translate-y-1/3"></div>
      
      <div className="z-10 animate-float flex flex-col items-center">
        <div className="relative mb-6">
          <div className="steam" style={{ animationDelay: '0s' }}>☁️</div>
          <div className="steam" style={{ animationDelay: '0.5s' }}>☁️</div>
          <CoffeeIcon className="w-12 h-12" />
        </div>
        
        <h1 className="text-5xl md:text-8xl font-serif text-gray-800 mb-6 leading-tight">
          <span className="text-baby-blue">A Baby Boy</span> <br />
          <span className="italic text-sage">is Brewing</span>
        </h1>
        
        <div className="w-24 h-px bg-baby-blue mb-6"></div>
        
        <p className="text-lg md:text-xl text-gray-600 max-w-lg font-light leading-relaxed">
          Join us for a morning blend of joy as we celebrate the upcoming arrival of our little bean.
        </p>

        <a href="#rsvp" className="mt-10 px-10 py-4 bg-sage text-white rounded-full hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 font-medium">
          RSVP Today
        </a>
      </div>
      
      {/* Floating Icons leveled symmetrically */}
      <div className="absolute top-32 left-12 opacity-30 animate-float" style={{ animationDelay: '1s' }}>
        <CoffeeBeanIcon className="w-10 h-10 rotate-12" />
      </div>
      <div className="absolute top-32 right-12 opacity-30 animate-float text-3xl" style={{ animationDelay: '2s' }}>
        <span className="drop-shadow-sm">☕</span>
      </div>
      
      <div className="absolute bottom-32 left-12 opacity-40 animate-float text-4xl" style={{ animationDelay: '0.5s' }}>
        <span className="drop-shadow-sm">☕</span>
      </div>
      <div className="absolute bottom-32 right-12 opacity-30 animate-float" style={{ animationDelay: '1.5s' }}>
        <CoffeeBeanIcon className="w-9 h-9 -rotate-45" />
      </div>
    </section>
  );
};

export default Hero;