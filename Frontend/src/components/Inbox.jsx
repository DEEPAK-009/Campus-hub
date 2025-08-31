export default function Inbox({ onClose }) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg">
          <h2 className="text-xl font-bold mb-4">Inbox</h2>
          <div className="space-y-2">
            <div className="p-3 border rounded hover:bg-gray-50 cursor-pointer">
              Message from Alice Johnson
            </div>
            <div className="p-3 border rounded hover:bg-gray-50 cursor-pointer">
              Message from Steve Wozniak
            </div>
          </div>
          <button onClick={onClose} className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded">
            Close
          </button>
        </div>
      </div>
    );
  }
  