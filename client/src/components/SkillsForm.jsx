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
    <div className="space-y-6 rounded-xl">
      {/* Personal Identity Fields */}
      <h2 className='text-lg font-semibold mb-4 text-gray-800-'>Compétences</h2>
      {/* <p className='text-sm'>Ajoutez vos compétences techniques et vos soft skills.</p> */}
      <div className="grid grid-cols-1 gap-4 mt-4">
        <div>
          <label className="block text-xs font-medium text-gray-700 uppercase">Ajoutez vos compétences techniques et vos soft skills.</label>
          <div className="flex justify-between items-center mb-2 mt-2">
            <input type="text" name="skills" className="mt-1 w-full border rounded px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500" />
            <button type="button" onClick={addSkill} className="text-xs bg-gray-100 text-blue-600 px-2 py-2 rounded border border-blue-200 hover:bg-blue-50">Ajouter</button>
          </div>
        </div>
        <ul className=''>
          {cvData.skills.map((skill, index) => {
            return (
              <li key={index} className='flex justify-between items-center gap-1 mb-2 mt-2'>
                <span className='w-full border rounded px-4 py-2 text-xs'>{skill}</span>
                <button type="button" onClick={() => {
                  const updated = [...cvData.skills];
                  updated.splice(index, 1);
                  setCvData({ ...cvData, skills: updated });
                }} className="text-xs bg-gray-100 text-red-600 px-2 py-2 rounded border border-red-200 hover:bg-red-50">Supprimer</button>
              </li>
            );
          })}
        </ul>
        
      </div>
    </div>
  );
}
