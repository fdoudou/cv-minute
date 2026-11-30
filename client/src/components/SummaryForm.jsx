import React from 'react';

export default function SummaryForm({ cvData, setCvData }) {
  const handleSummaryChange = (e) => {
    const { name, value } = e.target;
    setCvData({
      ...cvData,
      summary: { ...cvData.summary, [name]: value }
    });
  };

  return (
    <div className="space-y-6 rounded-xl">
      {/* Personal Identity Fields */}
      <h2 className='text-lg font-semibold mb-4 text-gray-800-'>Résumé professionnel</h2>
      
      <p className='text-sm'>Ajoutez ici un résumé pour votre CV.</p>
      <div className="grid grid-cols-1 gap-4 mt-4">
        <div>
          <label className="block text-xs font-medium text-gray-700 uppercase">Résumé</label>
          <textarea name="summary" onChange={handleSummaryChange} className="mt-1 w-full border rounded px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500" />
        </div>
      </div>
    </div>
  );
}
