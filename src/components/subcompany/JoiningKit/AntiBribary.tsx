// 'use client'

// export default function AntiBribery() {
//   return (
//     <div className="max-w-[210mm] mx-auto">
//       <h2 className="text-2xl font-bold mb-4 text-center">DECLARATION</h2>
//       <form className="space-y-4">
//         <div>
//           <label className="block mb-1">NAME:</label>
//           <input type="text" className="w-full p-2 border rounded" />
//         </div>

//         <p className="mt-4">I, <input type="text" className="w-64 p-1 border rounded inline-block" /> Son/Daughter of Shri <input type="text" className="w-64 p-1 border rounded inline-block" /></p>
//         <p>age <input type="number" className="w-16 p-1 border rounded inline-block" /> years, resident of <input type="text" className="w-64 p-1 border rounded inline-block" /> in the</p>
//         <p>District of <input type="text" className="w-64 p-1 border rounded inline-block" />, <input type="text" className="w-64 p-1 border rounded inline-block" />, do hereby declare that I am not giving &</p>
//         <p>taking any kind of Bribe or any monetary transaction from any of UFS staffs.</p>

//         <p className="mt-4">If the information given by me is proved false / not true at any point of time, I will have to face punishment as per any provision of Law for the time being in force as well as the benefit availed of by me or the benefit accrued to me shall be summarily cancelled.</p>

//         <p className="font-semibold mt-4">The Punishments are:-</p>
//         <ul className="list-disc list-inside">
//           <li>Salary hold</li>
//           <li>Legal action</li>
//           <li>Penalty</li>
//         </ul>

//         <div className="mt-6 flex justify-between items-center">
//           <div>
//             <label className="block mb-1">Date:</label>
//             <input type="date" className="p-2 border rounded" />
//           </div>
//           <div>
//             <label className="block mb-1">Signature:</label>
//             <input type="text" className="p-2 border rounded" placeholder="Type full name" />
//           </div>
//         </div>
//       </form>
//     </div>
//   )
// }


import React from "react";

export default function AntiBribery({ employeeData }: { employeeData: any }) {
  return (
    <div className="max-w-[210mm] mx-auto p-8 border shadow bg-white">
      <h2 className="text-2xl font-bold mb-6 text-center">DECLARATION</h2>

      <div className="space-y-4 text-justify">
        <p>
          <strong>NAME:</strong> {employeeData.fullName}
        </p>

        <p>
          I, <span className="font-medium">{employeeData.fullName}</span>, Son/Daughter of Shri
          <span className="font-medium"> {employeeData.relativeName}</span>,
          age <span className="font-medium">{employeeData.age}</span> years, resident of
          <span className="font-medium"> {employeeData.address}</span> in the District of
          <span className="font-medium"> {employeeData.district}</span>,
          <span className="font-medium"> {employeeData.state}</span>, do hereby declare that I am
          not giving & taking any kind of Bribe or any monetary transaction from any of UFS staffs.
        </p>

        <p>
          If the information given by me is proved false / not true at any point of time, I will have
          to face punishment as per any provision of Law for the time being in force as well as the
          benefit availed of by me or the benefit accrued to me shall be summarily cancelled.
        </p>

        <p className="font-semibold">The Punishments are:</p>
        <ul className="list-disc list-inside pl-4">
          <li>Salary hold</li>
          <li>Legal action</li>
          <li>Penalty</li>
        </ul>

        <div className="mt-6 flex justify-between">
          <div>
            <p className="font-semibold">Date:</p>
            <p>{new Date().toLocaleDateString()}</p>
          </div>

          <div>
            <p className="font-semibold">Signature:</p>
            <p className="italic">________________________</p>
          </div>
        </div>
      </div>
    </div>
  );
}
