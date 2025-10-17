import React from 'react';
import { 
  Users,
  Scale,
  UserCheck,
  ClipboardList,
  Mail,
  Phone,
  Gavel,
  Bookmark,
  Award
} from 'lucide-react';
import { BackButton } from '../BackButton';

export default function EqualOpportunityCell() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 bg-white">
      <BackButton />
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="text-3xl font-bold text-teal-700 mb-3">Equal Opportunity Cell</h1>

        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Promoting equality and inclusive practices across the university community
        </p>
      </div>

      {/* Committee Members */}
      <section className="mb-16">
        <div className="flex items-center mb-8">
          <div className="bg-teal-700 p-3 rounded-full mr-4">
            <Users className="text-white" size={24} />
          </div>
          <h2 className="text-2xl font-bold text-teal-700">Committee Members</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-teal-700 text-white">
                <th className="p-3 text-left w-12">S.No</th>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Designation in SGRC</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-teal-100 hover:bg-teal-50">
                <td className="p-3">1</td>
                <td className="p-3 font-medium">Prof. D. Jyothirmai</td>
                <td className="p-3">Dept. of English, UCAC - Chairperson</td>
              </tr>
              <tr className="border-b border-teal-100 hover:bg-teal-50">
                <td className="p-3">2</td>
                <td className="p-3 font-medium">Prof. N. Udaya Bhaskar</td>
                <td className="p-3">Dept. of CMS, UCAC - Member</td>
              </tr>
              <tr className="border-b border-teal-100 hover:bg-teal-50">
                <td className="p-3">3</td>
                <td className="p-3 font-medium">Dr. K. Nooka Ratnam</td>
                <td className="p-3">Assoc. Prof., Dept. of Geosciences, UCST - Member & Liaison Officer</td>
              </tr>
              <tr className="border-b border-teal-100 hover:bg-teal-50">
                <td className="p-3">4</td>
                <td className="p-3 font-medium">Dr. P. Vijaya Nirmala</td>
                <td className="p-3">Assoc. Prof, Dept. of Zoology, UCST - Member & In-charge of Internal Complaints Committee</td>
              </tr>
              <tr className="border-b border-teal-100 hover:bg-teal-50">
                <td className="p-3">5</td>
                <td className="p-3 font-medium">Dr. V. Persis</td>
                <td className="p-3">Director, IQAC - Member</td>
              </tr>
              <tr className="border-b border-teal-100 hover:bg-teal-50">
                <td className="p-3">6</td>
                <td className="p-3 font-medium">Dr. D. Latha</td>
                <td className="p-3">Assoc. Prof. Dept. of CSE, UCOE - Member & Women Representative</td>
              </tr>
              <tr className="border-b border-teal-100 hover:bg-teal-50">
                <td className="p-3">7</td>
                <td className="p-3 font-medium">Ms. Kuppali Bhavana</td>
                <td className="p-3">I M.Sc. Zoology, UCST - Member & Student Representative</td>
              </tr>
              <tr className="border-b border-teal-100 hover:bg-teal-50">
                <td className="p-3">8</td>
                <td className="p-3 font-medium">Dr. G. Chandra Kala</td>
                <td className="p-3">Asst. Registrar, Establishment - Member Secretary</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Key Functions */}
      <section className="mb-16">
        <div className="flex items-center mb-8">
          <div className="bg-teal-700 p-3 rounded-full mr-4">
            <Scale className="text-white" size={24} />
          </div>
          <h2 className="text-2xl font-bold text-teal-700">Key Functions</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {icon: <UserCheck size={20} />, text: "Ensure equal opportunities for all members of the university community"},
            {icon: <Gavel size={20} />, text: "Address grievances related to discrimination or unequal treatment"},
            {icon: <Bookmark size={20} />, text: "Monitor implementation of inclusive policies and practices"},
            {icon: <Award size={20} />, text: "Promote diversity and inclusion through awareness programs"},
            {icon: <ClipboardList size={20} />, text: "Maintain records of complaints and resolutions"},
            {icon: <Mail size={20} />, text: "Liaise between different university departments on equality matters"}
          ].map((item, index) => (
            <div key={index} className="flex items-start bg-teal-50 p-5 rounded-lg border border-teal-100">
              <div className="text-teal-700 mr-4 mt-0.5">{item.icon}</div>
              <p className="text-gray-700">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      
    </div>
  );
}