import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { doc, getDoc, collection, query, where, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';

// --- Helper Components ---
const SkillTag = ({ skill, color }) => (
    <div className={`text-sm font-semibold px-3 py-1 rounded-full ${color}`}>
        {skill}
    </div>
);

const UserProfilePill = ({ user }) => (
    <div className="flex items-center space-x-3 bg-gray-100 p-2 rounded-lg">
        <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold">
            {user.fullName ? user.fullName.charAt(0) : '?'}
        </div>
        <div>
            <p className="font-bold text-gray-900">{user.fullName || 'Loading...'}</p>
            <p className="text-sm text-gray-500">{user.year || '...'}</p>
        </div>
    </div>
);

export default function ExpandedPostModal({ post, onClose }) {
    const { currentUser } = useAuth();
    const [creatorProfile, setCreatorProfile] = useState(null);
    const [loadingCreator, setLoadingCreator] = useState(true);
    const [isRequesting, setIsRequesting] = useState(false);
    const [requestStatus, setRequestStatus] = useState(null); // null, 'sent'

    useEffect(() => {
        const fetchCreatorProfile = async () => {
            if (!post.creatorId) return;
            setLoadingCreator(true);
            const docRef = doc(db, "users", post.creatorId);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                setCreatorProfile(docSnap.data());
            }
            setLoadingCreator(false);
        };

        const checkRequestStatus = async () => {
            if (!currentUser || !post.id) return;
            const requestsRef = collection(db, "requests");
            const q = query(requestsRef, where("postId", "==", post.id), where("senderId", "==", currentUser.uid));
            const querySnapshot = await getDocs(q);
            if (!querySnapshot.empty) {
                setRequestStatus('sent');
            }
        };

        fetchCreatorProfile();
        checkRequestStatus();
    }, [post.creatorId, post.id, currentUser]);

    // --- THIS IS THE CRITICAL FUNCTION TO SEND THE REQUEST ---
    const handleRequestToJoin = async () => {
        if (!currentUser) return alert("You must be logged in to send a request.");
        
        setIsRequesting(true);
        try {
            // Add a new document to the 'requests' collection
            await addDoc(collection(db, "requests"), {
                postId: post.id,
                postTitle: post.title,
                senderId: currentUser.uid,
                recipientId: post.creatorId,
                status: "pending",
                createdAt: serverTimestamp(),
            });
            setRequestStatus('sent'); // Update the button to show "Request Sent"
        } catch (error) {
            console.error("Error sending request:", error);
            alert("Failed to send request. Please try again.");
        }
        setIsRequesting(false);
    };

    const isOwner = currentUser && currentUser.uid === post.creatorId;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl transform transition-all max-h-[90vh] overflow-y-auto">
                <div className="p-8">
                    {/* Header, Creator Info, and Main Content are unchanged */}
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <span className={`text-xs font-bold px-2 py-1 rounded-full mb-2 inline-block ${post.postType === 'Hackathon' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                                {post.postType}
                            </span>
                            <h2 className="text-3xl font-bold text-gray-900">{post.title}</h2>
                            {post.postType === 'Hackathon' && post.hackathonLink && (
                                <a href={post.hackathonLink} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline mt-1">
                                    Visit Hackathon Page
                                </a>
                            )}
                        </div>
                        <button onClick={onClose} className="text-gray-400 hover:text-gray-800 text-2xl">&times;</button>
                    </div>

                    <div className="mb-6">
                        {loadingCreator ? <p>Loading creator...</p> : creatorProfile && <UserProfilePill user={creatorProfile} />}
                    </div>

                    <div className="space-y-6">
                        <div>
                            <h4 className="font-bold text-gray-800 mb-2">Description</h4>
                            <p className="text-gray-600 whitespace-pre-wrap">{post.description}</p>
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-800 mb-2">Skills Required</h4>
                            <div className="flex flex-wrap gap-2">
                                {post.skills.map(skill => <SkillTag key={skill} skill={skill} color="bg-green-100 text-green-800" />)}
                            </div>
                        </div>
                         {post.goodToHave && (
                            <div>
                                <h4 className="font-bold text-gray-800 mb-2">Good to Have</h4>
                                <div className="flex flex-wrap gap-2">
                                    <SkillTag skill={post.goodToHave} color="bg-gray-200 text-gray-800" />
                                </div>
                            </div>
                        )}
                    </div>
                    
                    {/* --- UPDATED Footer and Action Button --- */}
                    <div className="mt-8 pt-6 border-t border-gray-200 flex justify-end">
                        <button 
                            onClick={handleRequestToJoin}
                            disabled={isOwner || isRequesting || requestStatus === 'sent'}
                            className="bg-indigo-600 text-white font-bold py-2 px-6 rounded-lg transition-colors 
                                       hover:bg-indigo-700 
                                       disabled:bg-gray-400 disabled:cursor-not-allowed"
                            title={isOwner ? "You cannot request to join your own post" : (requestStatus === 'sent' ? "You have already sent a request" : "")}
                        >
                            {requestStatus === 'sent' ? 'Request Sent' : (isRequesting ? 'Sending...' : 'Request to Join')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

