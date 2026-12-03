import React from 'react';

export default function ExperienceForm({ cvData, setCvData }) {

  const addExperience = () => {
    setCvData({
      ...cvData,
      experience: [...cvData.experience, { company: '', position: '', startDate: '', endDate: '', description: '' }]
    });
  };

  return (
    <div className="space-y-6 rounded-xl  tab">
      {/* Dynamic List Block Controls */}
      <div>
        <div className="flex justify-between items-center mb-2 mt-4">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Parcours professionnel</h3>
          {/* <p className='text-sm'>Ajoutez votre expérience professionnelle.</p> */}

          <button type="button" onClick={addExperience} className="text-xs bg-gray-100 text-blue-600 px-3 py-1 rounded border border-blue-200 hover:bg-blue-50">
            + Ajouter experience
          </button>
        </div>
        {cvData.experience.length === 0 && (
          <div className='text-gray-500 text-sm text-center mb-4 mt-4 p-6'>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase w-12 h-12 mx-auto mb-3 text-gray-300" aria-hidden="true"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path><rect width="20" height="14" x="2" y="6" rx="2"></rect></svg>
            <p className=''>
              Aucune expérience professionnelle n’a été ajoutée.
            </p>
            <p className=''>
            Cliquez sur « Ajouter une expérience » pour en ajouter.
            </p>
          </div>  
        )}
        {cvData.experience.map((exp, index) => (
          <div key={index} className="p-3 bg-gray-50 border rounded mt-2 mb-2 space-y-2">
            <span className="flex justify-between items-center gap-1 mb-2 mt-2">
              <strong className='text-xs font-medium text-gray-700 uppercase'>Experience {index + 1}</strong>
              <button type="button" onClick={() => {
                const updated = [...cvData.experience];
                updated.splice(index, 1);
                setCvData({ ...cvData, experience: updated });
              }} className="text-xs bg-gray-100- text-red px-2 py-2 rounded border border-red-200 hover:bg-red-50">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trash2 lucide-trash-2 size-4" aria-hidden="true"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              </button>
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
          </div>
        ))}
      </div>
    </div>
  );
}
