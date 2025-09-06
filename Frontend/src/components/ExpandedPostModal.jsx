// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../context/AuthContext';
// import { db } from '../firebase';
// import { doc, getDoc, collection, query, where, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';

// // --- Helper Components (Redesigned for the new Dark UI) ---
// const SkillTag = ({ skill, borderColor }) => (
//     <div className={`text-sm font-semibold px-3 py-1 rounded-full border ${borderColor} bg-slate-800/50`}>
//         {skill}
//     </div>
// );

// const UserProfilePill = ({ user }) => (
//     <div className="flex items-center space-x-4">
//         <div className="w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
//             {user.fullName ? user.fullName.charAt(0) : '?'}
//         </div>
//         <div>
//             <p className="font-bold text-slate-100">{user.fullName || 'Loading...'}</p>
//             <p className="text-sm text-slate-400">{user.year || '...'}</p>
//         </div>
//     </div>
// );

// const InfoSection = ({ title, children }) => (
//     <div className="py-6">
//         <h4 className="font-bold text-slate-100 mb-3 text-lg">{title}</h4>
//         {children}
//     </div>
// );

// export default function ExpandedPostModal({ post, onClose }) {
//     const { currentUser } = useAuth();
//     const [creatorProfile, setCreatorProfile] = useState(null);
//     const [loadingCreator, setLoadingCreator] = useState(true);
//     const [isRequesting, setIsRequesting] = useState(false);
//     const [requestStatus, setRequestStatus] = useState(null);

//     // All the logic for fetching data and handling requests remains the same.
//     useEffect(() => {
//         const fetchCreatorProfile = async () => {
//             if (!post.creatorId) return;
//             setLoadingCreator(true);
//             try {
//                 const docRef = doc(db, "users", post.creatorId);
//                 const docSnap = await getDoc(docRef);
//                 if (docSnap.exists()) {
//                     setCreatorProfile(docSnap.data());
//                 }
//             } catch (error) {
//                 console.error("Error fetching creator profile:", error);
//             }
//             setLoadingCreator(false);
//         };

//         const checkRequestStatus = async () => {
//             if (!currentUser || !post.id) return;
//             const requestsRef = collection(db, "requests");
//             const q = query(requestsRef, where("postId", "==", post.id), where("senderId", "==", currentUser.uid));
//             const querySnapshot = await getDocs(q);
//             if (!querySnapshot.empty) {
//                 setRequestStatus('sent');
//             }
//         };

//         fetchCreatorProfile();
//         checkRequestStatus();
//     }, [post.creatorId, post.id, currentUser]);

//     const handleRequestToJoin = async () => {
//         if (!currentUser) return alert("You must be logged in to send a request.");
//         setIsRequesting(true);
//         try {
//             await addDoc(collection(db, "requests"), {
//                 postId: post.id, postTitle: post.title, senderId: currentUser.uid, recipientId: post.creatorId,
//                 status: "pending", createdAt: serverTimestamp(),
//             });
//             setRequestStatus('sent');
//         } catch (error) {
//             console.error("Error sending request:", error);
//             alert("Failed to send request. Please try again.");
//         }
//         setIsRequesting(false);
//     };

//     const isOwner = currentUser && currentUser.uid === post.creatorId;
//     const isHackathon = post.postType === 'Hackathon';
    
//     // Dynamic theme colors
//     const themeColor = isHackathon ? 'purple' : 'blue';
//     const accentText = isHackathon ? 'text-purple-400' : 'text-blue-400';
//     const skillBorder = isHackathon ? 'border-purple-500/30' : 'border-green-500/30';

//     return (
//         <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-opacity duration-300">
//             <div className={`bg-slate-900/70 border border-slate-700 rounded-2xl shadow-2xl shadow-${themeColor}-500/10 w-full max-w-3xl transform transition-all max-h-[90vh] overflow-y-auto`}>
//                 <div className="p-8">
//                     {/* --- Header --- */}
//                     <div className="flex justify-between items-start pb-6 border-b border-slate-700">
//                         <div>
//                             <span className={`text-xs font-bold px-2.5 py-1 rounded-full mb-3 inline-block ${isHackathon ? 'bg-purple-500/20 text-purple-300' : 'bg-blue-500/20 text-blue-300'}`}>
//                                 {post.postType}
//                             </span>
//                             <h2 className="text-4xl font-extrabold text-white">{post.title}</h2>
//                             {isHackathon && post.hackathonLink && (
//                                 <a href={post.hackathonLink} target="_blank" rel="noopener noreferrer" className={`font-semibold ${accentText} hover:underline mt-2 inline-block`}>
//                                     Visit Hackathon Page
//                                 </a>
//                             )}
//                         </div>
//                         <button onClick={onClose} className="text-slate-400 hover:text-white text-3xl transition-colors">&times;</button>
//                     </div>

//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
//                         {/* --- Left Column (Details) --- */}
//                         <div className="md:col-span-2 space-y-4 text-slate-300">
//                             <InfoSection title="Description">
//                                 <p className="text-slate-400 whitespace-pre-wrap leading-relaxed">{post.description}</p>
//                             </InfoSection>
                            
//                             <InfoSection title="Skills Required">
//                                 <div className="flex flex-wrap gap-3">
//                                     {post.skills.map(skill => <SkillTag key={skill} skill={skill} borderColor={skillBorder} />)}
//                                 </div>
//                             </InfoSection>
                            
//                              {post.goodToHave && (
//                                 <InfoSection title="Good to Have">
//                                     <div className="flex flex-wrap gap-3">
//                                         <SkillTag skill={post.goodToHave} borderColor="border-slate-500/50" />
//                                     </div>
//                                 </InfoSection>
//                             )}
//                         </div>

//                         {/* --- Right Column (Creator) --- */}
//                         <div className="space-y-6">
//                             <InfoSection title="Posted by">
//                                 {loadingCreator ? <div className="h-16 bg-slate-800/50 rounded-lg animate-pulse"></div> : creatorProfile && <UserProfilePill user={creatorProfile} />}
//                             </InfoSection>

//                              <InfoSection title="Team">
//                                 <p className="text-2xl font-bold text-white">{post.teamNeeded} member{post.teamNeeded > 1 ? 's' : ''} needed</p>
//                              </InfoSection>
//                         </div>
//                     </div>
                    
//                     {/* --- Footer and Action Button --- */}
//                     <div className="mt-8 pt-6 border-t border-slate-700 flex justify-end">
//                         <button 
//                             onClick={handleRequestToJoin}
//                             disabled={isOwner || isRequesting || requestStatus === 'sent'}
//                             className={`bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 
//                                        hover:bg-indigo-500 hover:scale-105
//                                        disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed disabled:hover:scale-100`}
//                             title={isOwner ? "You cannot request to join your own post" : (requestStatus === 'sent' ? "You have already sent a request" : "")}
//                         >
//                             {requestStatus === 'sent' ? 'Request Sent' : (isRequesting ? 'Sending...' : 'Request to Join')}
//                         </button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }



import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { doc, getDoc, collection, query, where, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';

// UserProfilePill is now a button and accepts an onClick prop
const UserProfilePill = ({ user, onClick }) => (
    <button onClick={onClick} className="flex items-center space-x-4 w-full text-left bg-slate-800/50 p-2 rounded-lg border border-slate-700 hover:bg-slate-700/50 transition-colors">
        <div className="w-12 h-12 bg-indigo-500 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold text-xl">
            {user.fullName ? user.fullName.charAt(0) : '?'}
        </div>
        <div>
            <p className="font-bold text-slate-100">{user.fullName || 'Loading...'}</p>
            <p className="text-sm text-slate-400">{user.year || '...'}</p>
        </div>
    </button>
);

const SkillTag = ({ skill, borderColor }) => ( <div className={`text-sm font-semibold px-3 py-1 rounded-full border ${borderColor} bg-slate-800/50`}>{skill}</div> );
const InfoSection = ({ title, children }) => ( <div className="py-6"><h4 className="font-bold text-slate-100 mb-3 text-lg">{title}</h4>{children}</div> );


// The modal now accepts the onViewProfile prop from the dashboard
export default function ExpandedPostModal({ post, onClose, onViewProfile }) {
    const { currentUser } = useAuth();
    const [creatorProfile, setCreatorProfile] = useState(null);
    const [loadingCreator, setLoadingCreator] = useState(true);
    const [isRequesting, setIsRequesting] = useState(false);
    const [requestStatus, setRequestStatus] = useState(null);

    useEffect(() => {
        const fetchCreatorProfile = async () => {
            if (!post.creatorId) return;
            setLoadingCreator(true);
            const docRef = doc(db, "users", post.creatorId);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) { setCreatorProfile(docSnap.data()); }
            setLoadingCreator(false);
        };
        const checkRequestStatus = async () => {
            if (!currentUser || !post.id) return;
            const q = query(collection(db, "requests"), where("postId", "==", post.id), where("senderId", "==", currentUser.uid));
            const querySnapshot = await getDocs(q);
            if (!querySnapshot.empty) { setRequestStatus('sent'); }
        };
        fetchCreatorProfile();
        checkRequestStatus();
    }, [post.creatorId, post.id, currentUser]);

    const handleRequestToJoin = async () => {
        setIsRequesting(true);
        try {
            await addDoc(collection(db, "requests"), { postId: post.id, postTitle: post.title, senderId: currentUser.uid, recipientId: post.creatorId, status: "pending", createdAt: serverTimestamp() });
            setRequestStatus('sent');
        } catch (error) {
            console.error("Error sending request:", error);
        }
        setIsRequesting(false);
    };

    const isOwner = currentUser && currentUser.uid === post.creatorId;
    const isHackathon = post.postType === 'Hackathon';
    const themeColor = isHackathon ? 'purple' : 'blue';
    const accentText = isHackathon ? 'text-purple-400' : 'text-blue-400';
    const skillBorder = isHackathon ? 'border-purple-500/30' : 'border-green-500/30';

    return (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className={`bg-slate-900/70 border border-slate-700 rounded-2xl shadow-2xl shadow-${themeColor}-500/10 w-full max-w-3xl max-h-[90vh] overflow-y-auto custom-scrollbar`}>
                <div className="p-8">
                    <div className="flex justify-between items-start pb-6 border-b border-slate-700">
                        <div>
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-full mb-3 inline-block ${isHackathon ? 'bg-purple-500/20 text-purple-300' : 'bg-blue-500/20 text-blue-300'}`}>{post.postType}</span>
                            <h2 className="text-4xl font-extrabold text-white">{post.title}</h2>
                            {isHackathon && post.hackathonLink && ( <a href={post.hackathonLink} target="_blank" rel="noopener noreferrer" className={`font-semibold ${accentText} hover:underline mt-2 inline-block`}>Visit Hackathon Page</a> )}
                        </div>
                        <button onClick={onClose} className="text-slate-400 hover:text-white text-3xl">&times;</button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
                        <div className="md:col-span-2 space-y-4 text-slate-300">
                            <InfoSection title="Description"><p className="text-slate-400 whitespace-pre-wrap leading-relaxed">{post.description}</p></InfoSection>
                            <InfoSection title="Skills Required"><div className="flex flex-wrap gap-3">{post.skills.map(skill => <SkillTag key={skill} skill={skill} borderColor={skillBorder} />)}</div></InfoSection>
                            {post.goodToHave && ( <InfoSection title="Good to Have"><div className="flex flex-wrap gap-3"><SkillTag skill={post.goodToHave} borderColor="border-slate-500/50" /></div></InfoSection> )}
                        </div>
                        <div className="space-y-6">
                            <InfoSection title="Posted by">
                                {loadingCreator ? <div className="h-16 bg-slate-800/50 rounded-lg animate-pulse"></div> 
                                : creatorProfile && (
                                    <UserProfilePill user={creatorProfile} onClick={() => onViewProfile(post.creatorId)} />
                                )}
                            </InfoSection>
                            <InfoSection title="Team"><p className="text-2xl font-bold text-white">{post.teamNeeded} member{post.teamNeeded > 1 ? 's' : ''} needed</p></InfoSection>
                        </div>
                    </div>
                    <div className="mt-8 pt-6 border-t border-slate-700 flex justify-end">
                        <button onClick={handleRequestToJoin} disabled={isOwner || isRequesting || requestStatus === 'sent'} className={`bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg transition-all hover:bg-indigo-500 hover:scale-105 disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed`}>
                            {requestStatus === 'sent' ? 'Request Sent' : (isRequesting ? 'Sending...' : 'Request to Join')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}