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

  // This is placeholder data. We will fetch this from the backend later.
  const projects = [
    { id: 1, title: "AI for Social Good", lookingFor: 2 },
    { id: 2, title: "Campus Navigation App", lookingFor: 3 },
    { id: 3, title: "Sustainable Dorm Challenge", lookingFor: 1 },
    { id: 4, title: "FinTech Disrupt 2025", lookingFor: 4 },
    { id: 5, title: "Alumni Mentorship Platform", lookingFor: 2 },
    { id: 6, title: "Campus Radio Reinvented", lookingFor: 1 },
  ];

  async function handleLogout() {
    try {
      await logout();
      navigate("/"); // Redirect to homepage after logout
    } catch {
      alert("Failed to log out");
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="flex justify-between items-center bg-white shadow-md p-4 sticky top-0 z-40">
        <h1 className="text-2xl font-bold text-indigo-600">CampusHub</h1>
        <div className="flex items-center gap-4">
          <button onClick={() => setShowInbox(true)} className="font-medium text-gray-600 hover:text-indigo-600 transition-colors">Inbox</button>
          <button onClick={() => setShowPostModal(true)} className="font-medium text-gray-600 hover:text-indigo-600 transition-colors">Post</button>
          <button onClick={() => setShowSort(true)} className="font-medium text-gray-600 hover:text-indigo-600 transition-colors">Sort</button>
          <button onClick={() => setShowProfile(true)} className="font-medium text-gray-600 hover:text-indigo-600 transition-colors">Profile</button>
          <button onClick={handleLogout} className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-lg font-semibold hover:bg-indigo-200 transition-colors">
            Logout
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