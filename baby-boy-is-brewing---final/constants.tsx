
import React from 'react';

// PASTE YOUR GOOGLE WEB APP URL HERE
export const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbwmetz0DTPY8KeEWSCeDtwuMDYJLholQ_h10t5xXqwGrLOLh7pMk8d5aO5dGbRoeXTV/exec"; 

export const EVENT_DETAILS = {
  date: "Saturday, January 31, 2026",
  time: "11:00 AM - 3:00 PM",
  location: "TBD (DFW)",
  address: ""
};

export const REGISTRY_LINKS = [
  {
    store: "Amazon Baby Registry",
    url: "https://www.amazon.com/baby-reg/frida-nolley-march-2026-hurst/2WO20AQUH48SX",
    icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/1024px-Amazon_logo.svg.png"
  },
  {
    store: "Target Registry",
    url: "https://www.target.com/gift-registry/gift/Frida-Kenneth-Registry",
    icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Target_logo.svg/600px-Target_logo.svg.png"
  }
];

export const CoffeeIcon = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg className={`${className} text-sage`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M18 8h1a4 4 0 110 8h-1M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"></path>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 1v4M15 1v4M12 1v4"></path>
  </svg>
);

export const LeafIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={`${className} text-baby-blue`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 12c0 1.66-4 3-4 3s-1.34 4-3 4-3-4-3-4-4-1.34-4-3 4-3 4-3 1.34-4 3-4 3 4 3 4 4 1.34 4 3z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 12c0-4 3-7 3-7M12 12c-4 0-7-3-7-3" />
  </svg>
);

export const CoffeeBeanIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Main Bean Body */}
    <path 
      d="M78 22C68 12 50 12 38 18C26 24 18 38 18 54C18 70 26 84 42 90C58 96 78 88 88 74C98 60 88 32 78 22Z" 
      fill="#4B2C20" 
    />
    {/* Lighter Side Highlight */}
    <path 
      d="M70 28C62 20 48 20 38 25C28 30 22 42 22 56C22 70 28 82 42 86" 
      fill="#633C2D" 
    />
    {/* Center S-Curve Crease */}
    <path 
      d="M72 26C68 34 56 46 52 56C48 66 52 78 46 88" 
      stroke="#2A1810" 
      strokeWidth="4" 
      strokeLinecap="round" 
    />
    {/* Surface Highlights */}
    <circle cx="32" cy="48" r="4" fill="#8B5E4A" opacity="0.4" />
    <circle cx="36" cy="42" r="2" fill="#8B5E4A" opacity="0.3" />
    <path 
      d="M76 60C72 70 60 76 56 78" 
      stroke="#8B5E4A" 
      strokeWidth="2" 
      strokeLinecap="round" 
      opacity="0.3"
    />
  </svg>
);
