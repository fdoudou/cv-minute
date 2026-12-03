import React, { useState } from 'react';
import { Link } from "react-router-dom";
import EditorForm from './components/EditorForm';
import CVPreview from './components/CVPreview';

function Builder() {
  const [cvData, setCvData] = useState({
    personalInfo: { fullname: '', email: '', phone: '', address: '', website: '', linkedin: '', summary: '' },
    experience: [],
    education: [],
    skills: [],
    projects: [],
    themeColor: '#3b82f6'
  });

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col p-4">
      <section className="bg-white- shadow-sm p-4 mt-8 py-4 px-6 border-top-gray">
        <div className="mt-8 py-4- flex justify-between items-center">
          <Link to="/dashboard" className="flex items-center text-sm font-bold text-gray-800"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="" aria-hidden="true"><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></svg> Retour au dashboard</Link>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
            Export Document
          </button>
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-10 py-6 mx-auto w-full px-6">
        {/* Input Panel */}
        <div className="w-full md:w-1/2 bg-white rounded shadow- p-6 overflow-y-auto max-h-[85vh]">
          {/* <h2 className="text-lg font-semibold mb-4 text-gray-700">Resume Details</h2> */}
          <EditorForm cvData={cvData} setCvData={setCvData} />
        </div>

        {/* Live Presentation Rendering Canvas */}
        <div className="w-full md:w-1/2 bg-slate-200 rounded-lg p-4 overflow-y-auto max-h-[85vh] flex justify-center items-start">
          <div className="w-full max-w-[210mm] bg-white shadow-2xl p-8 min-h-[297mm] sticky top-0" id="cv-print-area">
            <CVPreview cvData={cvData} />
          </div>
        </div>
      </section>
    </div>
  );
}


export default Builder
