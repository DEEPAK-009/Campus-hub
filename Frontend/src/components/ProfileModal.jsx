import React from 'react';
import { useAuth } from '../context/AuthContext'; // We can get the user's email

export default function ProfileModal({ onClose }) {
  const { currentUser } = useAuth();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md animate-fade-in-up">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">My Profile</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">&times;</button>
        </div>
        <p className="text-gray-600">Name: <span className="font-medium text-gray-800">John Doe (Placeholder)</span></p>
        <p className="text-gray-600">Email: <span className="font-medium text-gray-800">{currentUser?.email}</span></p>
        <button onClick={onClose} className="mt-6 w-full bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
          Close
        </button>
      </div>
    </div>
  );
}
