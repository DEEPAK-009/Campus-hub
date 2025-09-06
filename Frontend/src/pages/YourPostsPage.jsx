import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { collection, query, where, onSnapshot, orderBy, doc, deleteDoc } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2 } from 'lucide-react';
import ConfirmationModal from '../components/ConfirmationModal';
import PostModal from '../components/PostModal'; // We will use this for editing

// This is a new sub-component for the list items to keep the code clean
const PostListItem = ({ post, onEdit, onDelete }) => {
    const postDate = post.createdAt?.toDate().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    const isHackathon = post.postType === 'Hackathon';
    const typeColor = isHackathon ? 'text-purple-400' : 'text-blue-400';

    return (
        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 flex items-center justify-between hover:bg-slate-800 transition-colors duration-200">
            <div className="flex-grow">
                <p className={`text-sm font-bold ${typeColor}`}>{post.postType.toUpperCase()}</p>
                <h3 className="text-lg font-semibold text-slate-100">{post.title}</h3>
                <p className="text-xs text-slate-400">Posted on: {postDate}</p>
            </div>
            <div className="flex items-center space-x-4">
                <button onClick={() => onEdit(post)} className="p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-full transition-colors">
                    <Edit className="h-5 w-5" />
                </button>
                <button onClick={() => onDelete(post.id)} className="p-2 text-slate-400 hover:text-white hover:bg-red-500/50 rounded-full transition-colors">
                    <Trash2 className="h-5 w-5" />
                </button>
            </div>
        </div>
    );
};


export default function YourPostsPage() {
    const { currentUser } = useAuth();
    const [myPosts, setMyPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // State for managing modals
    const [postToEdit, setPostToEdit] = useState(null);
    const [postToDelete, setPostToDelete] = useState(null);

    useEffect(() => {
        if (!currentUser) return;

        const postsRef = collection(db, 'posts');
        const q = query(postsRef, where("creatorId", "==", currentUser.uid), orderBy("createdAt", "desc"));

        // onSnapshot listens for real-time updates
        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const postsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setMyPosts(postsData);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching user's posts:", error);
            setLoading(false);
        });

        // Cleanup the listener when the component unmounts
        return () => unsubscribe();
    }, [currentUser]);

    const handleEdit = (post) => {
        setPostToEdit(post);
    };

    const handleDeleteClick = (postId) => {
        setPostToDelete(postId);
    };

    const handleConfirmDelete = async () => {
        if (!postToDelete) return;
        try {
            const docRef = doc(db, 'posts', postToDelete);
            await deleteDoc(docRef);
        } catch (error) {
            console.error("Error deleting post: ", error);
            alert("Failed to delete post.");
        }
        setPostToDelete(null); // Close the confirmation modal
    };

    return (
        <div className="min-h-screen bg-[#0a0a14] text-slate-200">
            <header className="bg-slate-900/70 backdrop-blur-md p-4 sticky top-0 z-40 border-b border-slate-800 flex items-center">
                <Link to="/hub" className="group flex items-center text-slate-300 hover:text-indigo-400 transition-colors">
                    <ArrowLeft className="h-6 w-6 mr-2 group-hover:-translate-x-1 transition-transform" />
                    <span className="font-semibold">Back to Hub</span>
                </Link>
            </header>

            <main className="p-8">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl font-extrabold text-white mb-8">Your Posts</h1>
                    
                    <div className="space-y-4">
                        {loading ? (
                            <p className="text-center text-slate-400">Loading your posts...</p>
                        ) : myPosts.length > 0 ? (
                            myPosts.map(post => (
                                <PostListItem 
                                    key={post.id} 
                                    post={post}
                                    onEdit={handleEdit}
                                    onDelete={handleDeleteClick}
                                />
                            ))
                        ) : (
                            <div className="text-center text-slate-500 mt-10 p-10 bg-slate-900/50 rounded-2xl border border-slate-800">
                                <h3 className="text-2xl font-semibold text-slate-200">No Posts Yet</h3>
                                <p className="mt-2">You haven't created any posts. Click "Post" in the main hub to get started!</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>
            
            {/* --- Modals for Editing and Deleting --- */}
            {postToEdit && (
                <PostModal 
                    postToEdit={postToEdit} // Pass the post data to the modal
                    onClose={() => setPostToEdit(null)} 
                />
            )}

            <ConfirmationModal
                isOpen={!!postToDelete}
                onClose={() => setPostToDelete(null)}
                onConfirm={handleConfirmDelete}
                title="Confirm Deletion"
                message="Are you sure you want to permanently delete this post? This action cannot be undone."
                confirmText="Delete"
                confirmColor="bg-red-600 hover:bg-red-500"
            />
        </div>
    );
}


