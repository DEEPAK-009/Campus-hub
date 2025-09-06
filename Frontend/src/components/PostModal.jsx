
// import React, { useState } from 'react';
// import { useAuth } from '../context/AuthContext';
// import { db } from '../firebase';
// import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

// // --- Helper Component for Skill Tags (Dark Mode) ---
// const SkillTag = ({ skill, onRemove }) => (
//   <div className="bg-indigo-900/50 border border-indigo-500/30 text-indigo-200 text-sm font-semibold px-3 py-1 rounded-full flex items-center shadow-sm backdrop-blur-sm">
//     <span>{skill}</span>
//     <button onClick={onRemove} className="ml-2 text-indigo-400 hover:text-indigo-200 font-bold transition-colors">&times;</button>
//   </div>
// );

// // --- Helper for Input Groups (Dark Mode) ---
// const InputGroup = ({ label, children }) => (
//   <div>
//     <label className="block text-sm font-bold text-slate-200 mb-2">{label}</label>
//     {children}
//   </div>
// );

// export default function PostModal({ onClose }) {
//   const { currentUser } = useAuth();
//   const [postType, setPostType] = useState('Project');
//   const [title, setTitle] = useState('');
//   const [teamNeeded, setTeamNeeded] = useState(1);
//   const [description, setDescription] = useState('');
//   const [skills, setSkills] = useState([]);
//   const [currentSkill, setCurrentSkill] = useState('');
//   const [goodToHave, setGoodToHave] = useState('');
//   const [hackathonLink, setHackathonLink] = useState('');
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleKeyDown = (e) => {
//     if (e.key === 'Enter' || e.key === ',') {
//       e.preventDefault();
//       addSkill();
//     }
//   };

//   const addSkill = () => {
//     const trimmedSkill = currentSkill.trim().replace(/,$/, '').trim();
//     if (trimmedSkill && !skills.includes(trimmedSkill)) {
//       setSkills(prevSkills => [...prevSkills, trimmedSkill]);
//     }
//     setCurrentSkill('');
//   };
  
//   const removeSkill = (skillToRemove) => {
//     setSkills(prevSkills => prevSkills.filter(skill => skill !== skillToRemove));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');

//     if (!title || !description || skills.length === 0) {
//       return setError('Please fill out all required fields: Title, Description, and at least one Skill.');
//     }

//     setLoading(true);
//     try {
//       const newPost = {
//         creatorId: currentUser.uid,
//         postType,
//         title,
//         teamNeeded: Number(teamNeeded),
//         description,
//         skills,
//         goodToHave,
//         hackathonLink: postType === 'Hackathon' ? hackathonLink : '',
//         createdAt: serverTimestamp(),
//         status: 'Open',
//         // The imageUrl field is no longer added
//       };

//       await addDoc(collection(db, 'posts'), newPost);
//       onClose();
//     } catch (err) {
//       console.error("Error adding document: ", err);
//       setError('Failed to create post. Please try again.');
//     }
//     setLoading(false);
//   };

//   return (
//     <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//       {/* This style block is for the custom animations */}
//       <style jsx>{`
//         .modal-container { font-family: 'Inter', sans-serif; }
//         .animate-fade-in-up { animation: fadeInUp 0.3s ease-out forwards; }
//         @keyframes fadeInUp {
//           from { opacity: 0; transform: translateY(20px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         .input-dark:focus {
//           border-color: #6366f1;
//           box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.2);
//         }
//         .dramatic-button {
//           background-image: linear-gradient(to right, #16a34a, #15803d, #166534, #15803d, #16a34a);
//           background-size: 250% auto;
//           animation: gradient-flow 4s ease infinite;
//         }
//         @keyframes gradient-flow {
//           0% { background-position: 0% 50%; }
//           50% { background-position: 100% 50%; }
//           100% { background-position: 0% 50%; }
//         }
//       `}</style>

//       <div className="modal-container bg-slate-900/95 backdrop-blur-xl rounded-2xl shadow-2xl shadow-indigo-500/20 w-full max-w-4xl animate-fade-in-up border border-slate-800 max-h-[90vh] overflow-y-auto">
//         <form onSubmit={handleSubmit} className="p-8">
//           <div className="flex justify-between items-center pb-6 border-b border-slate-700">
//             <h2 className="text-3xl font-bold text-slate-50">Create a New Post</h2>
//             <button 
//               type="button" 
//               onClick={onClose} 
//               className="text-slate-400 hover:text-indigo-400 text-3xl transition-colors duration-200 hover:scale-110 transform"
//             >
//               ×
//             </button>
//           </div>
          
//           {error && (
//             <div className="bg-red-900/50 border border-red-700/50 text-red-200 p-4 rounded-lg my-6 text-sm backdrop-blur-sm">
//               {error}
//             </div>
//           )}
          
//           <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
//             {/* --- Main Content (Left Column) --- */}
//             <div className="md:col-span-2 space-y-6">
//               <InputGroup label={postType === 'Project' ? 'Project Title' : 'Hackathon Title'}>
//                 <input 
//                   value={title} 
//                   onChange={(e) => setTitle(e.target.value)} 
//                   placeholder={postType === 'Project' ? "e.g., AI for Social Good" : "e.g., FinTech Disrupt 2025"} 
//                   className="input-dark w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-400 focus:outline-none transition-all duration-200" 
//                 />
//               </InputGroup>
              
//               <InputGroup label="Skills Needed">
//                 <div className="border border-slate-700 rounded-xl p-3 flex flex-wrap gap-2 items-center bg-slate-800/30 backdrop-blur-sm">
//                   {skills.map(skill => <SkillTag key={skill} skill={skill} onRemove={() => removeSkill(skill)} />)}
//                   <input
//                     value={currentSkill}
//                     onChange={(e) => setCurrentSkill(e.target.value)}
//                     onKeyDown={handleKeyDown}
//                     placeholder="Type a skill and press Enter..."
//                     className="flex-grow focus:outline-none p-2 bg-transparent text-slate-200 placeholder-slate-400"
//                   />
//                 </div>
//               </InputGroup>
              
//               <InputGroup label="Description">
//                 <textarea 
//                   value={description} 
//                   onChange={(e) => setDescription(e.target.value)} 
//                   placeholder="Describe your project in detail..." 
//                   rows="6" 
//                   className="input-dark w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-400 focus:outline-none transition-all duration-200 resize-none" 
//                 />
//               </InputGroup>
//             </div>
            
//             {/* --- Sidebar (Right Column) --- */}
//             <div className="space-y-6">
//               <InputGroup label="Post Type">
//                 <div className="bg-slate-800/50 rounded-lg p-1 flex border border-slate-700">
//                   <button 
//                     type="button" 
//                     onClick={() => setPostType('Project')} 
//                     className={`w-1/2 p-3 rounded-md font-semibold text-center text-sm transition-all duration-200 ${
//                       postType === 'Project' 
//                         ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' 
//                         : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
//                     }`}
//                   >
//                     Project
//                   </button>
//                   <button 
//                     type="button" 
//                     onClick={() => setPostType('Hackathon')} 
//                     className={`w-1/2 p-3 rounded-md font-semibold text-center text-sm transition-all duration-200 ${
//                       postType === 'Hackathon' 
//                         ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30' 
//                         : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
//                     }`}
//                   >
//                     Hackathon
//                   </button>
//                 </div>
//               </InputGroup>
              
//               <InputGroup label="Team Members Needed">
//                 <input 
//                   type="number" 
//                   value={teamNeeded} 
//                   onChange={(e) => setTeamNeeded(e.target.value)} 
//                   min="1" 
//                   className="input-dark w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-400 focus:outline-none transition-all duration-200" 
//                 />
//               </InputGroup>
              
//               <InputGroup label="Good to Have Skills (Optional)">
//                 <input 
//                   value={goodToHave} 
//                   onChange={(e) => setGoodToHave(e.target.value)} 
//                   placeholder="e.g., UI/UX, DevOps" 
//                   className="input-dark w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-400 focus:outline-none transition-all duration-200" 
//                 />
//               </InputGroup>

//               {postType === 'Hackathon' && (
//                 <InputGroup label="Hackathon Link (Optional)">
//                   <input 
//                     value={hackathonLink} 
//                     onChange={(e) => setHackathonLink(e.target.value)} 
//                     placeholder="https://example.com" 
//                     className="input-dark w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-400 focus:outline-none transition-all duration-200" 
//                   />
//                 </InputGroup>
//               )}
//             </div>
//           </div>
          
//           <div className="mt-8 pt-6 border-t border-slate-700 flex justify-end">
//             <button 
//               type="submit" 
//               disabled={loading} 
//               className="dramatic-button text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-green-500/40 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
//             >
//               {loading ? 'Submitting...' : 'Submit Post'}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }



import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { collection, addDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Sub-components are unchanged
const SkillTag = ({ skill, onRemove }) => (
  <div className="bg-indigo-900/50 border border-indigo-500/30 text-indigo-200 text-sm font-semibold px-3 py-1 rounded-full flex items-center shadow-sm backdrop-blur-sm">
    <span>{skill}</span>
    <button onClick={onRemove} className="ml-2 text-indigo-400 hover:text-indigo-200 font-bold transition-colors">&times;</button>
  </div>
);
const InputGroup = ({ label, children }) => (
  <div>
    <label className="block text-sm font-bold text-slate-200 mb-2">{label}</label>
    {children}
  </div>
);

// The component now accepts an optional 'postToEdit' prop
export default function PostModal({ onClose, postToEdit }) {
  const { currentUser } = useAuth();
  const [postType, setPostType] = useState('Project');
  const [title, setTitle] = useState('');
  const [teamNeeded, setTeamNeeded] = useState(1);
  const [description, setDescription] = useState('');
  const [skills, setSkills] = useState([]);
  const [currentSkill, setCurrentSkill] = useState('');
  const [goodToHave, setGoodToHave] = useState('');
  const [hackathonLink, setHackathonLink] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const isEditing = !!postToEdit; // A boolean to check if we are in edit mode

  // --- NEW: This useEffect pre-fills the form if we are editing ---
  useEffect(() => {
    if (isEditing) {
      setPostType(postToEdit.postType);
      setTitle(postToEdit.title);
      setTeamNeeded(postToEdit.teamNeeded);
      setDescription(postToEdit.description);
      setSkills(postToEdit.skills || []);
      setGoodToHave(postToEdit.goodToHave || '');
      setHackathonLink(postToEdit.hackathonLink || '');
    }
  }, [postToEdit, isEditing]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addSkill();
    }
  };

  const addSkill = () => {
    const trimmedSkill = currentSkill.trim().replace(/,$/, '').trim();
    if (trimmedSkill && !skills.includes(trimmedSkill)) {
      setSkills(prevSkills => [...prevSkills, trimmedSkill]);
    }
    setCurrentSkill('');
  };
  
  const removeSkill = (skillToRemove) => {
    setSkills(prevSkills => prevSkills.filter(skill => skill !== skillToRemove));
  };

  // --- UPDATED: This function now handles both creating and updating ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!title || !description || skills.length === 0) {
      return setError('Please fill out all required fields.');
    }
    setLoading(true);

    const postData = {
      postType, title, teamNeeded: Number(teamNeeded), description, skills, goodToHave,
      hackathonLink: postType === 'Hackathon' ? hackathonLink : '',
    };

    try {
      if (isEditing) {
        // --- UPDATE logic ---
        const postRef = doc(db, 'posts', postToEdit.id);
        await updateDoc(postRef, postData);
      } else {
        // --- CREATE logic ---
        const fullPostData = {
          ...postData,
          creatorId: currentUser.uid,
          createdAt: serverTimestamp(),
          status: 'Open',
        };
        await addDoc(collection(db, 'posts'), fullPostData);
      }
      onClose();
    } catch (err) {
      console.error("Error saving document: ", err);
      setError('Failed to save post. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <style jsx>{`
        .modal-container { font-family: 'Inter', sans-serif; }
        .animate-fade-in-up { animation: fadeInUp 0.3s ease-out forwards; }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .input-dark:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.2);
        }
        .dramatic-button {
          background-image: linear-gradient(to right, #16a34a, #15803d, #166534, #15803d, #16a34a);
          background-size: 250% auto;
          animation: gradient-flow 4s ease infinite;
        }
        @keyframes gradient-flow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>

      <div className="modal-container bg-slate-900/95 backdrop-blur-xl rounded-2xl shadow-2xl shadow-indigo-500/20 w-full max-w-4xl animate-fade-in-up border border-slate-800 max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit} className="p-8">
          <div className="flex justify-between items-center pb-6 border-b border-slate-700">
            {/* The title now changes based on whether you are editing or creating */}
            <h2 className="text-3xl font-bold text-slate-50">
              {isEditing ? 'Edit Your Post' : 'Create a New Post'}
            </h2>
            <button type="button" onClick={onClose} className="text-slate-400 hover:text-indigo-400 text-3xl transition-colors duration-200 hover:scale-110 transform">×</button>
          </div>
          
          {error && <div className="bg-red-900/50 border border-red-700/50 text-red-200 p-4 rounded-lg my-6 text-sm backdrop-blur-sm">{error}</div>}
          
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <InputGroup label={postType === 'Project' ? 'Project Title' : 'Hackathon Title'}>
                <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder={postType === 'Project' ? "e.g., AI for Social Good" : "e.g., FinTech Disrupt 2025"} className="input-dark w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl" />
              </InputGroup>
              <InputGroup label="Skills Needed">
                <div className="border border-slate-700 rounded-xl p-3 flex flex-wrap gap-2 items-center bg-slate-800/30">
                  {skills.map(skill => <SkillTag key={skill} skill={skill} onRemove={() => removeSkill(skill)} />)}
                  <input value={currentSkill} onChange={(e) => setCurrentSkill(e.target.value)} onKeyDown={handleKeyDown} placeholder="Type a skill and press Enter..." className="flex-grow p-2 bg-transparent"/>
                </div>
              </InputGroup>
              <InputGroup label="Description">
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe your project in detail..." rows="6" className="input-dark w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl resize-none" />
              </InputGroup>
            </div>
            <div className="space-y-6">
              <InputGroup label="Post Type">
                <div className="bg-slate-800/50 rounded-lg p-1 flex border border-slate-700">
                  <button type="button" onClick={() => setPostType('Project')} className={`w-1/2 p-3 rounded-md font-semibold text-center text-sm transition-all duration-200 ${postType === 'Project' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' : 'text-slate-400 hover:bg-slate-700/50'}`}>Project</button>
                  <button type="button" onClick={() => setPostType('Hackathon')} className={`w-1/2 p-3 rounded-md font-semibold text-center text-sm transition-all duration-200 ${postType === 'Hackathon' ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30' : 'text-slate-400 hover:bg-slate-700/50'}`}>Hackathon</button>
                </div>
              </InputGroup>
              <InputGroup label="Team Members Needed">
                <input type="number" value={teamNeeded} onChange={(e) => setTeamNeeded(e.target.value)} min="1" className="input-dark w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl" />
              </InputGroup>
              <InputGroup label="Good to Have Skills (Optional)">
                <input value={goodToHave} onChange={(e) => setGoodToHave(e.target.value)} placeholder="e.g., UI/UX, DevOps" className="input-dark w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl" />
              </InputGroup>
              {postType === 'Hackathon' && (
                <InputGroup label="Hackathon Link (Optional)">
                  <input value={hackathonLink} onChange={(e) => setHackathonLink(e.target.value)} placeholder="https://example.com" className="input-dark w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-xl" />
                </InputGroup>
              )}
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-slate-700 flex justify-end">
            <button type="submit" disabled={loading} className="dramatic-button text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 hover:scale-105 disabled:opacity-50">
              {/* The button text also changes based on the mode */}
              {loading ? 'Saving...' : (isEditing ? 'Save Changes' : 'Submit Post')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}




