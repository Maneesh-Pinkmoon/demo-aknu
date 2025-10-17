// Mou.jsx
import React from "react";
import { BackButton } from "../BackButton";

const mouData = [
  {
    id: 1,
    organisation: "University of Virgin Islands,Virgin Islands",
    year: "2015-16",
    duration: "5 Years",
  },
  {
    id: 2,
    organisation:
      "Association of Lady Entreprenuers of Inida ( formerly known as ALEAP)",
    year: "2016-17",
    duration: "5 Years",
  },
  {
    id: 3,
    organisation: "GSL Medical College, Rajahmundry",
    year: "2016-17",
    duration: "5 Years",
  },
  {
    id: 4,
    organisation: "Institute of Company Secretaries of India, New Delhi",
    year: "2016-17",
    duration: "No Time Period",
  },
  {
    id: 5,
    organisation: "Skill Development Centre",
    year: "2016-17",
    duration: "3 Years",
  },
  {
    id: 6,
    organisation: "IACG Multimedia Pvt Ltd, Hyderabad",
    year: "2015-16",
    duration: "2 Years",
  },
  {
    id: 7,
    organisation: "CSIR-Indian Institute of Chemical Technology, Hyderabad",
    year: "2016-17",
    duration: "5 Years",
  },
  {
    id: 8,
    organisation: "ELICO Ltd, Hyderabad",
    year: "2016-17",
    duration: "3 Years",
  },
  {
    id: 9,
    organisation: "CTRI-Indian Council for Agriculture Research, New Delhi",
    year: "--",
    duration: "3 Years",
  },
  {
    id: 10,
    organisation: "Infoplus Technologies Pvt Ltd, Chennai",
    year: "2017-18",
    duration: "5 Years",
  },
  {
    id: 11,
    organisation: "Institute of Seismological Research, Gujarat",
    year: "2017-18",
    duration: "5 Years",
  },
  {
    id: 12,
    organisation: "Spoken Tutorial Project - IIT Bombay",
    year: "2016-17",
    duration: "No Time Period",
  },
  {
    id: 13,
    organisation: "KRRG Technologies Pvt Ltd, Visakhapatnam",
    year: "2017-18",
    duration: "3 Years",
  },
  {
    id: 14,
    organisation: "Reliance Jio Infocom Ltd, Mumbai",
    year: "2017-18",
    duration: "3 Years",
  },
  {
    id: 15,
    organisation: "National Research Development Corporation (NRDC), New Delhi",
    year: "2018-19",
    duration: "5 Years",
  },
  {
    id: 16,
    organisation: "Dr. Lakshmaiah IAS Study Circle",
    year: "2018-19",
    duration: "2 Years",
  },
  {
    id: 17,
    organisation: "GSL-Wellness Center",
    year: "2018-19",
    duration: "1 Year",
  },
  {
    id: 18,
    organisation:
      "Swami Vivekananda Yoga Anusandhana Samsthana (SVYASA), Bengaluru",
    year: "2018-19",
    duration: "3 Years",
  },
  {
    id: 19,
    organisation: "Institute of Public Enterprises, Hyderabad",
    year: "2019-20",
    duration: "3 Years",
  },
  {
    id: 20,
    organisation: "Lincoln State University, Malaysia",
    year: "2019-20",
    duration: "5 Years",
  },
  { id: 21, organisation: "Paramarsh", year: "2019-20", duration: "3 Years" },
  {
    id: 22,
    organisation: "Chembridge Laboratories",
    year: "2020-21",
    duration: "5 Years",
  },
  {
    id: 23,
    organisation: "MAKORE Laboratories Pvt Ltd, Hyderabad",
    year: "2020-21",
    duration: "5 Years",
  },
  {
    id: 24,
    organisation: "SVAK Life Sciences",
    year: "2020-21",
    duration: "5 Years",
  },
  { id: 25, organisation: "CPF", year: "2020-21", duration: "4 Years" },
  {
    id: 26,
    organisation: "Spruha Pschology Alumni Association",
    year: "2020-21",
    duration: "2 Years",
  },
  {
    id: 27,
    organisation: "Lakshmi Mushrooms",
    year: "2020-21",
    duration: "2 Years",
  },
  {
    id: 28,
    organisation: "MGMCRE, Hyderabad",
    year: "2020-21",
    duration: "3 Years",
  },
  { id: 29, organisation: "Manas", year: "2020-21", duration: "3 Years" },
];

export default function Mou() {
  return (
    <div className="w-[100%] mx-1 px-4 py-8">
      <div className="container mx-auto">
        <div className="overflow-hidden">
          <div className="p-6">
            <BackButton />
            <h2 className="text-3xl sm:text-3xl font-bold text-teal-700 mb-6 text-center">
              MoU Details
            </h2>
            <p className="mb-6 text-gray-700 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto text-center">
              Memorandums of Understanding (MoUs) are formal agreements between
              the university and various organizations, institutions, or
              industries. These collaborations aim to promote academic exchange,
              research, training, and other mutually beneficial activities,
              enhancing opportunities for students and faculty.
            </p>

            <div className="overflow-x-auto">
              <table className="min-w-full table-auto border-collapse border border-gray-200">
                <thead className="bg-teal-700 text-white">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 font-semibold">
                      S.No
                    </th>
                    <th className="border border-gray-300 px-4 py-2 font-semibold min-w-[400px]">
                      Name of the Organisation/ Institution/ Industry with whom
                      MoU is signed
                    </th>
                    <th className="border border-gray-300 px-4 py-2 font-semibold min-w-[200px]">
                      Year of signing MoU
                    </th>
                    <th className="border border-gray-300 px-4 py-2 font-semibold min-w-[150px]">
                      Duration of MoU
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {mouData.map(({ id, organisation, year, duration }) => (
                    <tr key={id} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-4 text-center">
                        {id}
                      </td>
                      <td className="border border-gray-300 px-4 py-4 ">
                        {organisation}
                      </td>
                      <td className="border border-gray-300 px-4 py-4 text-center">
                        {year}
                      </td>
                      <td className="border border-gray-300 px-4 py-4 text-center">
                        {duration}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
