import React from 'react';
import { logo } from "@/src/assets/admin/adminicon";

export default function RegistrationFeePage2({ employeeData }: { employeeData: any }) {
  return (
    <div
      style={{
        width: '210mm',
        height: '297mm',
        padding: '15mm',
        border: '1px solid #ddd',
        backgroundColor: 'white',
        boxSizing: 'border-box',
        fontSize: '9pt',
        lineHeight: '1.3',
      }}
      className="mx-auto shadow-lg"
    >
      <div className="flex flex-col items-center mb-4">
        <div className="flex items-center justify-center w-16 h-16 mb-1">
          <img src={logo.src || "/placeholder.svg"} alt="Company Logo" className="w-full h-full object-contain" />
        </div>
        <p className="text-center text-xs">
          Plot No-HIG-42, Gangadhar Meher Marg, Jayadev Vihar, Bhubaneswar
          751013, Odisha
        </p>
      </div>

      <h3 className="text-sm font-semibold mb-2">Penalty Policy for Specified Offences:</h3>

      <table className="w-full border-collapse border border-gray-300 mb-3 text-xs">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-1">Offences</th>
            <th className="border p-1">Penalties & Punishment</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border p-1">Not found displaying photo ID & not in proper Uniform</td>
            <td className="border p-1">Warning 1st and 2nd Rs 200/- per instance thereafter.</td>
          </tr>
          <tr>
            <td className="border p-1">Under the influence of alcohol/tobacco/sleeping or any other misconduct during duty hours.</td>
            <td className="border p-1">Rs 1000/- with removal of the offender and termination of employment.</td>
          </tr>
          <tr>
            <td className="border p-1">Unsatisfactory performance</td>
            <td className="border p-1">Individual Complaint: Warning 1st & 2nd 200/- per instance thereafter and termination</td>
          </tr>
          <tr>
            <td className="border p-1">Absenteeism</td>
            <td className="border p-1">Rs 100/- per instance</td>
          </tr>
          <tr>
            <td className="border p-1">Wrong/Improper work Complaints are not registered or not addressed.</td>
            <td className="border p-1">Rs 200/- per instance</td>
          </tr>
          <tr>
            <td className="border p-1">For any other breach, violation or contravention of any terms and conditions.</td>
            <td className="border p-1">Rs 500/- will be imposed per day</td>
          </tr>
          <tr>
            <td className="border p-1">Absence of personal protective gears</td>
            <td className="border p-1">Rs 200/- per instance</td>
          </tr>
          <tr>
            <td className="border p-1">Misbehaviour/Theft/Sexual harassment etc.</td>
            <td className="border p-1">Rs 1000/- with removal of the offender and termination of employment.</td>
          </tr>
          <tr>
            <td className="border p-1">Min.24 attendance required each month. If leave application not submitted through proper channel.</td>
            <td className="border p-1">Count as absenteeism and impose penalty accordingly.</td>
          </tr>
          <tr>
            <td className="border p-1">Employment less than 15 days</td>
            <td className="border p-1">Payment will not be paid</td>
          </tr>
        </tbody>
      </table>

      <p className="text-xs mb-3">
        The Company reserves the right to terminate his/her employment without any notice. If an employee commits any
        breach of the Code of Conduct and Disciplinary Procedures or his conduct is detrimental to the interests of the
        Company, his/her services will be terminated without any notice or payment in lieu thereof.
      </p>

      <h3 className="text-sm font-semibold mb-2">Acceptance:</h3>
      <p className="text-xs mb-3">
        I, {employeeData.fullName}, S/O/D/O {employeeData.relativeName}, have carefully read and understood the
        terms and conditions stated in the appointment letter and hereby confirm my acceptance for the same as
        designation of {employeeData.designation}. I undertake to abide by the same.
      </p>

      <div className="mt-8 text-xs">
        <p className="font-semibold">Declaration:</p>
        <p>I hereby declare that I have read and understood all the terms and conditions mentioned in this document, including the penalty policy. I agree to comply with these terms and conditions during my employment with UTKAL FACILITY SERVICES PVT. LTD.</p>
      </div>
      <div className="mt-4 flex justify-between items-center text-xs">
      <div className="mt-4  text-xs">
        <div>
          <p className="font-semibold">Place: <strong>{employeeData.address}</strong></p>
          </div>
        <div>
          <p className="font-semibold">Date: <strong>{new Date().toISOString().split('T')[0]}</strong></p>
        </div>
      </div>

      <div className="mt-4 text-xs">
        <p className="font-semibold">Employee Name: {employeeData.fullName}</p>
        <p className="font-semibold mt-2">Employee ID: {employeeData.empid}</p>
        <p className="font-semibold mt-2">Date: {new Date().toISOString().split('T')[0]}</p>
      </div>
      </div>
      <div className="mt-8 flex justify-between text-xs">
        <div>
          <p className="font-semibold mb-4">Employee Signature</p>
          <p>{employeeData.fullName}</p>
        </div>
        <div>
          <p className="font-semibold mb-4">HR Representative</p>
          <p>{employeeData.hr_representative}</p>
        </div>
      </div>
    </div>
  );
}

