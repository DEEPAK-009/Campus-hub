// import React from 'react';

// export default function Inbox({ onClose }) {
//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-lg animate-fade-in-up">
//         <div className="flex justify-between items-center mb-4">
//             <h2 className="text-xl font-bold text-gray-800">Inbox</h2>
//             <button onClick={onClose} className="text-gray-400 hover:text-gray-600">&times;</button>
//         </div>
//         <div className="space-y-2">
//           <div className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
//             Message from Alice Johnson
//           </div>
//           <div className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
//             Message from Steve Wozniak
//           </div>
//         </div>
//         <button onClick={onClose} className="mt-6 w-full bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
//           Close
//         </button>
//       </div>
//     </div>
//   );
// }


import React, { useState, useEffect } from "react";
import ConversationList from "./ConversationList";
import ChatView from "./ChatView";

export default function Inbox({ onClose, requests = [], loading }) {
  const [activeTab, setActiveTab] = useState("received");
  const [selectedRequest, setSelectedRequest] = useState(null);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 text-white rounded-xl shadow-2xl w-full max-w-5xl h-[80vh] flex flex-col animate-fade-in-up">
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-700">
          <h2 className="text-xl font-bold">Inbox</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-200 transition-colors text-2xl"
          >
            &times;
          </button>
        </div>

        {/* Main content: split into sidebar + chat */}
        <div className="flex flex-grow overflow-hidden">
          {/* Sidebar */}
          <div className="w-1/3 border-r border-gray-700 flex flex-col">
            <ConversationList
              requests={requests}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              selectedRequest={selectedRequest}
              setSelectedRequest={setSelectedRequest}
              loading={loading}
            />
          </div>

          {/* Chat view */}
          <div className="flex-grow flex flex-col">
            <ChatView request={selectedRequest} />
          </div>
        </div>
      </div>
    </div>
  );
}

