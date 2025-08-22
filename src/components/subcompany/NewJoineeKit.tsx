// 'use client'

// import { useState, useRef } from 'react'
// import Checklist from './JoiningKit/Checklist'
// import JoiningForm from './JoiningKit/JoiningForm'
// import RegistrationFee from './JoiningKit/RegistrationFee'
// import OfficeAssets from './JoiningKit/OfficeAssets'
// import AntiBribery from './JoiningKit/AntiBribary'
// import DownloadAndPrint from './JoiningKit/Download'

// const sections = [
//   { id: 'checklist', title: 'New Joinee Checklist', component: Checklist },
//   { id: 'joining-form', title: 'Joining Form', component: JoiningForm },
//   { id: 'registration-fee', title: 'Registration Fee Declaration', component: RegistrationFee },
//   { id: 'office-assets', title: 'Office Assets Declaration', component: OfficeAssets },
//   { id: 'anti-bribery', title: 'Anti-Bribery Declaration', component: AntiBribery },
// ]




// export default function NewJoineeKit() {
//   // Create refs for each section, capturing the full content
//   const sectionRefs = useRef(sections.map(() => useRef<HTMLDivElement | null>(null)))

//   return (
//     <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
//       <nav className="bg-gray-800 p-4">
//         <ul className="flex space-x-4">
//           {sections.map((section) => (
//             <li key={section.id}>
//               <button
//                 className={`text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-700`}
//               >
//                 {section.title}
//               </button>
//             </li>
//           ))}
//         </ul>
//       </nav>
//       <div className="p-6">
//         {/* Render all sections, and assign refs for PDF generation */}
//         {sections.map((section, index) => (
//           <div key={section.id} ref={sectionRefs.current[index]}>
//             <section.component />
//           </div>
//         ))}
//       </div>

//       {/* Download and Print Button */}
//       <DownloadAndPrint componentRefs={sectionRefs.current} />
//     </div>
//   )
// }


'use client'

import React, { useState, useEffect } from 'react';
import { apiClient } from "@/config/route.config";
import Swal from 'sweetalert2';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import Checklist from './JoiningKit/Checklist';
import JoiningForm from './JoiningKit/JoiningForm';
import RegistrationFeePage1 from './JoiningKit/RegistrationFee';
import OfficeAssets from './JoiningKit/OfficeAssets';
import AntiBribery from './JoiningKit/AntiBribary';
import { logo } from "@/src/assets/admin/adminicon";
import RegistrationFeePage2 from './JoiningKit/RegistrationFeePage2';

export default function NewJoineeKit({ empid }: { empid: string }) {
  const [employeeData, setEmployeeData] = useState<any>(null);

  useEffect(() => {
    const fetchEmployeeData = async () => {
      if (empid) {
        try {
          const token = localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken');
  
          const response = await apiClient.get(`/employee/get/${empid}`, {
            headers: {
              'Authorization': `Bearer ${token}`,
            },
            withCredentials: true,
          });
  
          setEmployeeData(response.data);
        } catch (error) {
          console.error('Error fetching employee data:', error);
          Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Failed to fetch employee data',
          });
        }
      }
    };
    fetchEmployeeData();
  }, [empid]);

  const handleDownload = async () => {
    const element = document.getElementById('newJoineeKit');
    if (!element) return;

    const pdf = new jsPDF();
    const children = Array.from(element.children);

    for (let i = 0; i < children.length; i++) {
      const child = children[i] as HTMLElement;
      const canvas = await html2canvas(child);
      const imgData = canvas.toDataURL('image/png');

      if (i > 0) {
        pdf.addPage();
      }

      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    }

    pdf.save('new_joinee_kit.pdf');
  };

  if (!employeeData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">New Joinee Kit</h1>
      <button 
        onClick={handleDownload}
        className="mb-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Download PDF
      </button>
      <div id="newJoineeKit">
        <Checklist employeeData={employeeData} />
        <JoiningForm employeeData={employeeData} logo={{ src: logo.src }} />
        <RegistrationFeePage1 employeeData={employeeData} />
        <RegistrationFeePage2 employeeData={employeeData} />
        <OfficeAssets employeeData={employeeData} />
        <AntiBribery employeeData={employeeData} />
      </div>
    </div>
  );
}

