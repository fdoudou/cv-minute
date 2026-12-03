import React from 'react';

export default function EducationForm({ cvData, setCvData }) {

  const addEducation = () => {
    setCvData({
      ...cvData,
      education: [...cvData.education, { company: '', position: '', startDate: '', endDate: '', description: '' }]
    });
  };

  return (
    <div className="space-y-6 rounded-xl tab">
      {/* Dynamic List Block Controls */}
      <div>
        <div className="flex justify-between items-center mb-2 mt-4">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Parcours Educatif</h3>
          {/* <p className='text-sm'>Ajoutez vos informations sur votre formation.</p> */}
          <button type="button" onClick={addEducation} className="text-xs bg-gray-100 text-blue-600 px-3 py-1 rounded border border-blue-200 hover:bg-blue-50">
            + Ajouter une formation
          </button>
        </div>
        
        {cvData.education.length === 0 && (
          <div className='text-gray-500 text-sm text-center mb-4 mt-4 p-6'>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap w-12 h-12 mx-auto mb-3 text-gray-300" aria-hidden="true"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"></path><path d="M22 10v6"></path><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"></path></svg>
            <p className=''>
            Aucune formation n’a encore été ajoutée.
            </p>
            <p className=''>
            Cliquez sur « Ajouter une formation » pour en ajouter.
            </p>
          </div>  
        )}
        {cvData.education.map((edu, index) => (
          <div key={index} className="p-3 bg-gray-50 border rounded mb-2 mt-2 space-y-2">
            <span className="flex justify-between items-center gap-1 mb-2 mt-2">
              <strong className='text-xs font-medium text-gray-700 uppercase'>Formation {index + 1}</strong>
              <button type="button" onClick={() => {
                const updated = [...cvData.education];
                updated.splice(index, 1);
                setCvData({ ...cvData, education: updated });
              }} className="text-xs bg-gray-100- text-red px-2 py-2 rounded border border-red-200 hover:bg-red-50">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trash2 lucide-trash-2 size-4" aria-hidden="true"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              </button>
            </span>

            <span className="flex justify-between items-center gap-1 mb-2 mt-2">
            <input type="text" name='school' placeholder="Nom de l'établissement" 
              onChange={(e) => {
                const updated = [...cvData.education];
                updated[index].school = e.target.value;
                setCvData({ ...cvData, education: updated });
              }}
              className="w-full border rounded px-4 py-2 text-xs" 
            />
            <input type="text" name='degree' placeholder="Diplôme obtenu" 
              onChange={(e) => {
                const updated = [...cvData.education];
                updated[index].degree = e.target.value;
                setCvData({ ...cvData, education: updated });
              }}
              className="w-full border rounded px-4 py-2 text-xs" 
            />
            </span>
            <span className="flex justify-between items-center gap-1 mb-2 mt-2">
            {/* <input type="text" name='subject' placeholder="Formation suivie" 
              onChange={(e) => {
                const updated = [...cvData.education];
                updated[index].subject = e.target.value;
                setCvData({ ...cvData, education: updated });
              }}
              className="w-full border rounded px-4 py-2 text-xs" 
            /> */}
            <input type="month" name='start-date' placeholder="Date de début" 
              onChange={(e) => {
                const updated = [...cvData.education];
                updated[index].start = e.target.value;
                setCvData({ ...cvData, education: updated });
              }}
              className="w-full border rounded px-4 py-2 text-xs" 
            />
            <input type="month" name='end-date' placeholder="Date de fin" 
              onChange={(e) => {
                const updated = [...cvData.education];
                updated[index].end = e.target.value;
                setCvData({ ...cvData, education: updated });
              }}
              className="w-full border rounded px-4 py-2 text-xs" 
            />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
