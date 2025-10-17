// Patents.jsx
import React from "react";
import { BackButton } from "../BackButton";

const patentsData = [
  {
    id: 1,
    name: "Prof. P.Suresh Verma",
    patentNumber: "2020102381",
    nature: "International - Australia",
    title:
      "Efficient resource utilization and less complex technique for mapping machine learning algorithms in to embedded systems",
    year: 2020,
  },
  {
    id: 2,
    name: "Prof. P.Suresh Verma",
    patentNumber: "2020102608",
    nature: "International - Australia",
    title:
      "Next Generation Framework for Smart Building monitoring using 6LoWPAN",
    year: 2020,
  },
  {
    id: 3,
    name: "Prof. P.Suresh Verma",
    patentNumber: "202041048061 A",
    nature: "National - India",
    title: "Smart City metering System using SIGFOX IOT Platform Approach",
    year: 2020,
  },
  {
    id: 4,
    name: "Mr BVA Swamy",
    patentNumber: "2021102935",
    nature: "International - Australia",
    title:
      "An Automatic optimized fedoral selection system with extreme learnings machido in Retinopathy defition",
    year: 2020,
  },
  {
    id: 5,
    name: "Mr BVA Swamy",
    patentNumber: "2020102228",
    nature: "International - Australia",
    title:
      "A System for Detection of Corona virus in human body using Artificial Intelligence",
    year: 2020,
  },
  {
    id: 6,
    name: "Prof. P.Suresh Verma",
    patentNumber: "202141039319 A",
    nature: "National - India",
    title:
      "Network traffic flow predictive, analytical and control model for cloud based networks",
    year: 2021,
  },
  {
    id: 7,
    name: "Dr. S. Rajyalakshmi",
    patentNumber: "202141021913A",
    nature: "National - India",
    title:
      "Crystal Chemistry, Rietveld analysis, magnetic & microwave properties of Cu doped Strontium Hexaferrites",
    year: 2021,
  },
  {
    id: 8,
    name: "Dr. S. Rajyalakshmi",
    patentNumber: "202241001111 A",
    nature: "National - India",
    title: "Impact of organized retailing on traditional retail business",
    year: 2022,
  },
  {
    id: 9,
    name: "Dr. S. Rajyalakshmi",
    patentNumber: "202241000438 A",
    nature: "National - India",
    title: "Relationship marketing in hotel organizations",
    year: 2022,
  },
  {
    id: 10,
    name: "Dr. S. Rajyalakshmi",
    patentNumber: "20 2022 100 435.8",
    nature: "International-Germany(Utility Model)",
    title:
      "Intelligent management security system to protect against fraud when accessing a mobile unit with authentication options",
    year: 2022,
  },
  {
    id: 11,
    name: "Dr. S. Rajyalakshmi",
    patentNumber: "202221000835 A",
    nature: "National - India",
    title:
      "Machine learning based personality prediction system and big 5 personality traits using python language",
    year: 2022,
  },
];

export default function Patents() {
  return (
    <div className="w-[96%] mx-8 px-4 py-8">
      <div className="container mx-auto">
        <div className="overflow-hidden">
          <div className="p-6">
            <BackButton />
            <h2 className="text-3xl sm:text-3xl font-bold text-teal-700 mb-6 text-center">
              Patents
            </h2>
            <p className="text-center mb-4 text-gray-600">
              Showcasing patented inventions that spark innovation and progress.
            </p>

            <div className="overflow-x-auto">
              <table className="min-w-full table-auto border-collapse border border-gray-200">
                <thead className="bg-teal-700 text-white">
                  <tr>
                    <th className="border border-gray-300 px-4 py-2 font-semibold">
                      S.No
                    </th>
                    <th className="border border-gray-300 px-4 py-2 font-semibold">
                      Name of the Teacher
                    </th>
                    <th className="border border-gray-300 px-4 py-2 font-semibold">
                      Patent Number
                    </th>
                    <th className="border border-gray-300 px-4 py-2 font-semibold">
                      Nature of the Patent
                    </th>
                    <th className="border border-gray-300 px-4 py-2 font-semibold">
                      Title of the Patent
                    </th>
                    <th className="border border-gray-300 px-4 py-2 font-semibold">
                      Year of Award / Publish
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {patentsData.map(
                    ({ id, name, patentNumber, nature, title, year }) => (
                      <tr key={id} className="hover:bg-gray-50">
                        <td className="border border-gray-300 px-4 py-4 text-center">
                          {id}
                        </td>
                        <td className="border border-gray-300 px-4 py-4">
                          {name}
                        </td>
                        <td className="border border-gray-300 px-4 py-4">
                          {patentNumber}
                        </td>
                        <td className="border border-gray-300 px-4 py-4">
                          {nature}
                        </td>
                        <td className="border border-gray-300 px-4 py-4">
                          {title}
                        </td>
                        <td className="border border-gray-300 px-4 py-4 text-center">
                          {year}
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
