import React from 'react';

export default function ProjectsForm({ cvData, setCvData }) {

  const addProject = () => {
    setCvData({
      ...cvData,
      projects: [...cvData.projects, { name: '', type: '', description: '' }]
    });
  };

  return (
    <div className="space-y-6 rounded-xl   tab">
      {/* Dynamic List Block Controls */}
      <div>
        <div className="flex justify-between items-center mb-2 mt-4">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Projets</h3>
          <button type="button" onClick={addProject} className="text-xs bg-gray-100 text-blue-600 px-3 py-1 rounded border border-blue-200 hover:bg-blue-50">
            + Ajouter un projet
          </button>
        </div>
        {cvData.projects.map((project, index) => (
          <div key={index} className="p-3 bg-gray-50 border rounded mt-2 mb-2 space-y-2">
            <span className="flex justify-between items-center gap-1 mb-2 mt-2">
              <strong className='text-xs font-medium text-gray-700 uppercase'>Projet {index + 1}</strong>
              <button type="button" onClick={() => {
                const updated = [...cvData.projects];
                updated.splice(index, 1);
                setCvData({ ...cvData, projects: updated });
              }} className="text-xs bg-gray-100- text-red px-2 py-2 rounded border border-red-200 hover:bg-red-50">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trash2 lucide-trash-2 size-4" aria-hidden="true"><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              </button>
            </span>
            <span className='flex justify-between items-center gap-1 mb-2 mt-2'>
              <input type="text" name='title' placeholder="Nom du projet" 
              onChange={(e) => {
                const updated = [...cvData.projects];
                updated[index].title = e.target.value;
                setCvData({ ...cvData, projects: updated });
              }}
              className="w-full border rounded px-4 py-2 text-xs" 
              />
              <input type="text" name='type' placeholder="Type de projet" 
                onChange={(e) => {
                  const updated = [...cvData.projects];
                  updated[index].type = e.target.value;
                  setCvData({ ...cvData, projects: updated });
                }}
                className="w-full border rounded px-4 py-2 text-xs" 
              />
            </span>
            
            <span className='mb-2 mt-2'>
              <label htmlFor='project-desc' className="block text-xs font-medium text-gray-700 uppercase">Description du projet</label>
              <textarea id='experience-desc' name="project-desc" onChange={(e) => {
                    const updated = [...cvData.projects];
                    updated[index].description = e.target.value;
                    setCvData({ ...cvData, projects: updated });
                  }} className="mt-1 w-full border rounded px-4 py-4 text-sm focus:ring-2 focus:ring-blue-500" placeholder='Description du projet'/>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
