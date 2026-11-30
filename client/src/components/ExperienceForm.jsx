import React from 'react';

export default function ExperienceForm({ cvData, setCvData }) {

  const addExperience = () => {
    setCvData({
      ...cvData,
      experience: [...cvData.experience, { company: '', position: '', startDate: '', endDate: '', description: '' }]
    });
  };

  return (
    <div className="space-y-6 rounded-xl">
      {/* Dynamic List Block Controls */}
      <div>
        <div className="flex justify-between items-center mb-2 mt-4">
          <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide">Parcours professionnel</h3>
          {/* <p className='text-sm'>Ajoutez votre expérience professionnelle.</p> */}

          <button type="button" onClick={addExperience} className="text-xs bg-gray-100 text-blue-600 px-2 py-1 rounded border border-blue-200 hover:bg-blue-50">
            + Ajouter une experience
          </button>
        </div>
        {cvData.experience.map((exp, index) => (
          <div key={index} className="p-3 bg-gray-50 border rounded-md mb-2 space-y-2">
            <input 
              type="text" placeholder="Company Name" 
              onChange={(e) => {
                const updated = [...cvData.experience];
                updated[index].company = e.target.value;
                setCvData({ ...cvData, experience: updated });
              }}
              className="w-full border rounded px-4 py-2 text-xs" 
            />
          </div>
        ))}
      </div>
    </div>
  );
}
