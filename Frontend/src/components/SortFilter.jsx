import React from 'react';

export default function SortFilter({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm animate-fade-in-up">
         <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Sort & Filter</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">&times;</button>
        </div>
        <div className="space-y-2">
          <button className="px-3 py-2 border rounded-lg w-full text-left hover:bg-indigo-50 transition-colors">Hackathons</button>
          <button className="px-3 py-2 border rounded-lg w-full text-left hover:bg-indigo-50 transition-colors">Projects</button>
        </div>
        <div className="mt-6 flex justify-end">
          <button onClick={onClose} className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">Apply</button>
        </div>
      </div>
    </div>
  );
}
