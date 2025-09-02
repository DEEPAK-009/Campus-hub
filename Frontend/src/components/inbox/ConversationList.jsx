// import React, { useState, useEffect } from 'react';
// import { db } from '../../firebase';
// import { doc, getDoc } from 'firebase/firestore';
// import { useAuth } from '../../context/AuthContext';

// const useUserProfile = (userId) => {
//     const [user, setUser] = useState(null);
//     useEffect(() => {
//         if (!userId) return;
//         const fetchUser = async () => {
//             const userRef = doc(db, 'users', userId);
//             const userSnap = await getDoc(userRef);
//             if (userSnap.exists()) {
//                 setUser(userSnap.data());
//             }
//         };
//         fetchUser();
//     }, [userId]);
//     return user;
// };

// const ConversationItem = ({ request, isSelected, onSelect, activeTab }) => {
//     const { currentUser } = useAuth();
//     const otherUserId = activeTab === 'received' ? request.senderId : request.recipientId;
//     const userProfile = useUserProfile(otherUserId);
    
//     const getStatusInfo = (status) => {
//         switch (status) {
//             case 'accepted': return { text: 'Accepted', color: 'text-green-600 bg-green-100' };
//             case 'rejected': return { text: 'Rejected', color: 'text-red-600 bg-red-100' };
//             default: return { text: 'Pending', color: 'text-yellow-600 bg-yellow-100' };
//         }
//     };
//     const statusInfo = getStatusInfo(request.status);

//     return (
//         <div onClick={onSelect} className={`p-4 border-b border-gray-200 cursor-pointer ${isSelected ? 'bg-indigo-50' : 'hover:bg-gray-50'}`}>
//             <div className="flex justify-between items-center mb-1">
//                 <h4 className="font-bold text-gray-800 truncate">{userProfile?.fullName || '...'}</h4>
//                 <span className={`text-xs font-bold px-2 py-1 rounded-full ${statusInfo.color}`}>{statusInfo.text}</span>
//             </div>
//             <p className="text-sm text-gray-600 font-medium">Regarding: {request.postTitle}</p>
//         </div>
//     );
// };

// export default function ConversationList({ requests, activeTab, setActiveTab, selectedRequest, setSelectedRequest, loading }) {
//     return (
//         <>
//             <div className="flex border-b border-gray-200">
//                 <button onClick={() => setActiveTab('received')} className={`flex-1 p-3 font-semibold ${activeTab === 'received' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500'}`}>Received</button>
//                 <button onClick={() => setActiveTab('sent')} className={`flex-1 p-3 font-semibold ${activeTab === 'sent' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500'}`}>Sent</button>
//             </div>
//             <div className="flex-grow overflow-y-auto">
//                 {loading ? (
//                     <p className="p-4 text-gray-500">Loading...</p>
//                 ) : (
//                     requests.map(req => (
//                         <ConversationItem 
//                             key={req.id} 
//                             request={req}
//                             isSelected={selectedRequest?.id === req.id}
//                             onSelect={() => setSelectedRequest(req)}
//                             activeTab={activeTab}
//                         />
//                     ))
//                 )}
//                 {!loading && requests.length === 0 && <p className="p-4 text-gray-500">No {activeTab} requests.</p>}
//             </div>
//         </>
//     );
// }


import React, { useState, useEffect } from 'react';
import { db } from '../../firebase';
import { doc, getDoc } from 'firebase/firestore';
import { useAuth } from '../../context/AuthContext';

const useUserProfile = (userId) => {
  const [user, setUser] = useState(null);
  useEffect(() => {
    if (!userId) return;
    const fetchUser = async () => {
      const userRef = doc(db, 'users', userId);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        setUser(userSnap.data());
      }
    };
    fetchUser();
  }, [userId]);
  return user;
};

const ConversationItem = ({ request, isSelected, onSelect, activeTab }) => {
  const { currentUser } = useAuth();
  const otherUserId =
    activeTab === 'received' ? request.senderId : request.recipientId;
  const userProfile = useUserProfile(otherUserId);

  const getStatusInfo = (status) => {
    switch (status) {
      case 'accepted':
        return { text: 'Accepted', color: 'bg-green-600/20 text-green-400' };
      case 'rejected':
        return { text: 'Rejected', color: 'bg-red-600/20 text-red-400' };
      default:
        return { text: 'Pending', color: 'bg-yellow-600/20 text-yellow-400' };
    }
  };
  const statusInfo = getStatusInfo(request.status);

  return (
    <div
      onClick={onSelect}
      className={`p-4 border-b border-slate-700 cursor-pointer transition-all duration-200 flex items-center space-x-3 ${
        isSelected
          ? 'bg-indigo-600/20 border-l-4 border-indigo-500'
          : 'hover:bg-slate-800 hover:shadow-md'
      }`}
    >
      {/* Avatar */}
      <div className="w-10 h-10 rounded-full bg-indigo-700 flex items-center justify-center text-white font-bold">
        {userProfile?.fullName?.[0] || "?"}
      </div>

      {/* Info */}
      <div className="flex-grow">
        <div className="flex justify-between items-center">
          <h4 className="font-semibold text-slate-200 truncate">
            {userProfile?.fullName || '...'}
          </h4>
          <span
            className={`text-xs font-bold px-2 py-1 rounded-full ${statusInfo.color}`}
          >
            {statusInfo.text}
          </span>
        </div>
        <p className="text-sm text-slate-400 truncate">
          Regarding: {request.postTitle}
        </p>
      </div>
    </div>
  );
};

export default function ConversationList({
  requests,
  activeTab,
  setActiveTab,
  selectedRequest,
  setSelectedRequest,
  loading,
}) {
  return (
    <div className="flex flex-col h-full bg-slate-900 border-r border-slate-800">
      {/* Tabs */}
      <div className="flex border-b border-slate-700">
        {['received', 'sent'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 p-3 font-semibold transition-all ${
              activeTab === tab
                ? 'border-b-2 border-indigo-500 text-indigo-400'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Conversation List */}
      <div className="flex-grow overflow-y-auto custom-scroll">
        {loading ? (
          <p className="p-4 text-slate-500">Loading...</p>
        ) : (
          requests.map((req) => (
            <ConversationItem
              key={req.id}
              request={req}
              isSelected={selectedRequest?.id === req.id}
              onSelect={() => setSelectedRequest(req)}
              activeTab={activeTab}
            />
          ))
        )}
        {!loading && requests.length === 0 && (
          <p className="p-4 text-slate-600">No {activeTab} requests.</p>
        )}
      </div>
    </div>
  );
}

