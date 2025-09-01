import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

// --- Helper Component for Skill Tags ---
const SkillTag = ({ skill, onRemove }) => (
  <div className="bg-indigo-100 text-indigo-800 text-sm font-semibold px-3 py-1 rounded-full flex items-center shadow-sm">
    <span>{skill}</span>
    <button onClick={onRemove} className="ml-2 text-indigo-500 hover:text-indigo-700 font-bold">&times;</button>
  </div>
);

// --- Helper for Input Groups ---
const InputGroup = ({ label, children }) => (
  <div>
    <label className="block text-sm font-bold text-gray-700 mb-1">{label}</label>
    {children}
  </div>
);

export default function PostModal({ onClose }) {
  const { currentUser } = useAuth();
  const [postType, setPostType] = useState('Project');
  const [title, setTitle] = useState('');
  const [teamNeeded, setTeamNeeded] = useState(1);
  const [description, setDescription] = useState('');
  
  // State for the tag input system
  const [skills, setSkills] = useState([]);
  const [currentSkill, setCurrentSkill] = useState('');
  
  const [goodToHave, setGoodToHave] = useState('');
  const [hackathonLink, setHackathonLink] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // --- Tag Handling Logic ---
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addSkill();
    }
  };

  const addSkill = () => {
    const trimmedSkill = currentSkill.trim();
    if (trimmedSkill && !skills.includes(trimmedSkill)) {
      setSkills(prevSkills => [...prevSkills, trimmedSkill]);
    }
    setCurrentSkill('');
  };
  
  const removeSkill = (skillToRemove) => {
    setSkills(prevSkills => prevSkills.filter(skill => skill !== skillToRemove));
  };

  // --- Form Submission Logic ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!title || !description || skills.length === 0) {
      return setError('Please fill out all required fields: Title, Description, and at least one Skill.');
    }

    setLoading(true);
    try {
      const newPost = {
        creatorId: currentUser.uid,
        postType,
        title,
        teamNeeded: Number(teamNeeded),
        description,
        skills,
        goodToHave,
        hackathonLink: postType === 'Hackathon' ? hackathonLink : '',
        createdAt: serverTimestamp(),
        status: 'Open',
      };

      const docRef = await addDoc(collection(db, 'posts'), newPost);
      console.log("Document written with ID: ", docRef.id);
      onClose();
    } catch (err) {
      console.error("Error adding document: ", err);
      setError('Failed to create post. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-50 rounded-2xl shadow-2xl w-full max-w-4xl transform transition-all">
        <form onSubmit={handleSubmit} className="p-8">
          <div className="flex justify-between items-center pb-4 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">Create a New Post</h2>
            <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-800 text-2xl">&times;</button>
          </div>
          
          {error && <div className="bg-red-100 text-red-700 p-3 rounded-md my-4 text-sm">{error}</div>}
          
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* --- Main Content (Left Column) --- */}
            <div className="md:col-span-2 space-y-6">
              <InputGroup label={postType === 'Project' ? 'Project Title' : 'Hackathon Title'}>
                <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={postType === 'Project' ? "e.g., AI for Social Good" : "e.g., FinTech Disrupt 2025"} className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500" />
              </InputGroup>
              
              <InputGroup label="Skills Needed">
                <div className="border border-gray-300 rounded-md p-2 flex flex-wrap gap-2 items-center bg-white">
                  {skills.map(skill => <SkillTag key={skill} skill={skill} onRemove={() => removeSkill(skill)} />)}
                  <input
                    value={currentSkill}
                    onChange={(e) => setCurrentSkill(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Type a skill and press Enter..."
                    className="flex-grow focus:outline-none p-1"
                  />
                </div>
              </InputGroup>
              
              <InputGroup label="Description">
                 <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe your project in detail..." rows="5" className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500" />
              </InputGroup>
            </div>
            
            {/* --- Sidebar (Right Column) --- */}
            <div className="space-y-6">
              <InputGroup label="Post Type">
                <div className="bg-gray-200 rounded-lg p-1 flex">
                  <button type="button" onClick={() => setPostType('Project')} className={`w-1/2 p-2 rounded-md font-semibold text-center text-sm ${postType === 'Project' ? 'bg-white shadow' : 'text-gray-600 hover:bg-gray-300'}`}>
                    Project
                  </button>
                  <button type="button" onClick={() => setPostType('Hackathon')} className={`w-1/2 p-2 rounded-md font-semibold text-center text-sm ${postType === 'Hackathon' ? 'bg-white shadow' : 'text-gray-600 hover:bg-gray-300'}`}>
                    Hackathon
                  </button>
                </div>
              </InputGroup>
              
              <InputGroup label="Team Members Needed">
                <input type="number" value={teamNeeded} onChange={(e) => setTeamNeeded(e.target.value)} min="1" className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500" />
              </InputGroup>
              
              <InputGroup label="Good to Have Skills (Optional)">
                <input value={goodToHave} onChange={(e) => setGoodToHave(e.target.value)} placeholder="e.g., UI/UX, DevOps" className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500" />
              </InputGroup>

              {postType === 'Hackathon' && (
                <InputGroup label="Hackathon Link (Optional)">
                  <input value={hackathonLink} onChange={(e) => setHackathonLink(e.target.value)} placeholder="https://example.com" className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500" />
                </InputGroup>
              )}
            </div>
          </div>
          
          <div className="mt-8 pt-6 border-t border-gray-200 flex justify-end">
            <button type="submit" disabled={loading} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg disabled:bg-green-400 transition-colors">
              {loading ? 'Submitting...' : 'Submit Post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

