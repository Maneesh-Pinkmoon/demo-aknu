import React, { useState } from "react";
import {
  ClipboardCheck,
  Users,
  FileText,
  School,
  Clock,
  FileSearch,
  BarChart2,
  BookOpen,
  ShieldCheck,
  ListChecks,
  Download,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import { persis } from "../../assets";
import { BackButton } from "../BackButton";

export default function Iqac() {
  const [expandedItems, setExpandedItems] = useState({});
  const [showCompositionFiles, setShowCompositionFiles] = useState(false);

  const toggleItem = (groupIndex, itemIndex) => {
    setExpandedItems((prev) => ({
      ...prev,
      [`${groupIndex}-${itemIndex}`]: !prev[`${groupIndex}-${itemIndex}`],
    }));
  };

  // Composition files data
  const compositionFiles = [
    {
      title: "IQAC Composition 1",
      pdf: "https://aknu.edu.in/IQAC/Images/IQAC%20Constitution-1.jpg",
    },
    {
      title: "IQAC Composition 2",
      pdf: "https://aknu.edu.in/IQAC/Images/IQAC%20Constitution-2.jpg",
    },
  ];

  const cardGroups = [
    // {
    //   title: "Organization",
    //   items: [
    //     {
    //       icon: <Users size={20} />,
    //       title: "Composition",
    //       action: () => setShowCompositionFiles(!showCompositionFiles),
    //     },
    //   ],
    // },
    {
      title: "Reports",
      items: [
        {
          icon: <FileText size={20} />,
          title: "Annual Quality Assurance Report (AQAR)",
          pdf: "https://www.aknu.edu.in/IQAC/Annual%20Quality%20Assurance%20Report(AQAR).php",
        },
        {
          icon: <School size={20} />,
          title: "Affiliated Colleges with NAAC Grade",
          pdf: "https://www.aknu.edu.in/IQAC/links/NAAC%20Accredited%20Colleges.pdf",
        },
        {
          icon: <Clock size={20} />,
          title: "Minutes of the Meetings and ATRs",
          pdf: "https://www.aknu.edu.in/IQAC/minutes.php",
        },
      ],
    },
    {
      title: "ISO Manuals",
      items: [
        {
          icon: <ShieldCheck size={20} />,
          title: "ISO-Quality Policy",
          pdf: "https://aknu.edu.in/IQAC/links/iso/ISO%20QP.pdf",
        },
        {
          icon: <BookOpen size={20} />,
          title: "ISO-Quality Manual",
          pdf: "https://aknu.edu.in/IQAC/links/iso/Quality_manual.pdf",
        },
        {
          icon: <ListChecks size={20} />,
          title: "ISO-Standard Manual",
          pdf: "https://aknu.edu.in/IQAC/links/iso/ISO9001_2015_STANDARD_MANUAL.pdf",
        },
        {
          icon: <BarChart2 size={20} />,
          title: "ISO-Process Manual",
          pdf: "https://aknu.edu.in/IQAC/links/iso/Process_manaual.pdf",
        },
        {
          icon: <Download size={20} />,
          title: "ISO-Risk and Opportunities",
          pdf: "https://www.aknu.edu.in/IQAC/links/iso/RandO.pdf",
        },
      ],
    },
    {
      title: "Audits & Feedback",
      items: [
        {
          icon: <FileSearch size={20} />,
          title: "Academic Audit Reports",
          subItems: [
            {
              subTitle: "Internal Academic Audit Reports",
              reports: [
                {
                  year: "2016-17",
                  pdf: "https://www.aknu.edu.in/IQAC/links/Audit%20reports/IAAR-2016-17.pdf",
                },
                {
                  year: "2017-18",
                  pdf: "https://www.aknu.edu.in/IQAC/links/Audit%20reports/IAAR-2017-18.pdf",
                },
                {
                  year: "2018-19",
                  pdf: "https://www.aknu.edu.in/IQAC/links/Audit%20reports/IAAR-2018-19.pdf",
                },
                {
                  year: "2019-20",
                  pdf: "https://www.aknu.edu.in/IQAC/links/Audit%20reports/IAAR-2019-20.pdf",
                },
                {
                  year: "2020-21",
                  pdf: "https://www.aknu.edu.in/IQAC/links/Audit%20reports/IAAR-2020-21.pdf",
                },
              ],
            },
            {
              subTitle: "External Academic Audit Reports",
              reports: [
                {
                  year: "2016-17",
                  pdf: "https://www.aknu.edu.in/IQAC/links/Audit%20reports/AKNU%20EAAR%2016-17.pdf",
                },
                {
                  year: "2017-19",
                  pdf: "https://www.aknu.edu.in/IQAC/links/Audit%20reports/AKNU%20EAAR%2017-19.pdf",
                },
                {
                  year: "2019-21",
                  pdf: "https://www.aknu.edu.in/IQAC/links/Audit%20reports/AKNU%20EAAR%2019-21.pdf",
                },
              ],
            },
          ],
        },
        {
          icon: <ListChecks size={20} />,
          title: "Feedback Reports",
          subItems: [
            {
              subTitle: "2016-21 Reports",
              reports: [
                {
                  type: "View Document",
                  pdf: "https://www.aknu.edu.in/NAAC/Criteria_1/1.1.4/feedback_flowchart.pdf",
                },
              ],
            },
            {
              subTitle: "2022-23 Reports",
              reports: [
                {
                  type: "View Document",
                  pdf: "https://www.aknu.edu.in/IQAC/links/Feedback%20reports/Students_feedback%20(1).pdf",
                },
              ],
            },
          ],
        },
        {
          icon: <FileSearch size={20} />,
          title: "Green Audit Reports",
          subItems: [
            {
              subTitle: "Green Audit Reports",
              reports: [
                {
                  type: "2018",
                  pdf: "https://www.aknu.edu.in/IQAC/links/Audit%20reports/Green%20Audit%20Report%2017-18.pdf",
                },
                {
                  type: "2021",
                  pdf: "https://www.aknu.edu.in/IQAC/links/Audit%20reports/Green%20Audit%20Report%2020-21.pdf",
                },
              ],
            },
          ],
        },
        {
          icon: <ListChecks size={20} />,
          title: "ATRs on Feedback",
          subItems: [
            {
              subTitle: "Action Taken Reports on Feedback",
              reports: [
                {
                  type: "2016-17",
                  pdf: "https://www.aknu.edu.in/IQAC/links/ATRs/ATR%20on%20Feedback%202016-17.pdf",
                },
                {
                  type: "2017-18",
                  pdf: "https://www.aknu.edu.in/IQAC/links/ATRs/ATR%20on%20Feedback%202017-18.pdf",
                },
                {
                  type: "2018-19",
                  pdf: "https://www.aknu.edu.in/IQAC/links/ATRs/ATR%20on%20Feedback%202018-19.pdf",
                },
                {
                  type: "2019-20",
                  pdf: "https://www.aknu.edu.in/IQAC/links/ATRs/ATR%20on%20Feedback%202019-20.pdf",
                },
                {
                  type: "2020-21",
                  pdf: "https://www.aknu.edu.in/IQAC/links/ATRs/ATR%20on%20Feedback%202020-21.pdf",
                },
              ],
            },
          ],
        },
        {
          icon: <ListChecks size={20} />,
          title: "ATRs on Academic Audit",
          subItems: [
            {
              subTitle: "Action Taken Reports on Audit Reports",
              reports: [
                {
                  type: "2016-17",
                  pdf: "https://www.aknu.edu.in/IQAC/links/ATRAR/27.6.2018_2016-17.pdf",
                },
                {
                  type: "2017-18",
                  pdf: "https://www.aknu.edu.in/IQAC/links/ATRAR/17.12.2018_2017-18.pdf",
                },
                {
                  type: "2018-19",
                  pdf: "https://www.aknu.edu.in/IQAC/links/ATRAR/16.12.2019_2018-19.pdf",
                },
                {
                  type: "2019-20",
                  pdf: "https://www.aknu.edu.in/IQAC/links/ATRAR/15.12.2020_2019-20.pdf",
                },
                {
                  type: "2020-21",
                  pdf: "https://www.aknu.edu.in/IQAC/links/ATRAR/14-11-2022_2020-21%20(1).pdf",
                },
              ],
            },
          ],
        },
      ],
    },
  ];

  const associateFaculty = [
    {
      sno: 1,
      name: "Dr. S Murali Mohan",
      designation: "Assistant Professor",
      contact: "smm.biotech@aknu.edu.in",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 bg-white">
      <BackButton />
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-teal-700 mb-3">
          Internal Quality Assurance Cell (IQAC)
        </h1>
        <div className="w-24 h-1.5 bg-teal-700 mx-auto mb-4"></div>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Ensuring quality enhancement and sustenance in all academic and
          administrative activities
        </p>
      </div>

      {/* Director and Info Section */}
      <div className="flex flex-col md:flex-row w-full min-h-[260px]">
        <div className="bg-teal-700 flex flex-col items-center justify-start pt-10 pb-2 px-16">
          <img
            src={persis}
            alt="Prof. B Jagan Mohan Reddy"
            className="w-[210px] h-[210px] object-cover bg-white border-4 border-white mb-4 shadow-md"
          />
          <div className="text-white font-bold text-base mt-4 mb-1 text-left w-[90%]">
            Dr. V Persis
          </div>
          <div className="text-white text-[16px] text-left w-[90%] mt-2.5">
            Director
          </div>
          <div className="text-white text-[16px]  text-left w-[90%]">
            9866492711
          </div>
          <div className="text-white text-[16px] text-left w-[90%]">
            directoriqac@aknu.edu.in
          </div>
        </div>

        <div className="bg-[#f4e4c9]  px-10 flex flex-col justify-center pr-16">
          <div className="text-[#374151] text-[16px] text-justify leading-6">
            Adikavi Nannaya University has established its Internal Quality
            Assurance Cell (IQAC) on 17.09.2016 for ensuring its timely,
            efficient and progressive performance in academic, administrative
            and financial responsibilities. Since inception, the IQAC is
            striving hard to ensure clarity and focus in the functioning of the
            university towards achieving quality enhancement. It is also
            striving to inculcate an organized methodology of documentation and
            internal communication while facilitating a robust teaching-learning
            environment conducive to quality education.
          </div>
        </div>
      </div>

      {/* Faculty Table */}
      <div className="overflow-x-auto mt-6">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                S.No
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Name
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Designation
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Contact
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {associateFaculty.map((faculty) => (
              <tr key={faculty.sno}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {faculty.sno}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {faculty.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {faculty.designation}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <a
                    href={`mailto:${faculty.contact}`}
                    className="text-teal-600 hover:text-teal-800"
                  >
                    {faculty.contact}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

       {/* Chairperson's Message */}
      <section class="mb-16 mt-16">
        <div class="flex items-center mb-8">
          <div class="bg-teal-700 p-3 rounded-full mr-4">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 class="text-2xl font-bold text-teal-700">
            Chairperson's Message
          </h2>
        </div>

        <div class="bg-white p-6 rounded-lg shadow-md">
          <div class="text-gray-700 space-y-4">
            <p class="flex items-start">
              <span class="bg-teal-100 text-teal-700 rounded-full p-1 mr-3 mt-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </span>
              I am delighted to see that, the Internal Quality Assurance Cell
              (IQAC) of Adikavi Nannaya University has been taking a better
              shape and has made a big leap, with the submission of Self-Study
              Report (SSR) to the NAAC. I understand that the, IQAC is keen on
              fostering quality education in the University, by taking feedback
              time-to-time, from different stakeholders including students,
              parents, educationists and employers and looks after the necessary
              proceedings with regard to the same.
            </p>

            <p class="flex items-start">
              <span class="bg-teal-100 text-teal-700 rounded-full p-1 mr-3 mt-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </span>
              The IQAC has been set-up initially with an intention of sustaining
              quality education and promote innovative teaching methods for a
              better learning experience in the University education. I strongly
              believe that, the IQAC will continue to strive hard with
              commitment to ensure quality education by adopting new and
              innovative methods and technology driven strategies.
            </p>
          </div>
        </div>
      </section>

      {/* Key Functions */}
      <section className="mb-16 mt-16">
        <div className="flex items-center mb-8">
          <div className="bg-teal-700 p-3 rounded-full mr-4">
            <ClipboardCheck className="text-white" size={24} />
          </div>
          <h2 className="text-2xl font-bold text-teal-700">
            Key Functions of IQAC
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            "Designing quality benchmarks/parameters for academic and administrative activities",
            "Creating learner-centric environment for quality education",
            "Encouraging faculty to develop participatory teaching methods",
            "Collecting and analyzing feedback from stakeholders",
            "Disseminating information on quality parameters through workshops",
            "Coordinating quality-related activities and best practices",
            "Maintaining institutional database for quality enhancement",
            "Preparing Annual Quality Assurance Report (AQAR) for NAAC",
          ].map((item, index) => (
            <div key={index} className="flex items-start">
              <div className="bg-teal-100 text-teal-700 rounded-full p-1 mr-3 mt-1">
                <ClipboardCheck size={16} />
              </div>
              <p className="text-gray-700">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Composition Files Section */}

      <section className="mb-12">
        <h3 className="text-xl font-bold text-teal-700 mb-6 border-b border-teal-200 pb-2">
          Composition
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {compositionFiles.map((file, index) => (
            <div
              key={index}
              className="bg-white border border-teal-100 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start mb-4">
                <div className="bg-teal-100 text-teal-700 rounded-lg p-2 mr-4">
                  <FileText size={20} />
                </div>
                <div>
                  <h4 className="font-medium text-teal-800">{file.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    {file.description}
                  </p>
                </div>
              </div>
              <a
                href={file.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3 py-2 bg-gray-50 rounded hover:bg-teal-50 mt-4"
              >
                <span className="text-sm text-gray-600">View Document</span>
                <ChevronRight size={14} className="text-teal-600" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* PDF Cards Section */}
      <section>
        {cardGroups.map((group, groupIndex) => (
          <div key={groupIndex} className="mb-12">
            <h3 className="text-xl font-bold text-teal-700 mb-6 border-b border-teal-200 pb-2">
              {group.title}
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {group.items.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className={`bg-white border border-teal-100 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow ${
                    group.title === "Audits & Feedback" ? "" : ""
                  }`}
                >
                  <div
                    className="flex items-start mb-4 cursor-pointer"
                    onClick={() => {
                      if (group.title === "Audits & Feedback") {
                        toggleItem(groupIndex, itemIndex);
                      } else if (item.action) {
                        item.action();
                      }
                    }}
                  >
                    <div className="bg-teal-100 text-teal-700 rounded-lg p-2 mr-4">
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-teal-800">
                        {item.title}
                      </h4>
                    </div>
                    <div>
                      {(group.title === "Audits & Feedback" || item.action) && (
                        <ChevronDown
                          size={18}
                          className={`text-teal-600 mt-1 transition-transform ${
                            expandedItems[`${groupIndex}-${itemIndex}`] ||
                            (item.action && showCompositionFiles)
                              ? "rotate-180"
                              : ""
                          }`}
                        />
                      )}
                    </div>
                  </div>

                  {/* Render differently for Audits & Feedback */}
                  {group.title === "Audits & Feedback" ? (
                    <div
                      className={`transition-all overflow-hidden ${
                        expandedItems[`${groupIndex}-${itemIndex}`]
                          ? "max-h-[1000px] opacity-100"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      {item.subItems?.map((subItem, subIndex) => (
                        <div key={subIndex} className="mb-4">
                          <h5 className="font-medium text-gray-700 mb-2 text-sm">
                            {subItem.subTitle}
                          </h5>
                          <div className="space-y-2">
                            {subItem.reports.map((report, reportIndex) => (
                              <a
                                key={reportIndex}
                                href={report.pdf}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between px-3 py-2 bg-gray-50 rounded hover:bg-teal-50 transition-colors"
                              >
                                <span className="text-sm text-gray-600">
                                  {report.year || report.type}
                                </span>
                                <ChevronRight
                                  size={14}
                                  className="text-teal-600"
                                />
                              </a>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : item.subItems ? (
                    <div className="space-y-4">
                      {item.subItems.map((subItem, subIndex) => (
                        <div key={subIndex}>
                          <h5 className="font-medium text-gray-700 mb-2">
                            {subItem.subTitle}
                          </h5>
                          <div className="space-y-2">
                            {subItem.reports.map((report, reportIndex) => (
                              <a
                                key={reportIndex}
                                href={report.pdf}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between px-3 py-2 bg-gray-50 rounded hover:bg-teal-50"
                              >
                                <span className="text-sm text-gray-600">
                                  {report.year || report.type}
                                </span>
                                <ChevronRight
                                  size={14}
                                  className="text-teal-600"
                                />
                              </a>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : item.pdf ? (
                    <a
                      href={item.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-3 py-2 bg-gray-50 rounded hover:bg-teal-50 mt-4"
                    >
                      <span className="text-sm text-gray-600">
                        View Document
                      </span>
                      <ChevronRight size={14} className="text-teal-600" />
                    </a>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
