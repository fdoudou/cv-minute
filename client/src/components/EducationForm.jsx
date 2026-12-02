import React from 'react';

export default function EducationForm({ cvData, setCvData }) {

  const addEducation = () => {
    setCvData({
      ...cvData,
      education: [...cvData.education, { company: '', position: '', startDate: '', endDate: '', description: '' }]
    });
  };

  return (
    <div className="space-y-6 rounded-xl">
      {/* Dynamic List Block Controls */}
      <div>
        <div className="flex justify-between items-center mb-2 mt-4">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Parcours Educatif</h3>
          {/* <p className='text-sm'>Ajoutez vos informations sur votre formation.</p> */}
          <button type="button" onClick={addEducation} className="text-xs bg-gray-100 text-blue-600 px-2 py-1 rounded border border-blue-200 hover:bg-blue-50">
            + Ajouter une Formation
          </button>
        </div>
        {cvData.education.map((edu, index) => (
          <div key={index} className="p-3 bg-gray-50 border rounded mb-2 space-y-2">
            <span className="flex justify-between items-center gap-1 mb-2 mt-2">
              <strong className='text-xs font-medium text-gray-700 uppercase'>Formation {index + 1}</strong>
              <button type="button" onClick={() => {
                const updated = [...cvData.education];
                updated.splice(index, 1);
                setCvData({ ...cvData, education: updated });
              }} className="text-xs bg-gray-100 text-red-600 px-2 py-2 rounded border border-red-200 hover:bg-red-50">Supprimer</button>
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
