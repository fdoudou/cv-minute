import React from 'react';

export default function SkillsForm({ cvData, setCvData }) {
    const addSkill = (e) => {
        const { name, value } = e.target.previousSibling;
        setCvData({
          ...cvData,
          skills: [...cvData.skills, value]
        });
    };

  return (
    <div className="space-y-6 rounded-xl mt-4   tab">
      {/* Personal Identity Fields */}
      <h2 className='text-lg font-semibold mb-4 text-gray-800-'>Compétences</h2>
      {/* <p className='text-sm'>Ajoutez vos compétences techniques et vos soft skills.</p> */}
      <div className="grid grid-cols-1 gap-4 mt-4">
        <div>
          <label className="block text-xs font-medium text-gray-700 uppercase">Ajoutez vos compétences techniques et vos soft skills.</label>
          <div className="flex justify-between items-center mb-2 mt-2">
            <input type="text" name="skills" className="mt-1  border rounded px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500" placeholder='Saisissez une compétence (par ex. JavaScript, gestion de projet)'/>
            <button type="button" onClick={addSkill} className="text-xs bg-blue-500 text-white px-4 py-2 rounded border border-blue-200 hover:bg-blue-50">+ Ajouter</button>
          </div>
        </div>
        <ul className='flex justify-start items-center gap-1 mb-2 mt-2'>
          {cvData.skills.map((skill, index) => {
            return (
              <li key={index} className=' bg-blue-50 text-blue-500 rounded-full px-4 py-2-'>
                <span className='text-xs px-2'>{skill}</span> 
                <button type="button" onClick={() => {
                  const updated = [...cvData.skills];
                  updated.splice(index, 1);
                  setCvData({ ...cvData, skills: updated });
                }} className="text-sm text-red-600 px-2 rounded border border-red-200 hover:bg-red-50">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x w-3 h-3" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
                </button>
              </li>
            );
          })}
        </ul>
        
          <p className="text-sm bg-blue-50 text-blue-600 px-4 py-2 rounded">
          Conseil : Ajoutez 5 à 10 compétences pertinentes. Incluez aussi bien des compétences techniques (ex: langages de programmation, outils) que des compétences comportementales (ex: leadership, communication).
          </p>
      </div>
    </div>
  );
}
