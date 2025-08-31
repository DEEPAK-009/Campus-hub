import React from 'react';

const ProjectCard = ({ project }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all transform cursor-pointer">
      <div className="flex justify-between items-start">
        <div>
          <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-indigo-600 bg-indigo-200">
            Project
          </span>
          <h3 className="text-xl font-bold text-gray-800 mt-2">{project.title}</h3>
        </div>
      </div>
      <div className="mt-4">
        <p className="text-sm text-gray-600">
          Looking for <span className="font-bold">{project.lookingFor}</span> members
        </p>
        <button className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors">
          View Details
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;