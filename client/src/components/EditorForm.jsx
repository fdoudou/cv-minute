import React, { useEffect } from 'react';
import SummaryForm from './SummaryForm';
import ProfilForm from './ProfilForm';
import EducationForm from './EducationForm';
import ExperienceForm from './ExperienceForm';
import ProjectsForm from './ProjectsForm';
import SkillsForm from './SkillsForm';

export default function EditorForm({ cvData, setCvData }) {
  let currentIndex= 0;
  const showTab = (n) => {
    let tab, next, prev, back;
    tab = document.getElementsByClassName("tab");
    next = document.getElementById("next-btn");
    prev = document.getElementById("prev-btn");
    tab[n].style.display = "block";
    if (n == 0) {
        // back.style.display = "block";
        // prev.classList.add("inactive");
        // next.style.display = "none";
    } else {
        // back.style.display = "none";
        // prev.classList.remove("inactive");
        // next.style.display = "block";
    }
  }

  function goTo(n) {
    let tab = document.getElementsByClassName("tab");
    tab[currentIndex].style.display = "none";
    currentIndex = currentIndex + n;
    showTab(currentIndex);
    if (currentIndex <= tab.length || currentIndex > 0) {
      return;
    }
  }
  
  useEffect(() => {showTab(currentIndex);}, [currentIndex]);
  return (
    <div className="space-y-6 rounded-xl">
      <div className="flex justify-between- items-center gap-1 mb-2 mt-4">
          <button type="button" onClick={()=>{goTo(-1)}}className="text-xs bg-gray-100 text-blue-600 px-2 py-1 rounded border border-blue-200 hover:bg-blue-50">
            Précédent<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left size-4" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>
          </button>
          <button type="button" onClick={()=>{goTo(1)}} className="text-xs bg-gray-100 text-blue-600 px-2 py-1 rounded border border-blue-200 hover:bg-blue-50">
              Suivant<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right size-4" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>
          </button>
      </div>
      <div className='border-top-light mt-4'>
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
