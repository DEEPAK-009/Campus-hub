// import React from 'react';

// const PersonIcon = () => (
//     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500 mr-2" viewBox="0 0 20 20" fill="currentColor">
//         <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
//     </svg>
// );

// const SkillTag = ({ skill }) => (
//     <div className="bg-gray-200 text-gray-700 text-xs font-semibold px-2 py-1 rounded-full">
//         {skill}
//     </div>
// );

// export default function ProjectCard({ post, onCardClick }) {
//     const cardColor = post.postType === 'Hackathon' ? 'border-purple-500' : 'border-blue-500';
//     const typeColor = post.postType === 'Hackathon' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700';

//     return (
//         <div 
//             onClick={onCardClick}
//             className={`bg-white rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer border-t-4 ${cardColor}`}
//         >
//             <div className="p-5">
//                 <div className="flex justify-between items-start">
//                     <h3 className="text-lg font-bold text-gray-900 mb-2">{post.title}</h3>
//                     <span className={`text-xs font-bold px-2 py-1 rounded-full ${typeColor}`}>{post.postType}</span>
//                 </div>

//                 <div className="flex flex-wrap gap-2 my-3">
//                     {post.skills.slice(0, 3).map(skill => ( // Show up to 3 skills
//                         <SkillTag key={skill} skill={skill} />
//                     ))}
//                 </div>

//                 <div className="border-t border-gray-100 pt-3 mt-3 flex items-center text-gray-600">
//                     <PersonIcon />
//                     Looking for {post.teamNeeded} member{post.teamNeeded > 1 ? 's' : ''}
//                 </div>
//             </div>
//         </div>
//     );
// }

import React from 'react';

const PersonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-400 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
    </svg>
);

const SkillTag = ({ skill }) => (
    <div className="bg-slate-900/50 text-slate-300 text-xs font-semibold px-2.5 py-1 rounded-full border border-slate-700">
        {skill}
    </div>
);

export default function ProjectCard({ post, onCardClick }) {
    const isHackathon = post.postType === 'Hackathon';

    const backgroundGradient = isHackathon 
        ? 'from-purple-900/40 via-slate-900 to-slate-900' 
        : 'from-blue-900/40 via-slate-900 to-slate-900';
    
    const glowColor = isHackathon ? 'hover:shadow-purple-500/20' : 'hover:shadow-blue-500/20';
    
    const headerTextColor = isHackathon
        ? 'from-purple-400 to-pink-400'
        : 'from-blue-400 to-cyan-400';

    return (
        <div 
            onClick={onCardClick}
            // Added min-h-[450px] to make cards taller
            className={`bg-gradient-to-b ${backgroundGradient} rounded-2xl shadow-lg 
                       transition-all duration-300 cursor-pointer flex flex-col h-full
                       hover:-translate-y-2 ${glowColor} overflow-hidden  min-h-[350px]`}
        >
            {/* Increased padding from p-6 to p-8 */}
            <div className="p-9 flex flex-col flex-grow">
                <div className="mb-4">
                    <h2 className={`text-3xl font-extrabold bg-gradient-to-r ${headerTextColor} text-transparent bg-clip-text mb-1`}>
                        {post.postType.toUpperCase()}
                    </h2>
                    <h3 className="text-xl font-bold text-slate-50 break-words">
                        {post.title}
                    </h3>
                </div>

                {post.imageUrl && (
                    <div className="aspect-video w-full overflow-hidden rounded-lg my-4">
                        <img 
                            src={post.imageUrl} 
                            alt={`${post.title} AI generated art`} 
                            className="w-full h-full object-cover"
                        />
                    </div>
                )}
                
                <div className="flex flex-wrap gap-2">
                    {post.skills.slice(0, 3).map(skill => (
                        <SkillTag key={skill} skill={skill} />
                    ))}
                    {post.skills.length > 3 && (
                        <div className="text-xs font-semibold text-slate-400 self-center">
                            +{post.skills.length - 3} more
                        </div>
                    )}
                </div>

                <div className="mt-auto border-t border-slate-700 pt-4 flex items-center text-slate-400 mt-5">
                    <PersonIcon />
                    Looking for {post.teamNeeded} member{post.teamNeeded > 1 ? 's' : ''}
                </div>
            </div>
        </div>
    );
}



