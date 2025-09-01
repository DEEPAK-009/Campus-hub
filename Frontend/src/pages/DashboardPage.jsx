import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { collection, getDocs, query, orderBy, where } from 'firebase/firestore';

// Import all the modals and components
import ProfileModal from '../components/ProfileModal';
import PostModal from '../components/PostModal';
import SortFilter from '../components/SortFilter';
import Inbox from '../components/Inbox';
import ProjectCard from '../components/ProjectCard';
import ExpandedPostModal from '../components/ExpandedPostModal';

export default function DashboardPage() {
  // State for modals
  const [showProfile, setShowProfile] = useState(false);
  const [showPostModal, setShowPostModal] = useState(false);
  const [showSort, setShowSort] = useState(false);
  const [showInbox, setShowInbox] = useState(false);
  
  // State for posts, searching, and filtering
  const [posts, setPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [selectedPost, setSelectedPost] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ category: null, year: null });

  const { logout } = useAuth();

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
        // THIS IS THE KEY: The error message in your browser console will contain a link
        // to create the required Firestore index.
        alert("Failed to load posts. You might be missing a database index. Check the console for a link to create it.");
      } finally {
        // This 'finally' block ensures that loading is always set to false,
        // even if the query fails. This prevents the UI from getting stuck.
        setLoadingPosts(false);
      }
    };

    fetchPosts();
  }, [filters]);

  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      if (!searchTerm) return true;
      return post.skills.some(skill =>
        skill.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
  }, [posts, searchTerm]);

  const handleLogout = () => {
    logout().catch(error => console.error("Logout failed:", error));
  };

  const handleApplyFilters = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* --- Top Navigation --- */}
      <nav className="flex justify-between items-center bg-white shadow-md p-4 sticky top-0 z-40">
        <button onClick={() => setShowProfile(true)} className="group rounded-full p-1 transition-colors hover:bg-gray-100">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="ml-10 h-12 w-12 text-gray-600 group-hover:text-indigo-600 transition-colors">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
          </svg>
        </button>
        <div className="flex items-center gap-4">
          <button onClick={() => setShowInbox(true)} className="mr-5 font-medium text-gray-600 hover:text-pink-600">Inbox</button>
          <button onClick={() => setShowPostModal(true)} className="mr-5 font-medium text-gray-600 hover:text-pink-600">Post</button>
          <button onClick={() => setShowSort(true)} className="mr-5 font-medium text-gray-600 hover:text-pink-600">Sort</button>
          <button onClick={handleLogout}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="mr-10 size-8 hover:text-red-500 transition-colors">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
            </svg>
          </button>
        </div>
      </nav>

      {/* --- Search Bar Section --- */}
      <div className="bg-white p-4 border-b border-gray-200">
        <div className="max-w-2xl mx-auto relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
             <svg className="w-5 h-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
             </svg>
          </div>
          <input
            type="text"
            placeholder="Search for posts by skill (e.g., React, Python, UI/UX...)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          />
        </div>
      </div>

      {/* --- Project Grid --- */}
      <div className="p-6">
        {loadingPosts ? (
          <p className="text-center text-gray-500">Loading posts...</p>
        ) : filteredPosts.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPosts.map((post) => (
              <ProjectCard key={post.id} post={post} onCardClick={() => setSelectedPost(post)} />
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-500 mt-10">
            <h3 className="text-xl font-semibold">No Posts Found</h3>
            <p>
              {searchTerm || filters.category ? `No posts match your current filters.` : "Be the first to create a new post!"}
            </p>
          </div>
        )}
      </div>

      {/* --- Modals --- */}
      {showProfile && <ProfileModal onClose={() => setShowProfile(false)} />}
      {showPostModal && <PostModal onClose={() => setShowPostModal(false)} />}
      {showSort && <SortFilter onClose={() => setShowSort(false)} onApplyFilters={handleApplyFilters} />}
      {showInbox && <Inbox onClose={() => setShowInbox(false)} />}
      {selectedPost && <ExpandedPostModal post={selectedPost} onClose={() => setSelectedPost(null)} />}
    </div>
  );
}

