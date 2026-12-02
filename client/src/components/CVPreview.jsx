import React from 'react';

export default function CVPreview({ cvData }) {
  const { personalInfo, experience, education, skills, projects, themeColor } = cvData;

  return (
    <div className="font-sans text-gray-900">
      {/* Header Accent Bar driven by color picker element state */}
      <header className="border-b-4 pb-4" style={{ borderColor: themeColor }}>
        <h1 className="text-3xl font-extrabold tracking-tight">{personalInfo.fullname || 'John Doe'}</h1>
        <p className="text-sm text-gray-500 mt-1">{personalInfo.email || 'johndoe@example.com'} - {personalInfo.phone || '0123456789'} - {personalInfo.address || 'adresse'} - {personalInfo.website || 'adresse'}</p>
      </header>

      <section className="mt-6">
        <p className=''>
          {personalInfo.summary || 'Rédigez un résumé professionnel percutant qui met en avant vos principaux atouts et vos objectifs de carrière...'}
        </p>
      </section>

      <section className="mt-6">
        <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: themeColor }}>
          Experience Professionelle 
        </h2>
        {experience.map((exp, idx) => (
          <div key={idx} className="mb-4">
            <h3 className="font-semibold text-sm">{exp.position || 'Position Title'}</h3>
            <p className="text-xs text-gray-600 font-medium">{exp.company || 'Entreprise'}</p>
            <p className="text-xs text-gray-500 mt-1 whitespace-pre-line">{exp.start || 'Début'} - {exp.end || 'Fin'}</p>
            <p className="text-xs text-gray-500 mt-1 whitespace-pre-line">{exp.description || 'Résumé des taches'}</p>
          </div>
        ))}
      </section>

      <section className="mt-6">
        <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: themeColor }}>
          Formation
        </h2>
        {education.map((edu, idx) => (
          <div key={idx} className="mb-4">
            <h3 className="font-semibold text-sm">{edu.subject || 'Formation'}</h3>
            <p className="text-xs text-gray-600 font-medium">{edu.school || 'Etablissement'}</p>
            <p className="text-xs text-gray-500 mt-1 whitespace-pre-line">{edu.start || 'Début'} - {edu.end || 'Fin'}</p>
          </div>
        ))}
      </section>
      
      <section className="mt-6">
        <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: themeColor }}>
        Compétences
        </h2>
        <ul className=''>
          {skills.map((skill, idx) => (
          <li key={idx} className="mb-4">
            {skill || 'compétence'}
          </li>
          ))}
        </ul>
        
      </section>
      
      <section className="mt-6">
        <h2 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: themeColor }}>
        Projets
        </h2>
        {projects.map((project, idx) => (
          <div key={idx} className="mb-4">
            <h3 className="font-semibold text-sm">{project.position || 'Position Title'}</h3>
            <p className="text-xs text-gray-600 font-medium">{project.company || 'Company Location'}</p>
            <p className="text-xs text-gray-500 mt-1 whitespace-pre-line">{project.description || 'Job tasks summary text...'}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
