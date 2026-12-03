import React, { useState } from 'react';
import template01 from "./assets/template-01.webp";
import template02 from "./assets/template-02.webp";
import template03 from "./assets/template-03.webp";

function Templates() {
    const templates = [
        {
            id: 1,
            title:"",
            image: template01
        },
        {
            id: 2,
            title:"Développeur",
            image: template02
        },
        {
            id: 3,
            title:"",
            image: template03
        },
    ]

    const templatesListing = templates.map((template,index)=>{
        return (
            <div key={index} className='border shadow-lg rounded-xl bg-white hover:shadow-xl transition'>
                <img src={template.image} alt={template.title} width={""} style={{objectFit:"cover",objectPosition:"center"}} className=''/>
                <div className="py-2 flex gap-2 justify-center">
                    <a href={`/builder?template=${template.id}`} className="px-6 py-3 btn fmld-round fmld-pdg-8 hover:bg-blue-700 transition">Utiliser ce modele</a>
                </div>
            </div>
        )
    })

    return (
        <section className="py-20 flex flex-col justify-center items-center px-6">
            <div className="max-w-5 gri justify-center- items-center- mt-6 ">
                <h2 className="text-5xl text-slate-700 font-bold leading-tight">
                Plusieurs modéles de CV disponibles
                </h2>

                <div className='flex justify-between items-center'>
                    <p className="max-w-3xl mt-6 mb-4 text-lg text-gray-300- text-center ">
                    Choisis parmis nos différents modèles personnalisables, conçus avec soin et optimisés ATS et crées ton CV sans attendre!
                    </p>
                    <div className=''>
                        <label className="block text-xs font-medium text-gray-500 uppercase">Rechercher un modele</label>
                        <input type="search" name="email"className="mt-1 w-full border rounded p-4 text-sm focus:ring-2 focus:ring-blue-500" />
                    </div>
                </div>
                
                <div className="mt-6 grid-repeat gap-1">
                    {templatesListing}
                </div>
            </div>
        </section>
    )
}

export default Templates;
