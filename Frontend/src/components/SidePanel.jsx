import React from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Import useNavigate
import { User, Layers } from 'lucide-react';

// 2. The onYourPostsClick prop is removed, and onClose is added
export default function SidePanel({ isOpen, onProfileClick, onClose }) { 
  const navigate = useNavigate(); // 3. Get the navigate function

  const menuItemBaseClasses = "w-full flex items-center p-3 text-slate-300 rounded-lg hover:bg-indigo-500/20 hover:text-white transition-all duration-300";
  const menuItemTransitionClasses = isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4";

  // 4. This new function handles the navigation
  const handleYourPostsClick = () => {
    navigate('/my-posts');
    onClose(); // Close the panel after clicking
  };

  return (
    <div
      className={`fixed top-0 left-0 h-full w-64 bg-slate-900/80 backdrop-blur-md border-r border-slate-700 shadow-2xl z-50
                  transform transition-transform duration-500 ease-in-out
                  ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
    >
      <div className="p-6">
        <h2 className="text-2xl font-bold text-white mb-8">Menu</h2>
        <ul className="space-y-4">
          <li>
            <button
              onClick={onProfileClick}
              className={`${menuItemBaseClasses} ${menuItemTransitionClasses}`}
              style={{ transitionDelay: isOpen ? '200ms' : '0ms' }}
            >
              <User className="mr-3 h-5 w-5" />
              <span className="font-semibold">Profile</span>
            </button>
          </li>
          <li>
            {/* 5. This button is now fully functional */}
            <button
              onClick={handleYourPostsClick}
              className={`${menuItemBaseClasses} ${menuItemTransitionClasses}`}
              style={{ transitionDelay: isOpen ? '300ms' : '0ms' }}
            >
              <Layers className="mr-3 h-5 w-5" />
              <span className="font-semibold">Your Posts</span>
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}