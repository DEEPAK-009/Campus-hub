export default function SortFilter({ onClose }) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-sm">
          <h2 className="text-xl font-bold mb-4">Sort & Filter</h2>
          <div className="space-y-2">
            <button className="px-3 py-1 border rounded w-full">Hackathons</button>
            <button className="px-3 py-1 border rounded w-full">Projects</button>
          </div>
          <div className="mt-4 flex justify-end">
            <button onClick={onClose} className="px-4 py-2 bg-indigo-600 text-white rounded">Close</button>
          </div>
        </div>
      </div>
    );
  }
  