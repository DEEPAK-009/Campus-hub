

import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { collection, getDocs, query, orderBy, where } from 'firebase/firestore';

import ProfileModal from '../components/ProfileModal';
import PostModal from '../components/PostModal';
import ProjectCard from '../components/ProjectCard';
import ExpandedPostModal from '../components/ExpandedPostModal';
import ConfirmationModal from '../components/ConfirmationModal';
import SidePanel from '../components/SidePanel';
import { Menu } from 'lucide-react';

export default function DashboardPage() {
  const [showProfile, setShowProfile] = useState(false);
  const [showPostModal, setShowPostModal] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const [posts, setPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [selectedPost, setSelectedPost] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ category: null, year: null }); 

  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPosts = async () => {
      setLoadingPosts(true);
      try {
        let postsQuery = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
        if (filters.category) {
          postsQuery = query(postsQuery, where('postType', '==', filters.category));
        }
        const postSnapshot = await getDocs(postsQuery);
        const postList = postSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setPosts(postList);
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoadingPosts(false);
      }
    };
    fetchPosts();
  }, [filters]);

  const filteredPosts = useMemo(() => {
    if (!searchTerm) return posts;
    return posts.filter(post =>
      post.skills.some(skill =>
        skill.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [posts, searchTerm]);

  const handleLogout = () => {
    navigate('/');
    logout().catch(error => console.error("Logout failed:", error));
  };

  return (
    <div className="min-h-screen bg-[#0a0a14] text-slate-200">
      <div className="animate-fade-in">
        {/* Dark Overlay for Side Panel */}
        <div
          onClick={() => setIsPanelOpen(false)}
          className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-500
                      ${isPanelOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        />
        
        <SidePanel 
          isOpen={isPanelOpen}
          onClose={() => setIsPanelOpen(false)} // Pass onClose to the SidePanel
          onProfileClick={() => {
            setShowProfile(true);
            setIsPanelOpen(false);
          }}
        />

        <nav className="flex justify-between items-center bg-slate-900/70 backdrop-blur-md p-4 sticky top-0 z-30 border-b border-slate-800">
          {/* The onMouseEnter and onMouseLeave handlers have been removed from this div */}
          <div className="relative">
            <button 
              onClick={() => setIsPanelOpen(!isPanelOpen)} // This now toggles the panel on click
              className="group rounded-full p-3 transition-colors hover:bg-slate-700/50"
              aria-label="Open Menu"
            >
              <Menu className="h-8 w-8 text-slate-400 group-hover:text-indigo-400 transition-colors" />
            </button>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/inbox" className="font-semibold text-2xl mr-10 text-slate-300 hover:text-indigo-400 transition-colors">Inbox</Link>
            <button onClick={() => setShowPostModal(true)} className="font-semibold text-2xl mr-10 text-slate-300 hover:text-indigo-400 transition-colors">Post</button>
            <button onClick={() => setShowLogoutConfirm(true)} className="group">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="mr-10 size-10 text-slate-400 group-hover:text-red-400 transition-colors">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
              </svg>
            </button>
          </div>
        </nav>

        {/* --- Hero / Search Bar Section --- */}
        <header className="p-10 text-center">
            <h1 className="text-4xl font-extrabold text-white mb-2">Find Your Next Collaboration</h1>
            <p className="text-lg text-slate-400 mb-6">Explore projects and connect with peers to start creating.</p>
            <div className="max-w-2xl mx-auto relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-slate-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
                <input type="text" placeholder="Search by skill (e.g., React, Python...)" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-12 pr-4 py-3 bg-slate-800/80 border border-slate-700 rounded-full focus:ring-2 focus:ring-indigo-500" />
            </div>
        </header>

        {/* --- Project Grid --- */}
        <main className="p-8">
            {loadingPosts ? ( <p className="text-center text-slate-400">Loading posts...</p> ) 
            : filteredPosts.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
                {filteredPosts.map((post) => ( <ProjectCard key={post.id} post={post} onCardClick={() => setSelectedPost(post)} /> ))}
              </div>
            ) : (
              <div className="text-center text-slate-500 mt-10"><h3 className="text-xl font-semibold text-slate-200">No Posts Found</h3><p>{searchTerm ? `No posts with the skill "${searchTerm}" were found.` : "Be the first to create a new post!"}</p></div>
            )}
        </main>
      </div>

      {/* --- Modals --- */}
      {showProfile && <ProfileModal onClose={() => setShowProfile(false)} />}
      {showPostModal && <PostModal onClose={() => setShowPostModal(false)} />}
      {selectedPost && <ExpandedPostModal post={selectedPost} onClose={() => setSelectedPost(null)} onViewProfile={handleViewProfile} />}
      <ConfirmationModal isOpen={showLogoutConfirm} onClose={() => setShowLogoutConfirm(false)} onConfirm={handleLogout} title="Confirm Logout" message="Are you sure you want to log out?" confirmText="Logout" />
    </div>
  );
}