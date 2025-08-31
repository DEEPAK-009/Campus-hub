import React from 'react';

export default function Inbox({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-lg animate-fade-in-up">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Inbox</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">&times;</button>
        </div>
        <div className="space-y-2">
          <div className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
            Message from Alice Johnson
          </div>
          <div className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
            Message from Steve Wozniak
          </div>
        </div>
        <button onClick={onClose} className="mt-6 w-full bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
          Close
        </button>
      </div>
    </div>
  );
}
