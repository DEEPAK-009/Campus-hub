


// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../context/AuthContext';
// import { db, storage } from '../firebase';
// import { doc, getDoc, setDoc } from 'firebase/firestore';
// import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";

// // --- Helper Icon Components (Styled for Dark Mode) ---
// const FileIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 inline-block" viewBox="0 0 20 20" fill="currentColor">
//     <path d="M9 2a2 2 0 00-2 2v8a2 2 0 002 2h2a2 2 0 002-2V4a2 2 0 00-2-2H9z" />
//     <path fillRule="evenodd" d="M4 16a4 4 0 014-4h4a4 4 0 010 8H8a4 4 0 01-4-4z" clipRule="evenodd" />
//   </svg>
// );
// const UploadIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
//       <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
//   </svg>
// );

// export default function ProfileModal({ onClose }) {
//   const { currentUser } = useAuth();
//   const [isEditing, setIsEditing] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [profileData, setProfileData] = useState({
//     fullName: '', year: '', department: '', githubUrl: '', linkedinUrl: '', resumeUrl: '',
//   });
  
//   const [resumeFile, setResumeFile] = useState(null);
//   const [uploadProgress, setUploadProgress] = useState(0);
//   const [isUploading, setIsUploading] = useState(false);
//   const [error, setError] = useState('');

//   // All the logic (useEffect, handleChange, handleFileChange, validateLinks, handleSave) remains the same.
//   // We are only changing the JSX (the UI).
//   useEffect(() => {
//     const fetchProfileData = async () => {
//       if (!currentUser) return;
//       const docRef = doc(db, 'users', currentUser.uid);
//       const docSnap = await getDoc(docRef);
//       if (docSnap.exists()) {
//         setProfileData(prevData => ({ ...prevData, ...docSnap.data() }));
//       }
//       setLoading(false);
//     };
//     fetchProfileData();
//   }, [currentUser]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setProfileData(prevData => ({ ...prevData, [name]: value }));
//   };
  
//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     if (file.type !== 'application/pdf') {
//         return setError('Please upload a PDF file.');
//     }
//     if (file.size > 5 * 1024 * 1024) {
//         return setError('File size cannot exceed 5MB.');
//     }
//     setError('');
//     setResumeFile(file);
//   };
  
//   const validateLinks = () => {
//     const { githubUrl, linkedinUrl } = profileData;
//     if (githubUrl && !/^https:\/\/github\.com\/[a-zA-Z0-9_-]+$/.test(githubUrl)) {
//       setError('Please enter a valid GitHub profile URL (e.g., https://github.com/username).');
//       return false;
//     }
//     if (linkedinUrl && !/^https:\/\/www\.linkedin\.com\/in\/[a-zA-Z0-9_-]+(\/)?$/.test(linkedinUrl)) {
//       setError('Please enter a valid LinkedIn profile URL (e.g., https://www.linkedin.com/in/username).');
//       return false;
//     }
//     return true;
//   };

//   const handleSave = async (e) => {
//     e.preventDefault();
//     setError('');

//     if (!validateLinks()) {
//       return;
//     }

//     if (!currentUser) return;
    
//     let finalResumeUrl = profileData.resumeUrl;

//     if (resumeFile) {
//       setIsUploading(true);
//       const storageRef = ref(storage, `resumes/${currentUser.uid}/${resumeFile.name}`);
//       const uploadTask = uploadBytesResumable(storageRef, resumeFile);

//       try {
//         await new Promise((resolve, reject) => {
//           uploadTask.on('state_changed', 
//             (snapshot) => setUploadProgress((snapshot.bytesTransferred / snapshot.totalBytes) * 100), 
//             (error) => {
//               console.error("Upload failed:", error);
//               setError("File upload failed. Please try again.");
//               reject(error);
//             }, 
//             async () => {
//               finalResumeUrl = await getDownloadURL(uploadTask.snapshot.ref);
//               resolve();
//             }
//           );
//         });
//       } catch (uploadError) {
//         return setIsUploading(false);
//       }
//       setIsUploading(false);
//     }
    
//     const userDocRef = doc(db, 'users', currentUser.uid);
//     const finalProfileData = { ...profileData, resumeUrl: finalResumeUrl };

//     try {
//       await setDoc(userDocRef, finalProfileData, { merge: true });
//       setProfileData(finalProfileData);
//       setIsEditing(false);
//       setResumeFile(null);
//     } catch (dbError) {
//       console.error("Error saving profile to Firestore: ", dbError);
//       setError("Failed to save profile data.");
//     }
//   };


//   const renderField = (label, value, isLink = false) => (
//     <div>
//       <dt className="text-sm font-medium text-slate-400">{label}</dt>
//       {value ? (
//         isLink ? (
//           <a href={value} target="_blank" rel="noopener noreferrer" className="mt-1 text-md text-indigo-400 hover:underline break-words">
//             View Link
//           </a>
//         ) : (
//           <dd className="mt-1 text-md text-slate-100 break-words">{value}</dd>
//         )
//       ) : (
//         <dd className="mt-1 text-md text-slate-500 italic">Not set</dd>
//       )}
//     </div>
//   );

//   return (
//     // New translucent backdrop with blur effect
//     <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-opacity duration-300">
//       {/* New dark mode modal container with glowing border */}
//       <div className="bg-slate-900/70 border border-slate-700 text-slate-200 rounded-2xl shadow-2xl shadow-indigo-500/10 w-full max-w-2xl transform transition-all">
//         {loading ? (
//           <div className="p-8 text-center text-slate-400">Loading Profile...</div>
//         ) : isEditing ? (
//           // --- EDIT VIEW (Dark Mode) ---
//           <form onSubmit={handleSave} className="p-8">
//             <div className="flex justify-between items-center mb-6">
//               <h2 className="text-3xl font-bold text-white">Edit Profile</h2>
//               <button type="button" onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-white text-2xl">&times;</button>
//             </div>
            
//             {error && <p className="bg-red-500/20 text-red-300 p-3 rounded-md mb-4 text-sm">{error}</p>}
            
//             <div className="space-y-4">
//               {/* Dark mode styled inputs */}
//               <input name="fullName" value={profileData.fullName} onChange={handleChange} placeholder="Full Name" className="w-full p-3 bg-slate-800 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" required />
//               <select name="year" value={profileData.year} onChange={handleChange} className="w-full p-3 bg-slate-800 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" required>
//                 <option value="">Select Year</option>
//                 <option value="Year 1">Year 1</option><option value="Year 2">Year 2</option><option value="Year 3">Year 3</option><option value="Year 4">Year 4</option>
//               </select>
//               <input name="department" value={profileData.department} onChange={handleChange} placeholder="Department" className="w-full p-3 bg-slate-800 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" required />
//               <input name="githubUrl" value={profileData.githubUrl} onChange={handleChange} placeholder="GitHub URL" className="w-full p-3 bg-slate-800 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
//               <input name="linkedinUrl" value={profileData.linkedinUrl} onChange={handleChange} placeholder="LinkedIn URL" className="w-full p-3 bg-slate-800 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
              
//               <div>
//                 <label className="block text-sm font-medium text-slate-400 mb-1">Resume (PDF, max 5MB)</label>
//                 <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-600 border-dashed rounded-md">
//                     <div className="space-y-1 text-center">
//                         <UploadIcon />
//                         <div className="flex text-sm text-slate-400">
//                             <label htmlFor="file-upload" className="relative cursor-pointer bg-slate-800 rounded-md font-medium text-indigo-400 hover:text-indigo-300 focus-within:outline-none px-2">
//                                 <span>Upload a file</span>
//                                 <input id="file-upload" name="file-upload" type="file" className="sr-only" accept=".pdf" onChange={handleFileChange} />
//                             </label>
//                             <p className="pl-1">or drag and drop</p>
//                         </div>
//                         {resumeFile ? (<p className="text-xs text-green-400">{resumeFile.name} selected</p>) : (<p className="text-xs text-slate-500">No file chosen</p>)}
//                     </div>
//                 </div>
//               </div>
              
//               {isUploading && (
//                   <div className="w-full bg-slate-700 rounded-full"><div className="bg-indigo-600 text-xs font-medium text-blue-100 text-center p-0.5 leading-none rounded-full" style={{ width: `${uploadProgress}%` }}>{Math.round(uploadProgress)}%</div></div>
//               )}
//             </div>

//             <div className="mt-6 flex justify-end">
//               <button type="submit" disabled={isUploading} className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-6 rounded-lg disabled:bg-indigo-800 disabled:text-slate-400 transition-colors">
//                 {isUploading ? 'Uploading...' : 'Save Changes'}
//               </button>
//             </div>
//           </form>
//         ) : (
//           // --- DISPLAY VIEW (Dark Mode) ---
//           <div className="p-8">
//             <div className="flex justify-between items-center mb-6">
//               <h2 className="text-3xl font-bold text-white">My Profile</h2>
//               <div className="flex items-center gap-4">
//                 <button onClick={() => setIsEditing(true)} className="border border-indigo-500 text-indigo-400 px-4 py-2 rounded-lg font-semibold hover:bg-indigo-500 hover:text-white transition-colors">Edit Profile</button>
//                 <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl">&times;</button>
//               </div>
//             </div>

//             <div className="border-t border-slate-700 pt-6">
//               <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">
//                 {renderField("Full Name", profileData.fullName)}
//                 {renderField("Email Address", currentUser.email)}
//                 {renderField("Year", profileData.year)}
//                 {renderField("Department", profileData.department)}
//                 {renderField("GitHub", profileData.githubUrl, true)}
//                 {renderField("LinkedIn", profileData.linkedinUrl, true)}
//                 <div>
//                   <dt className="text-sm font-medium text-slate-400">Resume</dt>
//                   {profileData.resumeUrl ? (<a href={profileData.resumeUrl} target="_blank" rel="noopener noreferrer" className="mt-1 flex items-center text-indigo-400 hover:underline"><FileIcon /> View Resume</a>) : (<dd className="mt-1 text-md text-slate-500 italic">Not set</dd>)}
//                 </div>
//               </dl>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }



import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db, storage } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";

// --- Helper Icon Components (Styled for Dark Mode) ---
const FileIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 inline-block" viewBox="0 0 20 20" fill="currentColor">
    <path d="M9 2a2 2 0 00-2 2v8a2 2 0 002 2h2a2 2 0 002-2V4a2 2 0 00-2-2H9z" />
    <path fillRule="evenodd" d="M4 16a4 4 0 014-4h4a4 4 0 010 8H8a4 4 0 01-4-4z" clipRule="evenodd" />
  </svg>
);
const UploadIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
  </svg>
);

export default function ProfileModal({ onClose, userId }) {
  const { currentUser } = useAuth();
  
  const profileUserId = userId || currentUser.uid;
  const isOwnProfile = profileUserId === currentUser.uid;

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [profileData, setProfileData] = useState({
    fullName: '', year: '', department: '', githubUrl: '', linkedinUrl: '', resumeUrl: '',
  });
  
  const [resumeFile, setResumeFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfileData = async () => {
      setLoading(true);
      const docRef = doc(db, 'users', profileUserId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setProfileData(prevData => ({ ...prevData, ...docSnap.data() }));
      }
      setLoading(false);
    };
    fetchProfileData();
  }, [profileUserId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prevData => ({ ...prevData, [name]: value }));
  };
  
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
        return setError('Please upload a PDF file.');
    }
    if (file.size > 5 * 1024 * 1024) {
        return setError('File size cannot exceed 5MB.');
    }
    setError('');
    setResumeFile(file);
  };
  
  const validateLinks = () => {
    const { githubUrl, linkedinUrl } = profileData;
    if (githubUrl && !/^https:\/\/github\.com\/[a-zA-Z0-9_-]+$/.test(githubUrl)) {
      setError('Please enter a valid GitHub profile URL (e.g., https://github.com/username).');
      return false;
    }
    if (linkedinUrl && !/^https:\/\/www\.linkedin\.com\/in\/[a-zA-Z0-9_-]+(\/)?$/.test(linkedinUrl)) {
      setError('Please enter a valid LinkedIn profile URL (e.g., https://www.linkedin.com/in/username).');
      return false;
    }
    return true;
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');

    if (!validateLinks()) {
      return;
    }

    if (!currentUser) return;
    
    let finalResumeUrl = profileData.resumeUrl;

    if (resumeFile) {
      setIsUploading(true);
      const storageRef = ref(storage, `resumes/${currentUser.uid}/${resumeFile.name}`);
      const uploadTask = uploadBytesResumable(storageRef, resumeFile);

      try {
        await new Promise((resolve, reject) => {
          uploadTask.on('state_changed', 
            (snapshot) => setUploadProgress((snapshot.bytesTransferred / snapshot.totalBytes) * 100), 
            (error) => {
              console.error("Upload failed:", error);
              setError("File upload failed. Please try again.");
              reject(error);
            }, 
            async () => {
              finalResumeUrl = await getDownloadURL(uploadTask.snapshot.ref);
              resolve();
            }
          );
        });
      } catch (uploadError) {
        return setIsUploading(false);
      }
      setIsUploading(false);
    }
    
    const userDocRef = doc(db, 'users', currentUser.uid);
    const finalProfileData = { ...profileData, resumeUrl: finalResumeUrl };

    try {
      await setDoc(userDocRef, finalProfileData, { merge: true });
      setProfileData(finalProfileData);
      setIsEditing(false);
      setResumeFile(null);
    } catch (dbError) {
      console.error("Error saving profile to Firestore: ", dbError);
      setError("Failed to save profile data.");
    }
  };


  const renderField = (label, value, isLink = false) => (
    <div>
      <dt className="text-sm font-medium text-slate-400">{label}</dt>
      {value ? (
        isLink ? (
          <a href={value} target="_blank" rel="noopener noreferrer" className="mt-1 text-md text-indigo-400 hover:underline break-words">View Link</a>
        ) : (
          <dd className="mt-1 text-md text-slate-100 break-words">{value}</dd>
        )
      ) : (
        <dd className="mt-1 text-md text-slate-500 italic">Not set</dd>
      )}
    </div>
  );

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center z-[60] p-4 transition-opacity duration-300">
      <div className="bg-slate-900/70 border border-slate-700 text-slate-200 rounded-2xl shadow-2xl shadow-indigo-500/10 w-full max-w-2xl transform transition-all">
        {loading ? (
          <div className="p-8 text-center text-slate-400">Loading Profile...</div>
        ) : isEditing && isOwnProfile ? (
          <form onSubmit={handleSave} className="p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-white">Edit Profile</h2>
              <button type="button" onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-white text-2xl">&times;</button>
            </div>
            {error && <p className="bg-red-500/20 text-red-300 p-3 rounded-md mb-4 text-sm">{error}</p>}
            <div className="space-y-4">
              <input name="fullName" value={profileData.fullName} onChange={handleChange} placeholder="Full Name" className="w-full p-3 bg-slate-800 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500" required />
              <select name="year" value={profileData.year} onChange={handleChange} className="w-full p-3 bg-slate-800 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500" required>
                <option value="">Select Year</option>
                <option value="Year 1">Year 1</option><option value="Year 2">Year 2</option><option value="Year 3">Year 3</option><option value="Year 4">Year 4</option>
              </select>
              <input name="department" value={profileData.department} onChange={handleChange} placeholder="Department" className="w-full p-3 bg-slate-800 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500" required />
              <input name="githubUrl" value={profileData.githubUrl} onChange={handleChange} placeholder="GitHub URL" className="w-full p-3 bg-slate-800 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500" />
              <input name="linkedinUrl" value={profileData.linkedinUrl} onChange={handleChange} placeholder="LinkedIn URL" className="w-full p-3 bg-slate-800 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500" />
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-1">Resume (PDF, max 5MB)</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-600 border-dashed rounded-md">
                    <div className="space-y-1 text-center">
                        <UploadIcon />
                        <div className="flex text-sm text-slate-400">
                            <label htmlFor="file-upload" className="relative cursor-pointer bg-slate-800 rounded-md font-medium text-indigo-400 hover:text-indigo-300 focus-within:outline-none px-2">
                                <span>Upload a file</span>
                                <input id="file-upload" name="file-upload" type="file" className="sr-only" accept=".pdf" onChange={handleFileChange} />
                            </label>
                            <p className="pl-1">or drag and drop</p>
                        </div>
                        {resumeFile ? (<p className="text-xs text-green-400">{resumeFile.name} selected</p>) : (<p className="text-xs text-slate-500">No file chosen</p>)}
                    </div>
                </div>
              </div>
              {isUploading && (
                  <div className="w-full bg-slate-700 rounded-full"><div className="bg-indigo-600 text-xs font-medium text-blue-100 text-center p-0.5 leading-none rounded-full" style={{ width: `${uploadProgress}%` }}>{Math.round(uploadProgress)}%</div></div>
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <button type="submit" disabled={isUploading} className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-6 rounded-lg disabled:bg-indigo-800 disabled:text-slate-400 transition-colors">
                {isUploading ? 'Uploading...' : 'Save Changes'}
              </button>
            </div>
          </form>
        ) : (
          <div className="p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-white">
                {isOwnProfile ? 'My Profile' : `${profileData.fullName || 'User'}'s Profile`}
              </h2>
              <div className="flex items-center gap-4">
                {isOwnProfile && (
                  <button onClick={() => setIsEditing(true)} className="border border-indigo-500 text-indigo-400 px-4 py-2 rounded-lg font-semibold hover:bg-indigo-500 hover:text-white transition-colors">Edit Profile</button>
                )}
                <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl">&times;</button>
              </div>
            </div>
            <div className="border-t border-slate-700 pt-6">
              <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">
                {renderField("Full Name", profileData.fullName)}
                {isOwnProfile && renderField("Email Address", currentUser.email)}
                {renderField("Year", profileData.year)}
                {renderField("Department", profileData.department)}
                {renderField("GitHub", profileData.githubUrl, true)}
                {renderField("LinkedIn", profileData.linkedinUrl, true)}
                <div>
                  <dt className="text-sm font-medium text-slate-400">Resume</dt>
                  {profileData.resumeUrl ? (<a href={profileData.resumeUrl} target="_blank" rel="noopener noreferrer" className="mt-1 flex items-center text-indigo-400 hover:underline"><FileIcon /> View Resume</a>) : (<dd className="mt-1 text-md text-slate-500 italic">Not set</dd>)}
                </div>
              </dl>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}