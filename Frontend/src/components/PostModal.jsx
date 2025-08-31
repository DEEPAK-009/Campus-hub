import React from 'react';

export default function PostModal({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md animate-fade-in-up">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Create Post</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">&times;</button>
        </div>
        <input className="w-full border-gray-300 border p-2 rounded-lg mb-3 focus:ring-2 focus:ring-indigo-500" placeholder="Project Title" />
        <textarea className="w-full border-gray-300 border p-2 rounded-lg mb-3 focus:ring-2 focus:ring-indigo-500" placeholder="Description"></textarea>
        <div className="flex justify-end gap-3 mt-4">
          <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">Cancel</button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">Post</button>
        </div>
      </div>
    </div>
  );
}
