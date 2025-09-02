// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../context/AuthContext';
// import { db, storage } from '../firebase';
// import { doc, getDoc, setDoc } from 'firebase/firestore';
// import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";

// // --- Helper Icon Components ---
// const FileIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 inline-block" viewBox="0 0 20 20" fill="currentColor">
//     <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 0v12h8V4H6z" clipRule="evenodd" />
//     <path d="M8 8a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
//   </svg>
// );
// const UploadIcon = () => (
//   <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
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
  
//   // State for both validation and file handling
//   const [resumeFile, setResumeFile] = useState(null);
//   const [uploadProgress, setUploadProgress] = useState(0);
//   const [isUploading, setIsUploading] = useState(false);
//   const [error, setError] = useState('');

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
//       return; // Stop if link validation fails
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
//       <dt className="text-sm font-medium text-gray-500">{label}</dt>
//       {value ? (
//         isLink ? (
//           <a href={value} target="_blank" rel="noopener noreferrer" className="mt-1 text-md text-indigo-600 hover:underline break-words">View Link</a>
//         ) : (
//           <dd className="mt-1 text-md text-gray-900 break-words">{value}</dd>
//         )
//       ) : (
//         <dd className="mt-1 text-md text-gray-400">Not set</dd>
//       )}
//     </div>
//   );

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl transform transition-all">
//         {loading ? (
//           <div className="p-8 text-center">Loading Profile...</div>
//         ) : isEditing ? (
//           <form onSubmit={handleSave} className="p-8">
//             <div className="flex justify-between items-center mb-6">
//               <h2 className="text-2xl font-bold text-gray-900">Edit Profile</h2>
//               <button type="button" onClick={() => setIsEditing(false)} className="text-gray-500 hover:text-gray-800">&times;</button>
//             </div>
            
//             {error && <p className="bg-red-100 text-red-700 p-3 rounded-md mb-4 text-sm">{error}</p>}
            
//             <div className="space-y-4">
//               <input name="fullName" value={profileData.fullName} onChange={handleChange} placeholder="Full Name" className="w-full p-2 border rounded" required />
//               <select name="year" value={profileData.year} onChange={handleChange} className="w-full p-2 border rounded" required>
//                 <option value="">Select Year</option>
//                 <option value="Year 1">Year 1</option><option value="Year 2">Year 2</option><option value="Year 3">Year 3</option><option value="Year 4">Year 4</option>
//               </select>
//               <input name="department" value={profileData.department} onChange={handleChange} placeholder="Department" className="w-full p-2 border rounded" required />
//               <input name="githubUrl" value={profileData.githubUrl} onChange={handleChange} placeholder="GitHub URL (e.g., https://github.com/username)" className="w-full p-2 border rounded" />
//               <input name="linkedinUrl" value={profileData.linkedinUrl} onChange={handleChange} placeholder="LinkedIn URL (e.g., https://www.linkedin.com/in/username)" className="w-full p-2 border rounded" />
              
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Resume (PDF, max 5MB)</label>
//                 <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
//                     <div className="space-y-1 text-center">
//                         <UploadIcon />
//                         <div className="flex text-sm text-gray-600">
//                             <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none">
//                                 <span>Upload a file</span>
//                                 <input id="file-upload" name="file-upload" type="file" className="sr-only" accept=".pdf" onChange={handleFileChange} />
//                             </label>
//                             <p className="pl-1">or drag and drop</p>
//                         </div>
//                         {resumeFile ? (<p className="text-xs text-green-600">{resumeFile.name} selected</p>) : (<p className="text-xs text-gray-500">No file chosen</p>)}
//                     </div>
//                 </div>
//               </div>
              
//               {isUploading && (
//                   <div className="w-full bg-gray-200 rounded-full"><div className="bg-indigo-600 text-xs font-medium text-blue-100 text-center p-0.5 leading-none rounded-full" style={{ width: `${uploadProgress}%` }}>{Math.round(uploadProgress)}%</div></div>
//               )}
//             </div>

//             <div className="mt-6 flex justify-end">
//               <button type="submit" disabled={isUploading} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg disabled:bg-indigo-400">
//                 {isUploading ? 'Uploading...' : 'Save Changes'}
//               </button>
//             </div>
//           </form>
//         ) : (
//           <div className="p-8">
//             <div className="flex justify-between items-center mb-6">
//               <h2 className="text-2xl font-bold text-gray-900">My Profile</h2>
//               <div className="flex items-center gap-4">
//                 <button onClick={() => setIsEditing(true)} className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-lg font-semibold hover:bg-indigo-200">Edit Profile</button>
//                 <button onClick={onClose} className="text-gray-500 hover:text-gray-800">&times;</button>
//               </div>
//             </div>

//             <div className="border-t border-gray-200 pt-6">
//               <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-8">
//                 {renderField("Full Name", profileData.fullName)}
//                 {renderField("Email Address", currentUser.email)}
//                 {renderField("Year", profileData.year)}
//                 {renderField("Department", profileData.department)}
//                 {renderField("GitHub", profileData.githubUrl, true)}
//                 {renderField("LinkedIn", profileData.linkedinUrl, true)}
//                 <div>
//                   <dt className="text-sm font-medium text-gray-500">Resume</dt>
//                   {profileData.resumeUrl ? (<a href={profileData.resumeUrl} target="_blank" rel="noopener noreferrer" className="mt-1 flex items-center text-indigo-600 hover:underline"><FileIcon /> View Resume</a>) : (<dd className="mt-1 text-md text-gray-400">Not set</dd>)}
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

export default function ProfileModal({ onClose }) {
  const { currentUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [profileData, setProfileData] = useState({
    fullName: '', year: '', department: '', githubUrl: '', linkedinUrl: '', resumeUrl: '',
  });
  
  const [resumeFile, setResumeFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');

  // All the logic (useEffect, handleChange, handleFileChange, validateLinks, handleSave) remains the same.
  // We are only changing the JSX (the UI).
  useEffect(() => {
    const fetchProfileData = async () => {
      if (!currentUser) return;
      const docRef = doc(db, 'users', currentUser.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setProfileData(prevData => ({ ...prevData, ...docSnap.data() }));
      }
      setLoading(false);
    };
    fetchProfileData();
  }, [currentUser]);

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
          <a href={value} target="_blank" rel="noopener noreferrer" className="mt-1 text-md text-indigo-400 hover:underline break-words">
            View Link
          </a>
        ) : (
          <dd className="mt-1 text-md text-slate-100 break-words">{value}</dd>
        )
      ) : (
        <dd className="mt-1 text-md text-slate-500 italic">Not set</dd>
      )}
    </div>
  );

  return (
    // New translucent backdrop with blur effect
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-opacity duration-300">
      {/* New dark mode modal container with glowing border */}
      <div className="bg-slate-900/70 border border-slate-700 text-slate-200 rounded-2xl shadow-2xl shadow-indigo-500/10 w-full max-w-2xl transform transition-all">
        {loading ? (
          <div className="p-8 text-center text-slate-400">Loading Profile...</div>
        ) : isEditing ? (
          // --- EDIT VIEW (Dark Mode) ---
          <form onSubmit={handleSave} className="p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-white">Edit Profile</h2>
              <button type="button" onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-white text-2xl">&times;</button>
            </div>
            
            {error && <p className="bg-red-500/20 text-red-300 p-3 rounded-md mb-4 text-sm">{error}</p>}
            
            <div className="space-y-4">
              {/* Dark mode styled inputs */}
              <input name="fullName" value={profileData.fullName} onChange={handleChange} placeholder="Full Name" className="w-full p-3 bg-slate-800 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" required />
              <select name="year" value={profileData.year} onChange={handleChange} className="w-full p-3 bg-slate-800 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" required>
                <option value="">Select Year</option>
                <option value="Year 1">Year 1</option><option value="Year 2">Year 2</option><option value="Year 3">Year 3</option><option value="Year 4">Year 4</option>
              </select>
              <input name="department" value={profileData.department} onChange={handleChange} placeholder="Department" className="w-full p-3 bg-slate-800 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" required />
              <input name="githubUrl" value={profileData.githubUrl} onChange={handleChange} placeholder="GitHub URL" className="w-full p-3 bg-slate-800 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
              <input name="linkedinUrl" value={profileData.linkedinUrl} onChange={handleChange} placeholder="LinkedIn URL" className="w-full p-3 bg-slate-800 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
              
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
          // --- DISPLAY VIEW (Dark Mode) ---
          <div className="p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-white">My Profile</h2>
              <div className="flex items-center gap-4">
                <button onClick={() => setIsEditing(true)} className="border border-indigo-500 text-indigo-400 px-4 py-2 rounded-lg font-semibold hover:bg-indigo-500 hover:text-white transition-colors">Edit Profile</button>
                <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl">&times;</button>
              </div>
            </div>

            <div className="border-t border-slate-700 pt-6">
              <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">
                {renderField("Full Name", profileData.fullName)}
                {renderField("Email Address", currentUser.email)}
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


