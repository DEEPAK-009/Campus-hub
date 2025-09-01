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
    const otherUserId = activeTab === 'received' ? request.senderId : request.recipientId;
    const userProfile = useUserProfile(otherUserId);
    
    const getStatusInfo = (status) => {
        switch (status) {
            case 'accepted': return { text: 'Accepted', color: 'text-green-600 bg-green-100' };
            case 'rejected': return { text: 'Rejected', color: 'text-red-600 bg-red-100' };
            default: return { text: 'Pending', color: 'text-yellow-600 bg-yellow-100' };
        }
    };
    const statusInfo = getStatusInfo(request.status);

    return (
        <div onClick={onSelect} className={`p-4 border-b border-gray-200 cursor-pointer ${isSelected ? 'bg-indigo-50' : 'hover:bg-gray-50'}`}>
            <div className="flex justify-between items-center mb-1">
                <h4 className="font-bold text-gray-800 truncate">{userProfile?.fullName || '...'}</h4>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${statusInfo.color}`}>{statusInfo.text}</span>
            </div>
            <p className="text-sm text-gray-600 font-medium">Regarding: {request.postTitle}</p>
        </div>
    );
};

export default function ConversationList({ requests, activeTab, setActiveTab, selectedRequest, setSelectedRequest, loading }) {
    return (
        <>
            <div className="flex border-b border-gray-200">
                <button onClick={() => setActiveTab('received')} className={`flex-1 p-3 font-semibold ${activeTab === 'received' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500'}`}>Received</button>
                <button onClick={() => setActiveTab('sent')} className={`flex-1 p-3 font-semibold ${activeTab === 'sent' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500'}`}>Sent</button>
            </div>
            <div className="flex-grow overflow-y-auto">
                {loading ? (
                    <p className="p-4 text-gray-500">Loading...</p>
                ) : (
                    requests.map(req => (
                        <ConversationItem 
                            key={req.id} 
                            request={req}
                            isSelected={selectedRequest?.id === req.id}
                            onSelect={() => setSelectedRequest(req)}
                            activeTab={activeTab}
                        />
                    ))
                )}
                {!loading && requests.length === 0 && <p className="p-4 text-gray-500">No {activeTab} requests.</p>}
            </div>
        </>
    );
}