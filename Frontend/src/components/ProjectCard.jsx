import React from 'react';

const PersonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
    </svg>
);

const SkillTag = ({ skill }) => (
    <div className="bg-gray-200 text-gray-700 text-xs font-semibold px-2 py-1 rounded-full">
        {skill}
    </div>
);

export default function ProjectCard({ post, onCardClick }) {
    const cardColor = post.postType === 'Hackathon' ? 'border-purple-500' : 'border-blue-500';
    const typeColor = post.postType === 'Hackathon' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700';

    return (
        <div 
            onClick={onCardClick}
            className={`bg-white rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer border-t-4 ${cardColor}`}
        >
            <div className="p-5">
                <div className="flex justify-between items-start">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{post.title}</h3>
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${typeColor}`}>{post.postType}</span>
                </div>

                <div className="flex flex-wrap gap-2 my-3">
                    {post.skills.slice(0, 3).map(skill => ( // Show up to 3 skills
                        <SkillTag key={skill} skill={skill} />
                    ))}
                </div>

                <div className="border-t border-gray-100 pt-3 mt-3 flex items-center text-gray-600">
                    <PersonIcon />
                    Looking for {post.teamNeeded} member{post.teamNeeded > 1 ? 's' : ''}
                </div>
            </div>
        </div>
    );
}