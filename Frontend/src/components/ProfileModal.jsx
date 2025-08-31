export default function ProfileModal({ onClose }) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md">
          <h2 className="text-xl font-bold mb-4">My Profile</h2>
          <p className="text-gray-600">Name: John Doe</p>
          <p className="text-gray-600">Email: john@example.com</p>
          <button onClick={onClose} className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded">
            Close
          </button>
        </div>
      </div>
    );
  }
  