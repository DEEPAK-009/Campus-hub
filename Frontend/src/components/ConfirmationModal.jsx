import React from 'react';

// A reusable confirmation modal with a dark, translucent theme
export default function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  confirmColor = "bg-red-600 hover:bg-red-500", // Default to a destructive action color
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-opacity duration-300">
      <div className="bg-slate-900/70 border border-slate-700 rounded-2xl shadow-2xl shadow-indigo-500/10 w-full max-w-md transform transition-all p-8">
        <h2 className="text-2xl font-bold text-white mb-4">{title}</h2>
        <p className="text-slate-400 mb-8">{message}</p>
        <div className="flex justify-end space-x-4">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-lg font-semibold text-slate-200 bg-slate-700 hover:bg-slate-600 transition-colors"
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            className={`px-6 py-2 rounded-lg font-semibold text-white ${confirmColor} transition-all duration-300 hover:scale-105`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
