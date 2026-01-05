
import React, { useEffect, useState } from 'react';
import { CoffeeBeanIcon } from '../constants';

interface SavedRSVP {
  id: number;
  name: string;
  email: string;
  phone: string;
  count: number;
  message: string;
  dateSubmitted: string;
}

const GuestList: React.FC = () => {
  const [guests, setGuests] = useState<SavedRSVP[]>([]);

  useEffect(() => {
    const loadGuests = () => {
      const data = localStorage.getItem('baby_shower_rsvps');
      if (data) {
        setGuests(JSON.parse(data));
      }
    };

    loadGuests();
    window.addEventListener('storage', loadGuests);
    return () => window.removeEventListener('storage', loadGuests);
  }, []);

  const totalAttendees = guests.reduce((sum, g) => sum + g.count, 0);

  const clearList = () => {
    if (window.confirm("Are you sure you want to clear the guest list? This cannot be undone.")) {
      localStorage.removeItem('baby_shower_rsvps');
      setGuests([]);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-sage border-opacity-10">
      <div className="bg-sage p-8 text-white flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-serif">Guest List Dashboard</h2>
          <p className="opacity-90 text-sm">Manage your "Baby Boy is Brewing" attendees</p>
        </div>
        <div className="text-right">
          <span className="text-4xl font-serif block">{totalAttendees}</span>
          <span className="text-xs uppercase tracking-widest opacity-80 font-medium">Total Attendees</span>
        </div>
      </div>

      <div className="p-8">
        {guests.length === 0 ? (
          <div className="text-center py-20 text-gray-400 flex flex-col items-center">
            <CoffeeBeanIcon className="w-16 h-16 mb-4 opacity-10" />
            <p className="italic">No RSVPs yet. The coffee is still roasting!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100 text-gray-400 text-xs uppercase tracking-widest font-semibold">
                  <th className="pb-4">Guest Name</th>
                  <th className="pb-4">Count</th>
                  <th className="pb-4">Phone</th>
                  <th className="pb-4">Email</th>
                  <th className="pb-4">Message</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {guests.map((guest) => (
                  <tr key={guest.id} className="text-gray-700 hover:bg-gray-50 transition-colors">
                    <td className="py-4 font-medium text-gray-900">{guest.name}</td>
                    <td className="py-4">
                      <span className="bg-baby-blue bg-opacity-30 text-blue-900 px-3 py-1 rounded-full text-xs font-bold">
                        {guest.count}
                      </span>
                    </td>
                    <td className="py-4 text-sm text-gray-600">{guest.phone}</td>
                    <td className="py-4 text-sm text-gray-500">{guest.email}</td>
                    <td className="py-4 text-sm italic text-gray-400 max-w-xs truncate" title={guest.message}>
                      {guest.message || "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-8 flex justify-end">
          <button 
            onClick={clearList}
            className="text-[10px] text-red-300 hover:text-red-500 transition-colors uppercase tracking-[0.2em] font-semibold"
          >
            Clear All Data
          </button>
        </div>
      </div>
    </div>
  );
};

export default GuestList;
