
import React, { useState } from 'react';
import { RSVPData } from '../types';
import { GOOGLE_SHEET_URL } from '../constants';

const RSVPForm: React.FC = () => {
  const [formData, setFormData] = useState<RSVPData>({
    name: '',
    email: '',
    phone: '',
    count: 1,
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      if (GOOGLE_SHEET_URL) {
        try {
          await fetch(GOOGLE_SHEET_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
          });
        } catch (sheetError) {
          console.error("Error sending to Google Sheet:", sheetError);
        }
      }
      
      const existingRSVPs = JSON.parse(localStorage.getItem('baby_shower_rsvps') || '[]');
      const newRSVP = {
        ...formData,
        id: Date.now(),
        dateSubmitted: new Date().toISOString()
      };
      localStorage.setItem('baby_shower_rsvps', JSON.stringify([...existingRSVPs, newRSVP]));

      await new Promise(resolve => setTimeout(resolve, 800));
      setIsSubmitted(true);
    } catch (error) {
      console.error("Submission error:", error);
      alert("Something went wrong. Please try again!");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <section id="rsvp" className="py-24 px-4">
        <div className="max-w-md mx-auto text-center space-y-6">
          <div className="text-6xl mb-4 text-baby-blue">🍼</div>
          <h2 className="text-4xl font-serif text-gray-800">You're on the Guest List!</h2>
          <p className="text-gray-600">We can't wait to see you there, {formData.name}.</p>
          
          <div className="pt-4">
            <button 
              onClick={() => setIsSubmitted(false)}
              className="text-sm text-sage underline hover:text-opacity-80 transition-colors"
            >
              Need to edit your RSVP?
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="rsvp" className="py-24 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif text-gray-800 mb-4">RSVP</h2>
          <p className="text-gray-600">Kindly respond by January 14, 2026</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6 bg-white bg-opacity-40 p-8 rounded-3xl shadow-xl border border-white border-opacity-50 backdrop-blur-sm">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Full Name</label>
              <input 
                required
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-baby-blue focus:ring-1 focus:ring-baby-blue outline-none transition-all bg-white"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Attendees</label>
              <select 
                value={formData.count}
                onChange={(e) => setFormData({...formData, count: parseInt(e.target.value)})}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-baby-blue focus:ring-1 focus:ring-baby-blue outline-none transition-all bg-white"
              >
                {[1, 2, 3, 4, 5].map(n => (
                  <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Email</label>
              <input 
                required
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="email@example.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-baby-blue focus:ring-1 focus:ring-baby-blue outline-none transition-all bg-white"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Phone</label>
              <input 
                required
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                placeholder="(555) 000-0000"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-baby-blue focus:ring-1 focus:ring-baby-blue outline-none transition-all bg-white"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Message (Optional)</label>
            <textarea 
              rows={3}
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              placeholder="Leave a sweet note..."
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-baby-blue focus:ring-1 focus:ring-baby-blue outline-none transition-all bg-white"
            ></textarea>
          </div>
          
          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 bg-sage text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:bg-opacity-90 transition-all transform hover:-translate-y-0.5 disabled:opacity-50"
          >
            {isSubmitting ? 'Submitting...' : 'Submit RSVP'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default RSVPForm;
