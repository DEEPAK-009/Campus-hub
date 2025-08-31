// import { useState } from "react";
// import { Routes, Route, useNavigate } from "react-router-dom";
// import "./App.css";
// import { signUp, login } from "./services/authService";

// // --- Components for Hub ---
// function ProjectCard({ project }) {
//   return (
//     <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
//       <h2 className="font-semibold text-lg">{project.title}</h2>
//       <p className="text-gray-600 text-sm">Looking for {project.lookingFor} members</p>
//       <button className="mt-3 text-indigo-600 hover:underline text-sm">View Details</button>
//     </div>
//   );
// }

// function ProfileModal({ onClose }) {
//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
//       <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md">
//         <h2 className="text-xl font-bold mb-4">My Profile</h2>
//         <p className="text-gray-600">Name: John Doe</p>
//         <p className="text-gray-600">Email: john@example.com</p>
//         <button onClick={onClose} className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded">
//           Close
//         </button>
//       </div>
//     </div>
//   );
// }

// function PostModal({ onClose }) {
//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
//       <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md">
//         <h2 className="text-xl font-bold mb-4">Create Post</h2>
//         <input className="w-full border p-2 rounded mb-3" placeholder="Project Title" />
//         <textarea className="w-full border p-2 rounded mb-3" placeholder="Description"></textarea>
//         <div className="flex justify-end gap-2">
//           <button onClick={onClose} className="px-4 py-2 bg-gray-200 rounded">Cancel</button>
//           <button className="px-4 py-2 bg-indigo-600 text-white rounded">Post</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// function SortFilter({ onClose }) {
//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
//       <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-sm">
//         <h2 className="text-xl font-bold mb-4">Sort & Filter</h2>
//         <div className="space-y-2">
//           <button className="px-3 py-1 border rounded w-full">Hackathons</button>
//           <button className="px-3 py-1 border rounded w-full">Projects</button>
//         </div>
//         <div className="mt-4 flex justify-end">
//           <button onClick={onClose} className="px-4 py-2 bg-indigo-600 text-white rounded">Close</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// function Inbox({ onClose }) {
//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
//       <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg">
//         <h2 className="text-xl font-bold mb-4">Inbox</h2>
//         <div className="space-y-2">
//           <div className="p-3 border rounded hover:bg-gray-50 cursor-pointer">
//             Message from Alice Johnson
//           </div>
//           <div className="p-3 border rounded hover:bg-gray-50 cursor-pointer">
//             Message from Steve Wozniak
//           </div>
//         </div>
//         <button onClick={onClose} className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded">
//           Close
//         </button>
//       </div>
//     </div>
//   );
// }

// function Hub() {
//   const [showProfile, setShowProfile] = useState(false);
//   const [showPost, setShowPost] = useState(false);
//   const [showSort, setShowSort] = useState(false);
//   const [showInbox, setShowInbox] = useState(false);

//   const projects = [
//     { id: 1, title: "AI for Social Good", lookingFor: 2 },
//     { id: 2, title: "Campus Navigation App", lookingFor: 3 },
//     { id: 3, title: "Sustainable Dome Challenge", lookingFor: 1 },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Top Navigation */}
//       <nav className="flex justify-between items-center bg-white shadow p-4">
//         <h1 className="text-xl font-bold text-indigo-600">CampusHub</h1>
//         <div className="flex gap-4">
//           <button onClick={() => setShowInbox(true)} className="px-3 py-1 bg-indigo-100 rounded">Inbox</button>
//           <button onClick={() => setShowPost(true)} className="px-3 py-1 bg-indigo-100 rounded">Post</button>
//           <button onClick={() => setShowSort(true)} className="px-3 py-1 bg-indigo-100 rounded">Sort</button>
//           <button onClick={() => setShowProfile(true)} className="px-3 py-1 bg-indigo-100 rounded">Profile</button>
//         </div>
//       </nav>

//       {/* Project Grid */}
//       <div className="p-6 grid md:grid-cols-3 gap-6">
//         {projects.map((p) => (
//           <ProjectCard key={p.id} project={p} />
//         ))}
//       </div>

//       {/* Modals */}
//       {showProfile && <ProfileModal onClose={() => setShowProfile(false)} />}
//       {showPost && <PostModal onClose={() => setShowPost(false)} />}
//       {showSort && <SortFilter onClose={() => setShowSort(false)} />}
//       {showInbox && <Inbox onClose={() => setShowInbox(false)} />}
//     </div>
//   );
// }

// // --- Main App (Homepage + Auth + Redirect) ---
// function App() {
//   const [showLoginModal, setShowLoginModal] = useState(false);
//   const [showSignupModal, setShowSignupModal] = useState(false);

//   // Form states
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [signupEmail, setSignupEmail] = useState("");
//   const [signupPassword, setSignupPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   const navigate = useNavigate();

//   // 🔑 Handle Login
//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       await login(email, password);
//       setShowLoginModal(false);
//       setEmail("");
//       setPassword("");
//       navigate("/hub"); // ✅ redirect after login
//     } catch (err) {
//       alert("❌ " + err.message);
//     }
//   };

//   // 🔑 Handle Signup
//   const handleSignup = async (e) => {
//     e.preventDefault();
//     if (signupPassword !== confirmPassword) {
//       alert("❌ Passwords do not match");
//       return;
//     }
//     try {
//       await signUp(signupEmail, signupPassword);
//       setShowSignupModal(false);
//       setSignupEmail("");
//       setSignupPassword("");
//       setConfirmPassword("");
//       navigate("/hub"); // ✅ redirect after signup
//     } catch (err) {
//       alert("❌ " + err.message);
//     }
//   };

//   return (
//     <Routes>
//       {/* Homepage stays the same */}
//       <Route
//         path="/"
//         element={
//           <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
//             {/* ✅ your homepage code here unchanged (nav, hero, features, modals) */}
//           </div>
//         }
//       />
//       {/* Campus Hub after login */}
//       <Route path="/hub" element={<Hub />} />
//     </Routes>
//   );
// }

// export default App;



import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ProtectedRoute from './components/ProtectedRoute';

// This will be the placeholder for your main Hub UI
const HubPlaceholder = () => (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-center">
        <h1 className="text-4xl font-bold text-indigo-600">Welcome to the Hub!</h1>
        <p className="mt-2 text-gray-600">This page is protected. The main dashboard UI will be built here.</p>
    </div>
);


function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />

      {/* Protected Routes */}
      <Route
        path="/hub"
        element={
          <ProtectedRoute>
            {/* We'll replace this placeholder with your full Hub UI next */}
            <HubPlaceholder />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;