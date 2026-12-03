import React from 'react';

export default function SummaryForm({ cvData, setCvData }) {
  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setCvData({
      ...cvData,
      personalInfo: { ...cvData.personalInfo, [name]: value }
    });
  };

  return (
    <div className="space-y-6 rounded-xl  tab">
      {/* Personal Identity Fields */}
      <h2 className='text-lg font-semibold mb-4 text-gray-800-'>Informations personnelles</h2>
      <p className='text-sm'>Commencez par renseigner vos informations personnelles</p>
      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-xs font-medium text-gray-700 uppercase">Nom complet</label>
          <input type="text" name="fullname" onChange={handlePersonalChange} className="mt-1 w-full border rounded px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 uppercase">Adresse email</label>
          <input type="email" name="email" onChange={handlePersonalChange} className="mt-1 w-full border rounded px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 uppercase">Numéro téléphone</label>
          <input type="tel" name="phone" onChange={handlePersonalChange} className="mt-1 w-full border rounded px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 uppercase">Adresse</label>
          <input type="text" name="address" onChange={handlePersonalChange} className="mt-1 w-full border rounded px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 uppercase">Linkedin</label>
          <input type="text" name="linkedin" onChange={handlePersonalChange} className="mt-1 w-full border rounded px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 uppercase">Site internet/portfolio</label>
          <input type="url" name="website" onChange={handlePersonalChange} className="mt-1 w-full border rounded px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500" />
        </div>
      </div>
    </div>
  );
}
