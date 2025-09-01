import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import ConversationList from '../components/inbox/ConversationList';
import ChatView from '../components/inbox/ChatView';

const useInboxRequests = (activeTab) => {
    // ... (This custom hook code is unchanged, but included for completeness)
    const { currentUser } = useAuth();
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!currentUser) return;
        setLoading(true);
        const fieldToQuery = activeTab === 'received' ? 'recipientId' : 'senderId';
        const requestsRef = collection(db, 'requests');
        const q = query(requestsRef, where(fieldToQuery, "==", currentUser.uid), orderBy('createdAt', 'desc'));

        const unsubscribe = onSnapshot(q, 
            (querySnapshot) => {
                const requestsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                setRequests(requestsData);
                setLoading(false);
            }, 
            (error) => {
                console.error("Inbox snapshot error:", error);
                alert("Failed to load inbox. Check console for index link.");
                setLoading(false);
            }
        );
        return () => unsubscribe();
    }, [currentUser, activeTab]);

    return { requests, loading };
};


export default function InboxPage() {
    const [activeTab, setActiveTab] = useState('received');
    const { requests, loading } = useInboxRequests(activeTab);
    const [selectedRequest, setSelectedRequest] = useState(null);

    // --- THIS IS THE CORRECTED LOGIC ---
    useEffect(() => {
        if (loading) return; // Don't do anything while loading

        if (requests.length > 0) {
            // Find the updated version of the currently selected request
            const updatedSelectedRequest = requests.find(r => r.id === selectedRequest?.id);

            if (updatedSelectedRequest) {
                // If it exists, update our state with its new status
                setSelectedRequest(updatedSelectedRequest);
            } else {
                // If it doesn't exist anymore (e.g., deleted), select the first in the list
                setSelectedRequest(requests[0]);
            }
        } else {
            // If there are no requests, clear the selection
            setSelectedRequest(null);
        }
    }, [requests, loading, selectedRequest?.id]); // Rerun when the list of requests changes


    return (
        <div className="h-screen bg-gray-100 flex flex-col">
            <header className="bg-white shadow-sm p-4 flex justify-between items-center z-10">
                 <h1 className="text-2xl font-bold text-gray-900">Inbox</h1>
                 <Link to="/hub" className="font-semibold text-indigo-600 hover:underline">Back to Hub</Link>
            </header>
            
            <div className="flex-grow flex overflow-hidden">
                <div className="w-full md:w-1/3 border-r border-gray-200 bg-white flex flex-col">
                    <ConversationList 
                        requests={requests}
                        activeTab={activeTab}
                        setActiveTab={setActiveTab}
                        selectedRequest={selectedRequest}
                        setSelectedRequest={setSelectedRequest}
                        loading={loading}
                    />
                </div>
                <div className="hidden md:flex w-2/3 flex-col">
                    <ChatView key={selectedRequest?.id} request={selectedRequest} />
                </div>
            </div>
        </div>
    );
}