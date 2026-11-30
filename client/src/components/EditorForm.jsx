import React from 'react';
import SummaryForm from './SummaryForm';
import ProfilForm from './ProfilForm';
import EducationForm from './EducationForm';
import ExperienceForm from './ExperienceForm';
import ProjectsForm from './ProjectsForm';
import SkillsForm from './SkillsForm';

export default function EditorForm({ cvData, setCvData }) {
  // const handlePersonalChange = (e) => {
  //   const { name, value } = e.target;
  //   setCvData({
  //     ...cvData,
  //     personalInfo: { ...cvData.personalInfo, [name]: value }
  //   });
  // };

  // const addExperience = () => {
  //   setCvData({
  //     ...cvData,
  //     experience: [...cvData.experience, { company: '', position: '', startDate: '', endDate: '', description: '' }]
  //   });
  // };

  return (
    <div className="space-y-6 rounded-xl">
      <div className=''>
        <ProfilForm cvData={cvData} setCvData={setCvData}/>
        <SummaryForm cvData={cvData} setCvData={setCvData}/>
        <ExperienceForm cvData={cvData} setCvData={setCvData}/>
        <EducationForm cvData={cvData} setCvData={setCvData}/>
        <ProjectsForm cvData={cvData} setCvData={setCvData}/>
        <SkillsForm cvData={cvData} setCvData={setCvData}/>
      </div>
    </div>
  );
}
