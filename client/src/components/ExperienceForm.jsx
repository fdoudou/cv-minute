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
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Parcours professionnel</h3>
          {/* <p className='text-sm'>Ajoutez votre expérience professionnelle.</p> */}

          <button type="button" onClick={addExperience} className="text-xs bg-gray-100 text-blue-600 px-2 py-1 rounded border border-blue-200 hover:bg-blue-50">
            + Ajouter une experience
          </button>
        </div>
        {cvData.experience.map((exp, index) => (
          <div key={index} className="p-3 bg-gray-50 border rounded mb-2 space-y-2">
            <span className="flex justify-between items-center gap-1 mb-2 mt-2">
              <strong className='text-xs font-medium text-gray-700 uppercase'>Experience {index + 1}</strong>
              <button type="button" onClick={() => {
                const updated = [...cvData.experience];
                updated.splice(index, 1);
                setCvData({ ...cvData, experience: updated });
              }} className="text-xs bg-gray-100 text-red-600 px-2 py-2 rounded border border-red-200 hover:bg-red-50">Supprimer</button>
            </span>
            
            <span className="flex justify-between items-center gap-1 mb-2 mt-2">
                <input type="text" name='company' placeholder="Nom de l'entreprise" 
                  onChange={(e) => {
                    const updated = [...cvData.experience];
                    updated[index].company = e.target.value;
                    setCvData({ ...cvData, experience: updated });
                  }}
                  className="w-full border rounded px-4 py-2 text-xs" 
                />
                <input type="text" name='role' placeholder="Poste occupé" 
                  onChange={(e) => {
                    const updated = [...cvData.experience];
                    updated[index].role = e.target.value;
                    setCvData({ ...cvData, experience: updated });
                  }}
                  className="w-full border rounded px-4 py-2 text-xs" 
                />
            </span>
            <span className="flex justify-between items-center gap-1 mb-2 mt-2">
                <input type="month" name='start-date' placeholder="Date de début" 
                  onChange={(e) => {
                    const updated = [...cvData.experience];
                    updated[index].start = e.target.value;
                    setCvData({ ...cvData, experience: updated });
                  }}
                  className="w-full border rounded px-4 py-2 text-xs" 
                />
                <input 
                  type="month" name='end-date' placeholder="Date de fin" 
                  onChange={(e) => {
                    const updated = [...cvData.experience];
                    updated[index].end = e.target.value;
                    setCvData({ ...cvData, experience: updated });
                  }}
                  className="w-full border rounded px-4 py-2 text-xs" 
                />
            </span>
            <span className='mb-2 mt-2'>
              <label htmlFor='summary' className="block text-xs font-medium text-gray-700 uppercase">Résumé du poste</label>
              <textarea id='experience-desc' name="experience-desc" onChange={(e) => {
                    const updated = [...cvData.experience];
                    updated[index].description = e.target.value;
                    setCvData({ ...cvData, experience: updated });
                  }} className="mt-1 w-full border rounded px-4 py-4 text-sm focus:ring-2 focus:ring-blue-500" placeholder='Rédigez un résumé professionnel percutant qui met en avant vos principaux atouts et vos objectifs de carrière...'/>
            </span>
            <p className='text-sm'>
              Conseil : Indiquez le nom de l'entreprise, votre poste, les dates de début et de fin, ainsi qu'une brève description de vos responsabilités et réalisations.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
