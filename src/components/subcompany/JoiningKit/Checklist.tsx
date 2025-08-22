// import { logo, logo_pic } from "@/src/assets/admin/adminicon";
// import React from "react";

// export default function Checklist() {
//   const documents = [
//     "UFS 360 Form",
//     "Joining Form",
//     "Employee Information Form",
//     "Terms & Condition Annexure-1",
//     "Employee Documents (Adhaar Card, Pan Card, Voter ID, Passport Size Photo, Bank Details, Education Certificate, Medical Fitness Certificate, Character Certificate)",
//     "Appointment Letter Acceptance Copy",
//     "Induction for Registration fee structure",
//     "Salary breakup",
//     "Annexure details",
//     "Leave criteria",
//   ];

//   return (
    
//     <div className="a4-size bg-white p-8 mx-auto border shadow-lg my-10">
//       <div className="items-center justify-center flex w-20 h-20">
//         <img src={logo.src} alt="" />
//       </div>
//       <p>Plot No-HIG-42,Gangadhar MeherMarg,Jayadev Vihar,Bhubaneswar 751013,Odisha</p>
//       <div>
//            <label className="block mb-1">Name:-</label>
//            <input type="text" className="w-full p-2 border rounded" />
//        </div>
//        <div>
//            <label className="block mb-1">Site:-</label>
//            <input type="text" className="w-full p-2 border rounded" />
//        </div>
//       <h2 className="text-2xl font-bold mb-6 text-center">New Joinee Checklist by HR</h2>
//       <table className="w-full border-collapse border border-gray-300 text-sm">
//         <thead>
//           <tr className="bg-gray-100">
//             <th className="border p-2 w-10">SL NO</th>
//             <th className="border p-2">Documents</th>
//             <th className="border p-2 w-20">Status</th>
//             <th className="border p-2 w-40">Remarks if any</th>
//           </tr>
//         </thead>
//         <tbody>
//           {documents.map((doc, index) => (
//             <tr key={index}>
//               <td className="border p-2 text-center">{index + 1}</td>
//               <td className="border p-2">{doc}</td>
//               <td className="border m-2 p-1">
//                 <select className="w-full p-3 border text-center">
//                   <option>Yes</option>
//                   <option>No</option>
//                 </select>
//               </td>
//               <td className="border p-2">
//                 <input type="text" className="w-full p-1 border rounded text-center" />
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//       <div className="mt-12 text-right">
//         <p className="font-medium">for Utkal Facility Service Pvt Ltd.</p>
//         <p className="mt-8 font-medium">Authorised Signatory</p>
//       </div>

//       {/* Inline Styles for Print Optimization */}
//       <style jsx>{`
//         @media print {
//           .a4-size {
//             margin: 10mm auto; /* Adds print margin */
//             width: 210mm;
//             height: 297mm;
//             padding: 20mm;
//             box-sizing: border-box;
//             page-break-inside: avoid;
//           }
//           table {
//             font-size: 12px;
//           }
//           tr {
//             page-break-inside: avoid;
//           }
//           h2 {
//             page-break-before: always;
//           }
//         }
//         .a4-size {
//           max-width: 210mm;
//         }
//       `}</style>
//     </div>
//   );
// }

import React from "react";
import { logo } from "@/src/assets/admin/adminicon";

export default function Checklist({ employeeData }: { employeeData: any }) {
  const documents = [
    "UFS 360 Form",
    "Joining Form",
    "Employee Information Form",
    "Terms & Condition Annexure-1",
    "Employee Documents (Adhaar Card, Pan Card, Voter ID, Passport Size Photo, Bank Details, Education Certificate, Medical Fitness Certificate, Character Certificate)",
    "Appointment Letter Acceptance Copy",
    "Induction for Registration fee structure",
    "Salary breakup",
    "Annexure details",
    "Leave criteria",
  ];

  return (
    <div className="a4-size bg-white p-8 mx-auto border shadow-lg my-10">
      {/* Logo and Address */}
      <div className="flex flex-col items-center mb-6">
        <div className="flex items-center justify-center w-20 h-20 mb-2">
          <img src={logo.src || "/placeholder.svg"} alt="Company Logo" />
        </div>
        <p className="text-center">
          Plot No-HIG-42, Gangadhar Meher Marg, Jayadev Vihar, Bhubaneswar
          751013, Odisha
        </p>
      </div>

      {/* Employee Details */}
      <div>
        <label className="block mb-1">Name:<strong>{employeeData.fullName}</strong></label>
      </div>
      <div>
        <label className="block mb-1">Site: <strong>{employeeData.companyName}</strong></label>
      </div>

      {/* Checklist Title */}
      <h2 className="text-2xl font-bold my-6 text-center">
        New Joinee Checklist by HR
      </h2>

      {/* Checklist Table */}
      <table className="w-full border-collapse border border-gray-300 text-sm">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2 w-10">SL NO</th>
            <th className="border p-2">Documents</th>
            <th className="border p-2 w-40">Status</th>
            <th className="border p-2 w-40">Remarks if any</th>
          </tr>
        </thead>
        <tbody>
          {documents.map((doc, index) => (
            <tr key={index}>
              <td className="border p-2 text-center">{index + 1}</td>
              <td className="border p-2">{doc}</td>
              <td className="border p-2 text-center">
                <div className="flex items-center justify-center space-x-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="form-checkbox h-4 w-4"
                      value="Yes"
                    />
                    <span className="ml-1 text-sm">Yes</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="form-checkbox h-4 w-4"
                      value="No"
                    />
                    <span className="ml-1 text-sm">No</span>
                  </label>
                </div>
              </td>
              <td className="border p-2">
                <input
                  type="text"
                  className="w-full p-1 border rounded text-center"
                  placeholder="Enter remarks"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Footer */}
      <div className="mt-12 text-right">
        <p className="font-medium">for Utkal Facility Service Pvt Ltd.</p>
        <p className="mt-8 font-medium">Authorised Signatory</p>
      </div>

      {/* Print and Styles */}
      <style jsx>{`
        @media print {
          .a4-size {
            margin: 10mm auto;
            width: 210mm;
            height: 297mm;
            padding: 20mm;
            box-sizing: border-box;
            page-break-inside: avoid;
          }
          table {
            font-size: 12px;
          }
          tr {
            page-break-inside: avoid;
          }
          h2 {
            page-break-before: always;
          }
        }
        .a4-size {
          max-width: 210mm;
        }
      `}</style>
    </div>
  );
}
