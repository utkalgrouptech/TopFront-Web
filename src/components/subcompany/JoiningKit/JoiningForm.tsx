// export default function JoiningForm() {
//   return (
//       <div className="a4-size p-8">
//           <h2 className="text-2xl font-bold mb-4">JOINING FORM</h2>
//           <h3 className="text-xl font-semibold mb-2">PERSONAL DETAILS</h3>
//           <form className="space-y-4">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div>
//                       <label className="block mb-1">Name</label>
//                       <input type="text" className="w-full p-2 border rounded" />
//                   </div>
//                   <div>
//                       <label className="block mb-1">Present Address</label>
//                       <textarea className="w-full p-2 border rounded" rows={3}></textarea>
//                   </div>
//                   <div>
//                       <label className="block mb-1">Father's / Spouse Name</label>
//                       <input type="text" className="w-full p-2 border rounded" />
//                   </div>
//                   <div>
//                       <label className="block mb-1">Mother's Name</label>
//                       <input type="text" className="w-full p-2 border rounded" />
//                   </div>
//                   <div>
//                       <label className="block mb-1">Marital Status</label>
//                       <select className="w-full p-2 border rounded">
//                           <option>Single</option>
//                           <option>Married</option>
//                           <option>Other</option>
//                       </select>
//                   </div>
//                   <div>
//                       <label className="block mb-1">Gender</label>
//                       <select className="w-full p-2 border rounded">
//                           <option>Male</option>
//                           <option>Female</option>
//                           <option>Other</option>
//                       </select>
//                   </div>
//                   <div>
//                       <label className="block mb-1">Blood Group</label>
//                       <input type="text" className="w-full p-2 border rounded" />
//                   </div>
//                   <div>
//                       <label className="block mb-1">Mobile No</label>
//                       <input type="tel" className="w-full p-2 border rounded" />
//                   </div>
//                   <div>
//                       <label className="block mb-1">Alt. Mobile No</label>
//                       <input type="tel" className="w-full p-2 border rounded" />
//                   </div>
//                   <div>
//                       <label className="block mb-1">Aadhar Card No</label>
//                       <input type="text" className="w-full p-2 border rounded" />
//                   </div>
//                   <div>
//                       <label className="block mb-1">Edu Qualification</label>
//                       <input type="text" className="w-full p-2 border rounded" />
//                   </div>
//                   <div>
//                       <label className="block mb-1">EPF No</label>
//                       <input type="text" className="w-full p-2 border rounded" />
//                   </div>
//                   <div>
//                       <label className="block mb-1">ESI No</label>
//                       <input type="text" className="w-full p-2 border rounded" />
//                   </div>
//               </div>

//               <h3 className="text-lg font-semibold mt-6 mb-2">Document Details</h3>
//               <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//                   {[
//                       "Passport Size Photo- 4",
//                       "Bank statement",
//                       "Aadhar Card",
//                       "Educational Certificate",
//                       "Voter Card",
//                       "Police Verification",
//                       "Pan Card"
//                   ].map((doc, index) => (
//                       <div key={index} className="flex items-center">
//                           <input type="checkbox" id={`doc-${index}`} className="mr-2" />
//                           <label htmlFor={`doc-${index}`}>{doc}</label>
//                       </div>
//                   ))}
//               </div>

//               <h3 className="text-lg font-semibold mt-6 mb-2">Joining Details</h3>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div>
//                       <label className="block mb-1">Date of Joining</label>
//                       <input type="date" className="w-full p-2 border rounded" />
//                   </div>
//                   <div>
//                       <label className="block mb-1">Designation</label>
//                       <input type="text" className="w-full p-2 border rounded" />
//                   </div>
//                   <div>
//                       <label className="block mb-1">Salary per month</label>
//                       <input type="number" className="w-full p-2 border rounded" />
//                   </div>
//                   <div>
//                       <label className="block mb-1">Registration Fees</label>
//                       <input type="number" className="w-full p-2 border rounded" />
//                   </div>
//                   <div>
//                       <label className="block mb-1">Site Name</label>
//                       <input type="text" className="w-full p-2 border rounded" />
//                   </div>
//                   <div>
//                       <label className="block mb-1">Pending fees</label>
//                       <input type="number" className="w-full p-2 border rounded" />
//                   </div>
//               </div>

//               <div className="mt-6">
//                   <p className="mb-4">I do hereby declare that all the information given above is true to the best of my knowledge and belief.</p>
//                   <div className="flex justify-between items-center">
//                       <div>
//                           <label className="block mb-1">Date</label>
//                           <input type="date" className="p-2 border rounded" />
//                       </div>
//                       <div>
//                           <label className="block mb-1">Employee Signature</label>
//                           <input type="text" className="p-2 border rounded" placeholder="Type full name" />
//                       </div>
//                   </div>
//               </div>
//           </form>
//       </div>
//   )
// }

import React from "react";

export default function JoiningForm({
  employeeData,
  logo,
}: {
  employeeData: any;
  logo: { src: string };
}) {
  return (
    <div className="a4-size p-8 border-2 border-gray-300 mx-auto max-w-[210mm] bg-white">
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

      {/* Heading */}
      <h2 className="text-2xl font-bold text-center mb-4">JOINING FORM</h2>

      {/* Personal Details */}
      <h3 className="text-lg font-semibold mb-2">PERSONAL DETAILS</h3>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <p>
          <strong>Name:</strong> {employeeData.fullName}
        </p>
        <p>
          <strong>Present Address:</strong> {employeeData.address}
        </p>
        <p>
          <strong>Fathers / Spouse Name:</strong> {employeeData.relativeName}
        </p>
        <p>
          <strong>Mothers Name:</strong> {employeeData.mother_name}
        </p>
        <p>
          <strong>Marital Status:</strong> {employeeData.marital_status}
        </p>
        <p>
          <strong>Gender:</strong> {employeeData.gender}
        </p>
        <p>
          <strong>Blood Group:</strong> {employeeData.blood_group}
        </p>
        <p>
          <strong>Mobile No:</strong> {employeeData.phone_number}
        </p>
        <p>
          <strong>Alt. Mobile No:</strong>{" "}
          {employeeData.alternative_phone_number}
        </p>
        <p>
          <strong>Aadhar Card No:</strong> {employeeData.aadhaarNumber}
        </p>
        <p>
          <strong>Edu Qualification:</strong> {employeeData.degree}
        </p>
        <p>
          <strong>EPF No:</strong> {employeeData.epf_no}
        </p>
        <p>
          <strong>ESI No:</strong> {employeeData.esicNumber}
        </p>
      </div>

      {/* Document Details */}
      <h3 className="text-lg font-semibold mb-2">Document Details</h3>
      <div className="grid grid-cols-2 gap-4 mb-6">
        {[
          "Passport Size Photo- 4",
          "Bank statement",
          "Aadhar Card",
          "Educational Certificate",
          "Voter Card",
          "Police Verification",
          "Pan Card",
        ].map((doc, index) => (
          <p key={index}>{doc}</p>
        ))}
      </div>

      {/* Joining Details */}
      <h3 className="text-lg font-semibold mb-2">JOINING DETAILS</h3>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <p>
          <strong>Date of Joining:</strong> {employeeData.dateOfHire}
        </p>
        <p>
          <strong>Designation:</strong> {employeeData.designation}
        </p>
        <p>
          <strong>Salary per month:</strong> {employeeData.salary_monthly}
        </p>
        <p>
          <strong>Registration Fees:</strong> {employeeData.registrationFee}
        </p>
        <p>
          <strong>Site Name:</strong> {employeeData.companyName}
        </p>
        <p>
          <strong>Pending fees:</strong> {employeeData.balanceRegistrationFee}
        </p>
      </div>

      {/* Declaration */}
      <div className="mt-6">
        <p className="mb-4">
          I do hereby declare that all the information given above is true to
          the best of my knowledge and belief.
        </p>
        <div className="grid grid-cols-2 gap-4">
          <p>
            <strong>Date:</strong> {new Date().toISOString().split("T")[0]}
          </p>
          <p>
            <strong>Employee Signature:</strong> ___________________________
          </p>
        </div>
      </div>
    </div>
  );
}
