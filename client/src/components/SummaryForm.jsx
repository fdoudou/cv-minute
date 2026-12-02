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
    <div className="space-y-6 rounded-xl mb-2 mt-4">
      <h3 className='text-lg font-semibold mb-4 text-gray-700'>Résumé professionnel</h3>
      
      <p className='text-sm'>Ajoutez ici un résumé pour votre CV.</p>
      <div className="grid grid-cols-1 gap-4 mt-4">
        <div>
          <label htmlFor='summary' className="block text-xs font-medium text-gray-700 uppercase">Résumé</label>
          <textarea id='summary' name="summary" onChange={handleSummaryChange} className="mt-1 w-full border rounded px-4 py-4 text-sm focus:ring-2 focus:ring-blue-500" placeholder='Rédigez un résumé professionnel percutant qui met en avant vos principaux atouts et vos objectifs de carrière...'/>
          <p className='text-sm'>
          Conseil : soyez concis (3 à 4 phrases) et mettez l’accent sur vos réalisations et compétences les plus pertinentes.
          </p>
        </div>
      </div>
    </div>
  );
}
