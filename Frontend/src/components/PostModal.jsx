export default function PostModal({ onClose }) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md">
          <h2 className="text-xl font-bold mb-4">Create Post</h2>
          <input className="w-full border p-2 rounded mb-3" placeholder="Project Title" />
          <textarea className="w-full border p-2 rounded mb-3" placeholder="Description"></textarea>
          <div className="flex justify-end gap-2">
            <button onClick={onClose} className="px-4 py-2 bg-gray-200 rounded">Cancel</button>
            <button className="px-4 py-2 bg-indigo-600 text-white rounded">Post</button>
          </div>
        </div>
      </div>
    );
  }
  