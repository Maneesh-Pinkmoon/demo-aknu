import React, { useState, useEffect } from "react";
import {
  academic_calendar,
  applications,
  cas,
  PG_Syllabus,
  UG_Syllabus,
  thesis_section,
} from "../utils/url";
import { BackButton } from "../components/BackButton";
import { vswamy23 } from "../assets";

const fetchData = async () => {
  const [
    academicCalendar,
    applicationsData,
    casData,
    pgSyllabus,
    ugSyllabus,
    thesisSection,
  ] = await Promise.all([
    fetch(academic_calendar).then((res) => res.json()),
    fetch(applications).then((res) => res.json()),
    fetch(cas).then((res) => res.json()),
    fetch(PG_Syllabus).then((res) => res.json()),
    fetch(UG_Syllabus).then((res) => res.json()),
    fetch(thesis_section).then((res) => res.json()),
  ]);

  console.log("_____-cas",casData)
  
  return {
    academicCalendar,
    applicationsData,
    casData,
    pgSyllabus,
    ugSyllabus,
    thesisSection,
  };
};

const AcadamicAffairs = () => {
  const [menuData, setMenuData] = useState([]);
  const [activeMenu, setActiveMenu] = useState("Home");
  const [collapsedMenu, setCollapsedMenu] = useState({});
  const [activeSubSection, setActiveSubSection] = useState(null);
  const [showAllContent, setShowAllContent] = useState(false);
  const [loading, setLoading] = useState(true);

  // Directly include Pre Ph.D Corner data
  const prePhdData = [
    { label: "19-03-2024 Pre-Ph.D ExaminationChemistry Proceeding", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus2022/Pre-Ph.D%20ExaminationChemistry%20Proceeding.pdf" },
    { label: "19-03-2024 Pre-PhD Chemistry Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus2022/Pre-PhD%20%20Chemistry%20Syllabus%20&%20Model%20Question%20Papers.pdf" },
    { label: "13-03-2024 Pre-Ph.D Examination Proceedings - 2024", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus2022/Pre-Ph.D%20Examination%20Proceedings%20-%202024.pdf" },
    { label: "13-03-2024 Pre-PhD CSE Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus2022/Pre-PhD%20%20CSE%20Syllabus%20&%20Model%20Question%20Papers.pdf" },
    { label: "13-03-2024 Pre-Ph.D Zoology Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus2022/Pre-Ph.D%20Zoology%20Syllabus%20&%20Model%20Question%20Papers.pdf" },
    { label: "13-03-2024 Pre-Ph.D Commerce & Management Studies Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus2022/Pre-Ph.D%20%20Commerce%20&%20Management%20Studies%20Syllabus%20&%20Model%20Question%20Papers.pdf" },
    { label: "13-03-2024 Pre-Ph.D English Syllabus & Model Question Paper", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus2022/Pre-Ph.D%20English%20Syllabus%20&%20Model%20Question%20Paper.pdf" },
    { label: "13-03-2024 Pre-Ph.D Geo Sciences Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus2022/Pre-Ph.D%20Geo%20Sciences%20Syllabus%20&%20Model%20Question%20Papers.pdf" },
    { label: "13-03-2024 Pre-Ph.D Bio Technology Syllabus & Model Question Paper", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus2022/Pre-Ph.D%20Bio%20Technology%20Syllabus%20&%20Model%20Question%20Paper.pdf" },
    { label: "08-12-2022 Pre-Ph.D - CSE Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus2022/CSE%20PRE-PHD%20SYLLABUS%20-%202022.pdf" },
    { label: "08-12-2022 Pre-Ph.D - CHEMISTRY Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus2022/CHEMISTRY%20PRE-PHD%202022.pdf" },
    { label: "08-12-2022 Pre-Ph.D - GEOSCIENCES Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus2022/GEOSCIENCES%20PRE-PHD-2022.pdf" },
    { label: "08-12-2022 Pre-Ph.D - ZOOLOGY Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus2022/ZOOLOGY%20-%20PRE-PHD%20SYLLABUS%202022.pdf" },
    { label: "08-12-2022 Pre-Ph.D - BOTANY Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus2022/BOTANY%20PRE-PHD%20SYLLABUS%20-%202022.pdf" },
    { label: "08-12-2022 Pre-Ph.D - PHYSICS Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus2022/PHYSICS%20-%20PRE-PHD%20SYLLABUS%202022.pdf" },
    { label: "08-12-2022 Pre-Ph.D - ENGLISH Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus2022/ENGLISH%20PRE-PHD%20SYLLABUS-2022.pdf" },
    { label: "08-12-2022 Pre-Ph.D - HINDI Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus2022/HINDI%20PRE-PHD%20SYLLABUS%20-%202022.pdf" },
    { label: "08-12-2022 Pre-Ph.D - COMMERCE & MANAGEMENT STUDIES Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus2022/COMMERCE%20&%20MANAGEMENT%20STUDIES%20-%20PRE-PHD%20SYLLABUS%202022.pdf" },
    { label: "23-05-2022 Pre-Ph.D - CHEMISTRY Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus/CHEMISTRY%20PRE-PHD%202022.pdf" },
    { label: "23-05-2022 Pre-Ph.D - COMMERCE & MANAGEMENT STUDIES Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus/COMMERCE%20&%20MANAGEMENT%20STUDIES%20PRE-PHD%202022.pdf" },
    { label: "23-05-2022 Pre-Ph.D - CSE Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus/CSE%20PRE-PHD%202022.pdf" },
    { label: "23-05-2022 Pre-Ph.D - ENGLISH Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus/ENGLISH%20SYLLABI%20&%20MODEL%20PAPER%20-%20PRE-PHD%20-2022.pdf" },
    { label: "23-05-2022 Pre-Ph.D - GEOSCIENCES Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus/GEOSCIENCES%20PRE-PHD%202022.pdf" },
    { label: "23-05-2022 Pre-Ph.D - PHYSICS Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus/PHYSICS%20PRE-PHD%202022.pdf" },
    { label: "23-05-2022 Pre-Ph.D - TELUGU Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus/TELUGU%20PRE-PHD%202022.pdf" },
    { label: "23-05-2022 Pre-Ph.D - ZOOLOGY Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/PHD_syllabus/ZOOLOGY%20PRE-PHD%202022.pdf" },
    { label: "24-12-2020 Proforma - Panel of examiners for P.hd evaluation", href: "https://aknu.edu.in/Academics/links/AAF/Circulars/Proforma%20-%20panel%20of%20experts%20-evaluation%20of%20PhD%20-%2024dec20.pdf" },
    { label: "08-10-2020 Proforma - Panel of examiners for Pre-P.hd evaluation", href: "https://aknu.edu.in/Academics/links/AAF/Circulars/Panel%20of%20examiners%20for%20Pre-Phd%20evaluation%20-%2024dec20.pdf" },
    { label: "19-09-2020 Pre-Ph.D Zoology Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/Circulars/Pre-Ph.D%20Zoology%20Syllabus%20and%20MQP-Sep2020.pdf" },
    { label: "19-09-2020 Pre-Ph.D Commerce & Management Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/Circulars/Pre-Ph.D%20Commerce%20and%20Management%20Studies%20Syllabus%20and%20MQP-Sep2020.pdf" },
    { label: "19-09-2020 Pre-Ph.D Telugu Syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/Circulars/Pre-Ph.D%20Telugu%20Syllabus%20and%20MQP%20-Sep2020.pdf" },
    { label: "17-06-2020 CSIR Guidelines for ethics in Research and in Governance", href: "https://aknu.edu.in/Academics/links/AAF/Circulars/CSIR%20Guidelines%20for%20ethics%20in%20Research%20and%20in%20Governance.pdf" },
    { label: "2019- Pre-Ph.D Structure for Syllabus and Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/Circulars/2019-%20Pre-PhD%20structure%20for%20syllabus%20and%20QP.pdf" },
    { label: "2019 - Pre-Ph.D- Geology- Paper-1 syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/Circulars/2019-%20Pre-PhD-%20Geology-%20Paper-1%20syllabus%20-Model%20qp.pdf" },
    { label: "2019 - Pre-Ph.D- Geology- Paper-2 syllabus & Model Question Papers", href: "https://aknu.edu.in/Academics/links/AAF/Circulars/2019-Pre-PhD%20-Geology-%20Paper-2%20syllabi%20-%20model%20qp.pdf" },
    { label: "School of Life and Health Sciences -Pre-Ph.d - Syllabus and Question Paper", href: "https://aknu.edu.in/Academics/links/AAF/Circulars/School%20of%20Life%20and%20Health%20Sciences%20-Pre-Phd%20-%20syllabus%20and%20QP-18March2020.pdf" },
    { label: "Botany -Pre-Ph.d - Syllabus and Question Paper", href: "https://aknu.edu.in/Academics/links/AAF/Circulars/Botany%20-Pre-Phd%20-%20syllabus%20and%20QP-18March2020.pdf" },
    { label: "Circular - Review of syllabus completion - details of feedback of students on class work and syllabus", href: "https://aknu.edu.in/Academics/links/AAF/Circulars/Review%20of%20syllabus%20completion%20-%20details%20of%20feedback%20of%20students%20on%20class%20work%20and%20syllabus%20-%2005March2020.pdf" },
    { label: "Circular - Ph.D Thesis submission - documents to be enclosed and verifies before submission", href: "https://aknu.edu.in/Academics/links/AAF/Circulars/Ph.D%20Thesis%20submission%20-%20documents%20to%20be%20enclosed%20and%20verifies%20before%20submission%20-05March2020.pdf" },
    { label: "Circular - Ph.D Scholars - Revies of research activities", href: "https://aknu.edu.in/Academics/links/AAF/Circulars/Ph.D%20Scholars%20-%20Revies%20of%20research%20activities%20-05March2020.pdf" },
  ];

  useEffect(() => {
    setLoading(true);
    fetchData()
      .then((data) => {
        const newMenu = [
          {
            title: "Home",
            content: null,
          },
          {
            title: "Academic Calendar",
            content: data.academicCalendar,
          },
          {
            title: "Applications",
            content: data.applicationsData,
          },
          // {
          //   title: "Syllabus",
          //   subSections: [
          //     {
          //       title: "UG Syllabus",
          //       content: data.ugSyllabus,
          //     },
          //     {
          //       title: "PG Syllabus",
          //       content: data.pgSyllabus,
          //     },
          //   ],
          // },
          {
            title: "Thesis Section",
            content: data.thesisSection,
          },
          {
            title: "Pre Ph.D Corner",
            content: prePhdData,
          },
          {
            title: "CAS",
            content: data.casData,
          },
        ];
        setMenuData(newMenu);
      })
      .catch((err) => {
        console.error("Fetch Error:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const toggleMenuCollapse = (menuTitle) => {
    setCollapsedMenu((prev) => ({
      ...prev,
      [menuTitle]: !prev[menuTitle],
    }));
  };

  const currentMenu = menuData.find((menu) => menu.title === activeMenu);
  const content = activeSubSection
    ? currentMenu?.subSections?.find((sub) => sub.title === activeSubSection)
        ?.content
    : currentMenu?.content;

  return loading ? (
    <div className="flex items-center justify-center w-full h-screen bg-gray-100">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-teal-700 border-opacity-50"></div>
    </div>
  ) : (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div
        className="w-64 text-white p-4 overflow-y-auto"
        style={{ backgroundColor: "#007367" }}
      >
        <ul>
          {menuData.map((menu) => (
            <li key={menu.title}>
              <div
                className={`flex items-center justify-between p-2 cursor-pointer ${
                  activeMenu === menu.title ? " font-bold" : ""
                }`}
                onClick={() => {
                  if (menu.subSections) {
                    toggleMenuCollapse(menu.title);
                  } else {
                    setActiveMenu(menu.title);
                    setActiveSubSection(null);
                    setShowAllContent(false);
                  }
                }}
              >
                <span>{menu.title}</span>
                {menu.subSections && (
                  <svg
                    className={`w-4 h-4 transform transition-transform duration-200 ${
                      collapsedMenu[menu.title] ? "rotate-90" : "rotate-0"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                )}
              </div>
              {menu.subSections && collapsedMenu[menu.title] && (
                <ul className="ml-4 mt-2">
                  {menu.subSections.map((sub) => (
                    <li
                      key={sub.title}
                      className={`p-2 cursor-pointer ${
                        activeSubSection === sub.title ? " font-bold" : ""
                      }`}
                      onClick={() => {
                        setActiveMenu(menu.title);
                        setActiveSubSection(sub.title);
                        setShowAllContent(false);
                      }}
                    >
                      {sub.title}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 overflow-y-auto">
        {activeMenu === "Home" ? (
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center mb-8 p-6 bg-white rounded-lg shadow">
              <div className="md:w-1/3 mb-4 md:mb-0 md:mr-6">
                <img 
                  src={vswamy23}
                  alt="Prof. K V Swamy"
                  className="w-full max-w-xs rounded-lg shadow-md"
                />
              </div>
              <div className="md:w-2/3">
                <h2 className="text-3xl font-bold mb-2" style={{ color: "#007367" }}>Prof. K V Swamy</h2>
                <p className="text-lg font-semibold mb-2">Designation: Dean (I/C)</p>
                <p className="text-lg mb-2">Phone: +91 70 93 00 84 75</p>
                <p className="text-lg mb-4">Email: dean.aa@aknu.edu.in</p>
                
                <div className="border-t pt-4">
                  <h3 className="text-xl font-bold mb-2">About Section</h3>
                  <p className="mb-4">With great wishes.</p>
                  <p>Prof. K V Swamy, Dean(I/C), Academic Affairs</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-2xl font-bold mb-4" style={{ color: "#007367" }}>Faculty Associates</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full bg-white">
                  <thead>
                    <tr className="bg-teal-800 text-white">
                      <th className="py-2 px-4 border">SNo</th>
                      <th className="py-2 px-4 border">Name</th>
                      <th className="py-2 px-4 border">Designation</th>
                      <th className="py-2 px-4 border">Contact</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="hover:bg-gray-50">
                      <td className="py-2 px-4 border">1</td>
                      <td className="py-2 px-4 border">Dr. P Lakshmi Narayana</td>
                      <td className="py-2 px-4 border">Faculty Associate</td>
                      <td className="py-2 px-4 border">pln.eco@aknu.edu.in</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="py-2 px-4 border">2</td>
                      <td className="py-2 px-4 border">Dr. D Sridhar</td>
                      <td className="py-2 px-4 border">Academic coordinator/Associate</td>
                      <td className="py-2 px-4 border">sridhar.aqua@aknu.edu.in</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="py-2 px-4 border">3</td>
                      <td className="py-2 px-4 border">Mr. B Krishna</td>
                      <td className="py-2 px-4 border">Academic coordinator/Associate</td>
                      <td className="py-2 px-4 border">krishna.ece@aknu.edu.in</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          <>
            <h2 className="text-3xl font-bold mb-4" style={{ color: "#007367" }}>
              {activeSubSection || activeMenu}
            </h2>
            {content && content.length > 15 && !showAllContent ? (
              <>
                <ul className="space-y-2">
                  {content.slice(0, 15).map((item, index) => (
                    <li key={index}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 hover:underline"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <button
                  className="mt-4 px-4 py-2 bg-teal-800 text-white rounded hover:bg-teal-900 transition"
                  onClick={() => setShowAllContent(true)}
                >
                  Show More
                </button>
              </>
            ) : content && content.length > 0 ? (
              <ul className="space-y-2">
                {content.map((item, index) => (
                  <li key={index}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 hover:underline"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No content available.</p>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AcadamicAffairs;