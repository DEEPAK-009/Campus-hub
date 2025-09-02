// import React, { useState } from 'react';

// const FilterButton = ({ label, isSelected, onClick }) => (
//   <button
//     onClick={onClick}
//     className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${
//       isSelected
//         ? 'bg-indigo-600 text-white shadow'
//         : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
//     }`}
//   >
//     {label}
//   </button>
// );

// export default function SortFilter({ onClose, onApplyFilters }) {
//   const [category, setCategory] = useState(null); // 'Project' or 'Hackathon'
//   const [year, setYear] = useState(null); // 'Year 1', 'Year 2', etc.

//   const handleApply = () => {
//     onApplyFilters({ category, year });
//     onClose();
//   };

//   const handleReset = () => {
//     setCategory(null);
//     setYear(null);
//     onApplyFilters({ category: null, year: null }); // Also reset on the dashboard
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md transform transition-all p-8">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-bold text-gray-900">Sort & Filter</h2>
//           <button onClick={onClose} className="text-gray-400 hover:text-gray-800 text-2xl">&times;</button>
//         </div>

//         <div className="space-y-6">
//           {/* Category Filter */}
//           <div>
//             <h3 className="text-lg font-semibold text-gray-800 mb-3">Category</h3>
//             <div className="flex space-x-3">
//               <FilterButton label="Hackathons" isSelected={category === 'Hackathon'} onClick={() => setCategory('Hackathon')} />
//               <FilterButton label="Projects" isSelected={category === 'Project'} onClick={() => setCategory('Project')} />
//             </div>
//           </div>

//           {/* Year Filter */}
//           <div>
//             <h3 className="text-lg font-semibold text-gray-800 mb-3">Year</h3>
//             <div className="flex flex-wrap gap-3">
//               <FilterButton label="Year 1" isSelected={year === 'Year 1'} onClick={() => setYear('Year 1')} />
//               <FilterButton label="Year 2" isSelected={year === 'Year 2'} onClick={() => setYear('Year 2')} />
//               <FilterButton label="Year 3" isSelected={year === 'Year 3'} onClick={() => setYear('Year 3')} />
//               <FilterButton label="Year 4" isSelected={year === 'Year 4'} onClick={() => setYear('Year 4')} />
//             </div>
//           </div>
//         </div>

//         {/* Action Buttons */}
//         <div className="mt-8 pt-6 border-t border-gray-200 flex justify-end space-x-4">
//           <button onClick={handleReset} className="bg-gray-100 text-gray-800 font-bold py-2 px-6 rounded-lg hover:bg-gray-200">
//             Reset
//           </button>
//           <button onClick={handleApply} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-lg">
//             Apply Filters
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

