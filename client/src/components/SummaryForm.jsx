import React from 'react';

export default function SummaryForm({ cvData, setCvData }) {
  const handleSummaryChange = (e) => {
    const { name, value } = e.target;
    setCvData({
      ...cvData,
      personalInfo: { ...cvData.personalInfo, [name]: value }
    });
  };

  return (
    <div className="space-y-6 rounded-xl mb-2 mt-4   tab">
      <div className="flex justify-between items-center mb-2 mt-4">
        <h3 className='text-lg font-semibold mb-4 text-gray-700'>Résumé professionnel</h3>
        <button type="button" onClick={SummaryForm} className="text-xs bg-gray-100 text-purple-700 px-3 py-1 rounded border border-blue-200 hover:bg-blue-50">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="" aria-hidden="true"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"></path><path d="M20 2v4"></path><path d="M22 4h-4"></path><circle cx="4" cy="20" r="2"></circle></svg>Améliorer avec l'IA
        </button>
      </div>
      
      <p className='text-sm'>Ajoutez ici un résumé pour votre CV.</p>
      <div className="grid grid-cols-1 gap-4 mt-6">
        <div>
          <label htmlFor='summary' className="block text-xs font-medium text-gray-700 uppercase">Résumé</label>
          <textarea id='summary' name="summary" onChange={handleSummaryChange} className="mt-1 w-full border rounded px-4 py-4 text-sm focus:ring-2 focus:ring-blue-500" placeholder='Rédigez un résumé professionnel percutant qui met en avant vos principaux atouts et vos objectifs de carrière...'/>
          <p className='text-sm bg-blue-50 text-blue-600 px-4 py-2 rounded'>
          Conseil : soyez concis (3 à 4 phrases) et mettez l’accent sur vos réalisations et compétences les plus pertinentes.
          </p>
        </div>
      </div>
    </div>
  );
}
