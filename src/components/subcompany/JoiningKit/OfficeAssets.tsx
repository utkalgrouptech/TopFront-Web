// 'use client'

// export default function OfficeAssets() {
//   return (
//     <div className="max-w-[210mm] mx-auto px-4 py-2">
//       <h2 className="text-2xl font-bold mb-4 text-center">Employee Declaration for return of office assets</h2>
//       <p className="mb-4">TO,</p>
//       <p className="mb-4">Human Resource Department</p>
//       <p className="mb-4">UTKAL GROUP OF ORGANIZATION</p>
//       <p className="mb-4">Plot No-HIG-42, Gangadhar Meher Marg,</p>
//       <p className="mb-4">Jayadev Vihar, Bhubaneswar</p>
//       <p className="mb-4">751013, Odisha</p>

//       <p className="font-semibold mt-6 mb-4">Subject: Employee Declaration for return of office assets issued to him/her for clearance purpose before leaving the job</p>

//       <p className="mb-4">Dear Madam/Sir,</p>

//       <form className="space-y-4">
//         <div>
//           <label className="block mb-1">I have joined at Utkal Facility Services Pvt. Ltd. on dated</label>
//           <input type="date" className="w-full p-2 border rounded" />
//         </div>
//         <div>
//           <label className="block mb-1">as the Designation</label>
//           <input type="text" className="w-full p-2 border rounded" />
//         </div>
//         <div>
//           <label className="block mb-1">I am posted at the client site</label>
//           <input type="text" className="w-full p-2 border rounded" />
//         </div>
//         <div>
//           <label className="block mb-1">Located at</label>
//           <input type="text" className="w-full p-2 border rounded" />
//         </div>

//         <p className="mt-4 mb-2">I have received the following office assets at joining time at Utkal Facility Services Pvt. Ltd. listed below:</p>

//         <table className="w-full border-collapse border border-gray-300 text-sm">
//           <thead>
//             <tr className="bg-gray-100">
//               <th className="border p-2">SL</th>
//               <th className="border p-2">Product</th>
//               <th className="border p-2">Size</th>
//               <th className="border p-2">Pair</th>
//               <th className="border p-2">Status</th>
//               <th className="border p-2">Confirmation</th>
//             </tr>
//           </thead>
//           <tbody>
//             {["ID Card", "Paint", "Shirt", "T Shirt", "Cap", "Belt", "Shoe", "Apron"].map((item, index) => (
//               <tr key={index}>
//                 <td className="border p-2">{index + 1}</td>
//                 <td className="border p-2">{item}</td>
//                 <td className="border p-2"><input type="text" className="w-full p-1" /></td>
//                 <td className="border p-2"><input type="text" className="w-full p-1" /></td>
//                 <td className="border p-2"><input type="text" className="w-full p-1" /></td>
//                 <td className="border p-2"><input type="checkbox" /></td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         <div>
//           <label className="block mb-1">I have received the material / assets from HR Department mentioned above on dated</label>
//           <input type="date" className="w-full p-2 border rounded" />
//         </div>

//         <p className="mt-4">I am giving the declaration that I will obey the Dress Code Policy, Attendance Policy, and Leave Policy as per the Principal Employer. I again declare that before leaving the job I will give writing to my reporting authority as well as serve the Notice period of 1 Month and return all the Office Assets issued to me in perfect condition for clearance purpose.</p>

//         <div className="mt-6 flex justify-between items-center">
//           <div>
//             <label className="block mb-1">Place:</label>
//             <input type="text" className="p-2 border rounded" />
//           </div>
//           <div>
//             <label className="block mb-1">Date:</label>
//             <input type="date" className="p-2 border rounded" />
//           </div>
//         </div>

//         <div className="mt-4">
//           <label className="block mb-1">Employee Name:</label>
//           <input type="text" className="w-full p-2 border rounded" />
//         </div>
//         <div className="mt-4">
//           <label className="block mb-1">Employee Code:</label>
//           <input type="text" className="w-full p-2 border rounded" />
//         </div>
//         <div className="mt-4">
//           <label className="block mb-1">Client Site:</label>
//           <input type="text" className="w-full p-2 border rounded" />
//         </div>
//         <div className="mt-4">
//           <label className="block mb-1">Permanent Address of Employee:</label>
//           <textarea className="w-full p-2 border rounded" rows={3}></textarea>
//         </div>
//       </form>
//     </div>
//   )
// }

import React from "react";
import { logo } from "@/src/assets/admin/adminicon";

export default function OfficeAssets({ employeeData }: { employeeData: any }) {
  return (
    <div
      className="border border-gray-300 mx-auto px-6 py-4 text-sm"
      style={{
        width: "210mm", // A4 width
        height: "297mm", // A4 height
        padding: "15mm", // Padding to fit content inside A4
        boxSizing: "border-box",
        backgroundColor: "#fff",
      }}
    >
      <div className="flex flex-col items-center mb-6">
        <div className="flex items-center justify-center w-20 h-20 mb-2">
          <img src={logo.src || "/placeholder.svg"} alt="Company Logo" />
        </div>
        <p className="text-center">
          Plot No-HIG-42, Gangadhar Meher Marg, Jayadev Vihar, Bhubaneswar
          751013, Odisha
        </p>
      </div>
      <h2 className="text-lg font-bold mb-2 text-center">Employee Declaration for Return of Office Assets</h2>
      <p className="mb-2">TO,</p>
      <p>Human Resource Department</p>
      <p>UTKAL GROUP OF ORGANIZATION</p>
      <p>Plot No-HIG-42, Gangadhar Meher Marg, Jayadev Vihar, Bhubaneswar</p>
      <p>751013, Odisha</p>

      <p className="font-semibold mt-4 mb-2">Subject: Employee Declaration for Clearance of Office Assets</p>
      <p className="mb-2">Dear Madam/Sir,</p>
      <p className="mb-2">
        I have joined Utkal Facility Services Pvt. Ltd. on <span className="font-medium">{employeeData.dateOfHire}</span> as the Designation <span className="font-medium">{employeeData.designation}</span>. I am posted at the client site <span className="font-medium">{employeeData.companyName}</span>, located at <span className="font-medium">{employeeData.address}</span>.
      </p>

      <p className="mb-2">
        I have received the following office assets at joining time at Utkal Facility Services Pvt. Ltd.:
      </p>

      <table className="w-full border-collapse border border-gray-300 text-xs mb-2">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-1">SL</th>
            <th className="border p-1">Product</th>
            <th className="border p-1">Size</th>
            <th className="border p-1">Pair</th>
            <th className="border p-1">Status</th>
          </tr>
        </thead>
        <tbody>
          {["ID Card", "Paint", "Shirt", "T-Shirt", "Cap", "Belt", "Shoe", "Apron"].map((item, index) => (
            <tr key={index}>
              <td className="border p-1 text-center">{index + 1}</td>
              <td className="border p-1">{item}</td>
              <td className="border p-1"></td>
              <td className="border p-1"></td>
              <td className="border p-1"></td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="mb-2">
        I received the above materials from the HR Department on <span className="font-medium">{employeeData.asset_receive_date}</span>.
      </p>

      <p className="mb-2">
        I declare that I will follow the Dress Code Policy, Attendance Policy, and Leave Policy as per the Principal Employer. Before leaving the job, I will notify my reporting authority, serve a one-month notice period, and return all office assets issued to me in perfect condition for clearance purposes.
      </p>

      <div className="grid grid-cols-2 gap-4 mb-2">
        <div>
          <p>Place: <span className="font-medium">{employeeData.address}</span></p>
        </div>
        <div>
          <p>Date: <span className="font-medium">{new Date().toLocaleDateString()}</span></p>
        </div>
      </div>

      <p className="mb-2">Employee Name: <span className="font-medium">{employeeData.fullName}</span></p>
      <p className="mb-2">Employee Code: <span className="font-medium">{employeeData.empid}</span></p>
      <p className="mb-2">Client Site: <span className="font-medium">{employeeData.companyName}</span></p>
      <p className="mb-2">
        Permanent Address: <span className="font-medium">{employeeData.permanent_address}</span>
      </p>
    </div>
  );
}
