import React from "react";
import {
  Users,
  Shield,
  HeartPulse,
  Gavel,
  Bookmark,
  Award,
  Megaphone,
  Target,
  Phone,
  ClipboardList,
  Mail,
  TrendingUp,
} from "lucide-react";
import { vijayanirmala40 } from "../../assets";
import { BackButton } from "../BackButton";

export default function STCell() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 bg-white">
      <BackButton />
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-teal-700 mb-3">SC/ST Cell</h1>

        <div className="w-24 h-1.5 bg-teal-700 mx-auto mb-4"></div>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Committed to ensuring equality, safety, and academic success for SC/ST
          students
        </p>
      </div>

      <div className="flex flex-col md:flex-row w-full min-h-[260px]">
        <div className="bg-teal-700 flex flex-col items-center justify-start pt-10 pb-2 px-16">
          <img
            src={vijayanirmala40}
            alt="Prof. B Jagan Mohan Reddy"
            className="w-[210px] h-[210px] object-cover bg-white border-4 border-white mb-4 shadow-md"
          />
          <div className="text-white font-bold text-base mt-4 mb-1 text-left w-[90%]">
            Dr. P Vijaya Nirmala
          </div>
          <div className="text-white text-[16px] text-left w-[90%] mt-2.5">
            Coordinator
          </div>
          <div className="text-white text-[16px]  text-left w-[90%]">
            9441140857
          </div>
          <div className="text-white text-[16px] text-left w-[90%]">
            scstcell@aknu.edu.in
          </div>
        </div>

        <div className="bg-[#f4e4c9]  px-10 flex flex-col justify-center pr-16">
          <div className="text-[#374151] text-[16px] text-justify leading-6">
            Prof. B. Jagan Mohan Reddy Currently working in the Department of
            Chemistry, Adikavi Nannaya University, Rajahmundry as a Professor
            and Board of Studies Chairman of P.G Chemistry, Adikavi Nannaya
            University, Rajahmundry.Professor Reddy is also rendering his
            services to the University as PLACEMENT OFFICER, NODAL Officer for
            Degree Internships and BCDE Coordinator.
          </div>
        </div>
      </div>

      {/* Aims and Objectives */}
      <section className="mb-16 mt-16">
        <div className="flex items-center mb-8">
          <div className="bg-teal-700 p-3 rounded-full mr-4">
            <Target className="text-white" size={24} />
          </div>
          <h2 className="text-2xl font-bold text-teal-700">
            Aims & Objectives
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              icon: <HeartPulse size={20} />,
              text: "To counsel and guide SC/ST students and help them to manage academic and personal issues of college life effectively.",
            },
            {
              icon: <Shield size={20} />,
              text: "To ensure provisions of an environment where all SC/ST students feel safe and secure.",
            },
            {
              icon: <Users size={20} />,
              text: "To provide prompt counselling for any emotional emergencies arising on account of any event happening in the campus.",
            },
            {
              icon: <Gavel size={20} />,
              text: "To provide the mechanism to redress the grievance of SC/ST students, if any.",
            },
            {
              icon: <Shield size={20} />,
              text: "To ensure protection and reservation as provided in the constitution of India.",
            },
            {
              icon: <TrendingUp size={20} />,
              text: "To arrange for special opportunities to enhance the career growth.",
            },
            {
              icon: <Bookmark size={20} />,
              text: "To create awareness, among the SC/ST students regarding various scholarships program of State Govt. and UGC.",
            },
            {
              icon: <Megaphone size={20} />,
              text: "To take such follow up measures to achieve the objectives and targets laid down by the Govt. of India and the UGC.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-start bg-teal-50 p-5 rounded-lg border border-teal-100"
            >
              <div className="text-teal-700 mr-4 mt-0.5">{item.icon}</div>
              <p className="text-gray-700">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Committee Members */}
      <section className="mb-16">
        <div className="flex items-center mb-8">
          <div className="bg-teal-700 p-3 rounded-full mr-4">
            <ClipboardList className="text-white" size={24} />
          </div>
          <h2 className="text-2xl font-bold text-teal-700">
            SC/ST Cell Committee
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-teal-700 text-white">
                <th className="p-3 text-left">S.No</th>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Designation</th>
                <th className="p-3 text-left">Contact</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-teal-100 hover:bg-teal-50">
                <td className="p-3">1</td>
                <td className="p-3 font-medium">Dr P Vijaya Nirmala</td>
                <td className="p-3">Coordinator</td>
                <td className="p-3 flex items-center">
                  <Phone className="text-teal-700 mr-2" size={16} />
                  9441140857
                </td>
              </tr>
              <tr className="border-b border-teal-100 hover:bg-teal-50">
                <td className="p-3">2</td>
                <td className="p-3 font-medium">Dr P Venkateswara Rao</td>
                <td className="p-3">Member</td>
                <td className="p-3 flex items-center">
                  <Phone className="text-teal-700 mr-2" size={16} />
                  9441447037
                </td>
              </tr>
              <tr className="border-b border-teal-100 hover:bg-teal-50">
                <td className="p-3">3</td>
                <td className="p-3 font-medium">Dr D Kalyani</td>
                <td className="p-3">Member</td>
                <td className="p-3 flex items-center">
                  <Phone className="text-teal-700 mr-2" size={16} />
                  9849419160
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Activities */}
      <section>
        <div className="flex items-center mb-8">
          <div className="bg-teal-700 p-3 rounded-full mr-4">
            <Megaphone className="text-white" size={24} />
          </div>
          <h2 className="text-2xl font-bold text-teal-700">Key Activities</h2>
        </div>

        <div className="bg-teal-50 rounded-xl p-8 border border-teal-100">
          <ul className="space-y-4">
            <li className="flex items-start">
              <div className="bg-teal-100 text-teal-700 rounded-full p-1 mr-3 mt-1">
                <ClipboardList size={16} />
              </div>
              <p className="text-gray-700">
                To collect reports and information of State Govt. and UGC’s
                orders on various aspects of education, employment of SC/ST
              </p>
            </li>
            <li className="flex items-start">
              <div className="bg-teal-100 text-teal-700 rounded-full p-1 mr-3 mt-1">
                <Mail size={16} />
              </div>
              <p className="text-gray-700">
                To circulate State Govt. and UGC’s decisions about different
                scholarship programs.
              </p>
            </li>
            <li className="flex items-start">
              <div className="bg-teal-100 text-teal-700 rounded-full p-1 mr-3 mt-1">
                <Users size={16} />
              </div>
              <p className="text-gray-700">
                To communicate with the students and motivate them for better
                future planning.
              </p>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
