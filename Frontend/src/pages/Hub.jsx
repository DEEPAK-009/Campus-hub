import { useState } from "react";
import ProfileModal from "../components/ProfileModal";
import PostModal from "../components/PostModal";
import SortFilter from "../components/SortFilter";
import Inbox from "../components/Inbox";
import ProjectCard from "../components/ProjectCard";

export default function Hub() {
  const [showProfile, setShowProfile] = useState(false);
  const [showPostModal, setShowPostModal] = useState(false);
  const [showSort, setShowSort] = useState(false);
  const [showInbox, setShowInbox] = useState(false);

  const projects = [
    { id: 1, title: "AI for Social Good", lookingFor: 2 },
    { id: 2, title: "Campus Navigation App", lookingFor: 3 },
    { id: 3, title: "Sustainable Dome Challenge", lookingFor: 1 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation */}
      <nav className="flex justify-between items-center bg-white shadow p-4">
        <h1 className="text-xl font-bold text-indigo-600">CampusHub</h1>
        <div className="flex gap-4">
          <button onClick={() => setShowInbox(true)} className="px-3 py-1 bg-indigo-100 rounded">
            Inbox
          </button>
          <button onClick={() => setShowPostModal(true)} className="px-3 py-1 bg-indigo-100 rounded">
            Post
          </button>
          <button onClick={() => setShowSort(true)} className="px-3 py-1 bg-indigo-100 rounded">
            Sort
          </button>
          <button onClick={() => setShowProfile(true)} className="px-3 py-1 bg-indigo-100 rounded">
            Profile
          </button>
        </div>
      </nav>

      {/* Project Grid */}
      <div className="p-6 grid md:grid-cols-3 gap-6">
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
