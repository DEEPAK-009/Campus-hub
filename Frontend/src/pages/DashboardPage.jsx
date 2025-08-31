import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import ProfileModal from "../components/ProfileModal";
import PostModal from "../components/PostModal";
import SortFilter from "../components/SortFilter";
import Inbox from "../components/Inbox";
import ProjectCard from "../components/ProjectCard";

export default function DashboardPage() {
  const [showProfile, setShowProfile] = useState(false);
  const [showPostModal, setShowPostModal] = useState(false);
  const [showSort, setShowSort] = useState(false);
  const [showInbox, setShowInbox] = useState(false);

  const { logout } = useAuth();
  const navigate = useNavigate();

  const projects = [
    { id: 1, title: "AI for Social Good", lookingFor: 2 },
    { id: 2, title: "Campus Navigation App", lookingFor: 3 },
    { id: 3, title: "Sustainable Dorm Challenge", lookingFor: 1 },
    { id: 4, title: "FinTech Disrupt 2025", lookingFor: 4 },
    { id: 5, title: "Alumni Mentorship Platform", lookingFor: 2 },
    { id: 6, title: "Campus Radio Reinvented", lookingFor: 1 },
  ];

  const handleLogout = () => {
    navigate("/");
    logout().catch(error => {
        console.error("Logout failed:", error);
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation - UPDATED */}
      <nav className="flex justify-between items-center bg-white shadow-md p-4 sticky top-0 z-40">
        {/* Left side: New Profile Icon Button */}
        <button 
          onClick={() => setShowProfile(true)} 
          className="group rounded-full p-1 transition-colors hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          aria-label="Open Profile"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className=" ml-10 h-12 w-12 text-gray-600 group-hover:text-indigo-600 transition-colors">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
          </svg>

        </button>

        {/* Right side: Buttons, with "Profile" text button removed */}
        <div className="flex items-center gap-4">
          <button onClick={() => setShowInbox(true)} className=" mr-5 font-medium text-gray-600 hover:text-pink-600 transition-colors">Inbox</button>
          <button onClick={() => setShowPostModal(true)} className="mr-5 font-medium text-gray-600 hover:text-pink-600 transition-colors">Post</button>
          <button onClick={() => setShowSort(true)} className="mr-5 font-medium text-gray-600 hover:text-pink-600 transition-colors">Sort</button>
          <button onClick={handleLogout}
        //    className="bg-red-400 text-indigo-700 px-4 py-2 rounded-lg font-semibold hover:bg-indigo-200 transition-colors"
        >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className=" mr-10 size-8 group-hover:text-red-600 transition-colors">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
            </svg>

          </button>
        </div>
      </nav>

      {/* Project Grid */}
      <div className="p-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>

      {/* Modals */}
      {showProfile && <ProfileModal onClose={() => setShowProfile(false)} />}
      {showPostModal && <PostModal onClose={() => setShowPostModal(false)} />}
      {showSort && <SortFilter onClose={() => setShowSort(false)} />}
      {showInbox && <Inbox onClose={() => setShowInbox(false)} />}
    </div>
  );
}

