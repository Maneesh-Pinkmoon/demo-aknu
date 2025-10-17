import React, { useState } from "react";
// import { subDepartsWithFullData } from "../siteData/STdepartmentsData";
import { artsANDScience, K_Ramaneswari, satyanarayana, satyanarayana26, satyanarayanas } from "../assets";

import {
  hodUdhay,
  edubulding,
  ramakrishna,
  elishababu,
  subbaraos,
  gopalakrishna,
  sujatha,
  varahaladora,
  jrm,
  sambasivarao,
  rajarajeswari,
  kbsn,
  ramagopal,
  phanindra,
  subrahmanyam,
  narayanamurthy,
  solomandevanand,
} from "../assets";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AiOutlineFilePdf } from "react-icons/ai";

const departments = [
  {
    title: "EDUCATION",
    image:
      "https://plus.unsplash.com/premium_photo-1681426558755-71090cebadff?q=80&w=1470&auto=format&fit=crop",
    programs: 10,
  },
  {
    title: "PHYSICAL EDUCATION",
    image:
      "https://plus.unsplash.com/premium_photo-1681426558755-71090cebadff?q=80&w=1470&auto=format&fit=crop",
    programs: 10,
  },
];

const subDepartsWithFullData = [
  {
    name: "Education",
    profile: {
      img: ramakrishna,
      name: "Dr. V.Ramakrishna",
      designation: "Course Co-ordinator",
      phone: "9912282676",
      email: "edu.uced@aknu.edu.in",
      qualifications: "MA(Eco), MSc(Psy),M.Ed,M.Phil(Edn)",
    },
    about:
      "One of the most respectful professions chosen by the Graduates globally is Teaching Profession where they are responsible for catering knowledge among students and young learners in a strategic manner. It is teachers who alone can contribute and build a healthy academic system for a nation to grow.In order to become a teacher by profession, one has to qualify the graduation degree followed by a mandatory course called Bachelor of Education (B.Ed). B.Ed course is usually spanned for two years, split into four semesters which makes thea graduate eligible for getting employed as a teacher.The primary aim to take up a B.Ed course is, to learn the art of teaching. To transform knowledge from one individual teacher to a class of students is not easy. Hence, in the B.Ed course, would be teachers are taught how to gain attention from students so that they actively participate and learn in class and various Teaching Skills would be inculcated. The College of Education was established in the year 2014 with one well experienced Principal and 8 (Eight) senior faculty members who had vast experiences in Teacher Education.",
    vision: `The College of Education seeks to graduate educators who inspire students, understand the significance of cultural diversity, and be agents of social transformation towards equity and excellence.`,
    mission: [
      "College of Education is committed to prepare students as lifelong learners.",
      "Create and promote learning environments that are informed by an understanding of the context of culture, power, history, community and knowledge production",
      "Implement the pedagogical and content skills, knowledge and dispositions that prepare all students for 21st-century realities",
      "According to NEP-2020, educationally- sound, multidisciplinary, and integrated Teacher Education programmes to be made available by the end of 2023.",
    ],
    programsOffered: [
      {
        sno: 1,
        name: "B.Ed",
        syllabus: "https://www.aknu.edu.in/UCEDU/Syllabus/B.Ed.pdf",
        intake: 50,
      },
    ],
    faculty: [
      {
        name: "Prof. K Subba Rao",
        designation: "Professor & Principal",
        email: "ksr.edu@aknu.edu.in",
        img: subbaraos, // Replace with actual image path if available
        profileLink: "Profile", // Replace with actual profile link if available
      },
      {
        name: "Dr. R Sambasiva Rao",
        designation: "Assistant Professor (Ad-hoc)",
        email: "rssr.edu@aknu.edu.in",
        img: sambasivarao, // Replace with actual image path if available
        profileLink: "Profile",
      },
      {
        name: "Dr. M Gopala Krishna",
        designation: "Assistant Professor (Ad-hoc)",
        email: "mgk.edu@aknu.edu.in",
        img: gopalakrishna,
        profileLink: "Profile",
      },
      {
        name: "Dr. G Elisha Babu",
        designation: "Assistant Professor (Ad-hoc)",
        email: "elisha.edu@aknu.edu.in",
        img: elishababu,
        profileLink: "Profile",
      },
      {
        name: "Dr. V Ramakrishna",
        designation: "Assistant Professor (Ad-hoc)",
        email: "vrk.edu@aknu.edu.in",
        img: ramakrishna,
        profileLink: "Profile",
      },
      {
        name: "Dr. J Rajamani",
        designation: "Assistant Professor (Ad-hoc)",
        email: "rajamani.edu@aknu.edu.in",
        img: jrm,
        profileLink: "Profile",
      },
      {
        name: "Dr. N Sujatha",
        designation: "Assistant Professor (Ad-hoc)",
        email: "sujatha.edu@aknu.edu.in",
        img: sujatha,
        profileLink: "Profile",
      },
      {
        name: "Dr. R S Varahala Dora",
        designation: "Assistant Professor (Ad-hoc)",
        email: "dora.edu@aknu.edu.in",
        img: varahaladora,
        profileLink: "Profile",
      },
      {
        name: "Smt. K S Raja Rajeswari Devi",
        designation: "Assistant Professor (Ad-hoc)",
        email: "devi.edu@aknu.edu.in",
        img: rajarajeswari,
        profileLink: "Profile",
      },
    ],
  },

//   {
//     name: "Physical Education",
//     profile: {
//       img: phanindra,
//       name: "Dr. VVMU Phaneendra",
//       designation: "Course Co-ordinator",
//       phone: "8297936888",
//       email: "phyedu.uced@aknu.edu.in",
//       qualifications: "M.A., Ph.D., UGC-NET",
//     },
//     about: `M.P.Ed course was established in the year 2017 because of great support and interest on Physical Education course by the present Vice-Chancellor Prof. MurruMutyalu Naidugaru. Under the Leadership of Dr.K.Subbarao, Principal, University College of Education, experienced faculty members are working for the course.

// M.P.Ed. course focuses on Physical Education discipline. The course deals with subjects such as – sports science, sports medicine, sports psychology, exercise physiology, communication skills and practical training etc.`,
//     vision: `To explore the abilities and enhance the physical fitness components of the students for healthful living and sports performance.`,
//     mission: [
//       "  To offer courses in Physical Education so that it will enable the students to have a better understanding of their Health and Fitness. To safeguard and promote the physical fitness and traditional culture, values and professionalism. To develop state of the infrastructure to facilitate high quality student centric physical education.",
//     ],
//     programsOffered: [
//       {
//         sno: 1,
//         name: "M.P.Ed",
//         syllabus: "https://www.aknu.edu.in/UCEDU/Syllabus/M.P.Ed.pdf",
//         intake: 40,
//       },
//     ],
//     faculty: [
//       {
//         name: "Dr. VVMU Phaneendra",
//         designation: "Assistant Professor (Ad-hoc)",
//         email: "phaneendra.phyedu@aknu.edu.in",
//         img: phanindra, // Replace with actual image path if available
//         profileLink: "Profile", // Replace with actual profile link if available
//       },
//       {
//         name: "Dr. K Bala Satyanarayana",
//         designation: "Assistant Professor (Ad-hoc)",
//         email: "kbs.phyedu@aknu.edu.in",
//         img: kbsn,

//         profileLink: "Profile",
//       },
//       {
//         name: "Dr. B Rama Gopal",
//         designation: "Assistant Director (Ad-hoc)",
//         email: "brg.phyedu@aknu.edu.in",
//         img: ramagopal,
//         profileLink: "Profile",
//       },
//       {
//         name: "Mr. V Soloman Devanand",
//         designation: "Coach (Ad-hoc)",
//         email: "vsd.phyedu@aknu.edu.in",
//         img: solomandevanand,
//         profileLink: "Profile",
//       },
//       {
//         name: "Dr. MVSS Narayanamurthy",
//         designation: "Coach (Ad-hoc)",
//         email: "mvssnm.phyedu@aknu.edu.in",
//         img: narayanamurthy,
//         profileLink: "Profile",
//       },
//       {
//         name: "Mr. Ch. V Subrahmanyam",
//         designation: "Coach (Ad-hoc)",
//         email: "chvs.phyedu@aknu.edu.in",
//         img: subrahmanyam, // Corrected the image name (it was mistakenly a duplicate in your input)
//         profileLink: "Profile",
//       },
//     ],
//   },
];

function InnerDropdown({ title, isOpen, onClick, children }) {
  return (
    <div className="w-full my-2">
      <button
        className="w-full text-left py-3 px-4 bg-[#f5f5f5] border border-[#ddd] text-teal-700 font-semibold text-base"
        onClick={onClick}
        type="button"
      >
        {title}
        <span className="float-right font-bold">{isOpen ? "-" : "+"}</span>
      </button>
      {isOpen && (
        <div className="p-4 border border-t-0 border-[#ddd] bg-white">
          {children}
        </div>
      )}
    </div>
  );
}

export default function EduDepartment() {
  const navigate = useNavigate();
  const [openDept, setOpenDept] = useState(null);
  const [innerOpen, setInnerOpen] = useState({});
  const [openProfile, setOpenProfile] = useState(null); // Track open faculty profile
  const [activeTab, setActiveTab] = useState("vision");
  const handleInnerDropdown = (deptIdx, sectionIdx) => {
    setInnerOpen((prev) => ({
      ...prev,
      [deptIdx]: prev[deptIdx] === sectionIdx ? null : sectionIdx,
    }));
  };

  const handleProfileClick = (faculty) => {
    setOpenProfile(faculty);
  };

  const handleCloseProfile = () => {
    setOpenProfile(null);
  };

  return (
    <div>
      <div className="relative w-full h-[80vh] overflow-hidden">
        <img
          src={edubulding}
          alt="Arts College"
          className="object-cover w-full h-full"
        />

        {/* <div className="absolute top-0 left-0 w-full h-full bg-opacity-50 flex items-center justify-center">
          <blockquote className="text-white text-xl md:text-3xl lg:text-3xl font-semibold text-center max-w-3xl px-4">
            "Education is the passport to the future, for tomorrow belongs to
            those who prepare for it today."
          </blockquote>
        </div> */}
      </div>

      <div className="w-[95vw] px-12 max-w-[95vw] mx-auto mt-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-teal-700 hover:text-[#005f53] font-semibold text-base mb-2"
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          Back
        </button>
      </div>
     

      <div className="w-[95vw] px-12 max-w-[95vw] mx-auto mt-8 mb-2 text-teal-700 text-left">
        <h2 className="text-3xl sm:text-3xl font-bold text-teal-800 mb-6 mt-12">
          About the College of Education
        </h2>
        <p className=" text-[#303630] mt-4 text-justify text-[16px]">
          The University College of Education in Adikavi Nannaya University
          established in 2014 is recognized by the National Council for Teacher
          Education, Bangalore with an annual intake of 100 students. Now as per
          the new regulations of NCTE, annual intake is 50. The mode of
          admission is through the Education Common Entrance Test (APEDCET)
          conducted by government of Andhra Pradesh. This university college of
          education is focused on Teacher quality and the strength of educator’s
          leadership. The College of Education has established a good reputation
          for excellence and visionary thinking in its efforts to improve
          teaching and learning across the state of Andhra Pradesh, particularly
          within the context of importing conceptual knowledge. The faculty
          remains committed to addressing the educational, physical and
          Psychological needs of all learners across the life span, and to
          working closely with educators, leaders and policymakers in the field.
          The College of Education continues to improve education in our global
          society through a three-part mission: leadership, scholarship and
          service. Under the able guidance of the present Vice-Chancellor
          Prof.Murru Mutyalu Naidu garu, M.P.Ed course was established in the
          academic year 2017-18 in order to cater the needs of Physical
          Education very particularly the need of UG Physical Education
          Colleges. The faculty members were appointed as per NCTE norms.
          {/*  */}
          The College of Education is headed by Principal Prof. K Subba Rao and
          eight other faculty in different methodologies, majority of them are
          well experienced and also Ph.D degree holders. This University College
          strives for the Quality of Education in shaping young talented
          teachers under the stewardship of Prof. K Subba Rao who has 23 years
          of experience in the field of Education.
        </p>
      </div>
       <div className="flex flex-wrap gap-3 mx-17 sm:gap-4 border-b border-gray-200 mb-4">
        {["vision", "mission"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative text-base sm:text-xl font-medium pb-2 px-3 transition-colors duration-300
        ${
          activeTab === tab
            ? "text-[#004d40] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#004d40] after:transition-all after:duration-300"
            : "text-gray-400 hover:text-[#004d40]"
        }
      `}
            style={{ outline: "none" }}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>
      <div className="mx-18">
        {activeTab === "vision" && (
          <p>
            The College of Education seeks to produce educators who inspire
            students, understand the significance of cultural diversity, and be
            the agents of social transformation toward equity and excellence.
          </p>
        )}
        {activeTab === "mission" && (
          <ul className="list-disc pl-6">
            <li>
              {" "}
              The College of Education is committed to prepare students as
              lifelong educators who create and promote learning environments
              that are based on the understanding of culture, power, history,
              community and knowledge generation.{" "}
            </li>
            <li>
              Disseminate pedagogical knowledge and dispositions that prepare
              students for 21st-century realities.
            </li>
            <li>
              Develop educationally- sound, multidisciplinary teachers that
              contribute to the development of society and nation.
            </li>
          </ul>
        )}
      </div>
      <h2 className="text-3xl sm:text-3xl font-bold text-teal-800  w-[95vw] px-12 max-w-[95vw] px-12 mx-auto text-left text-green-800 mb-6 mt-12">
        Principal
      </h2>
      <div className="flex flex-col md:flex-row ml-4  mt-6 w-[95vw] px-12 max-w-[95vw] px-12 mx-auto min-h-[260px] mx-auto ">
        <div className="bg-teal-700 flex flex-col items-center justify-start pt-10 pb-2 px-6 sm:px-16 w-full md:w-auto">
          <img
            src={subbaraos}
            alt="Prof. K Subba Rao"
            className="w-[180px] h-[170px] sm:w-[230px] sm:h-[210px] object-cover bg-transparent mb-4 "
          />
          <div className="text-white font-bold text-base mt-4 mb-1 text-left w-[90%]">
            Prof. K Subba Rao
          </div>
          <div className="text-white text-[16px] text-left w-[90%] mt-2.5">
            Principal
          </div>
          {/* <div className="text-white text-[16px] text-left w-[90%]">
            +91 0883 2566059, 7093008473
          </div> */}
          <div className="text-white text-[16px] text-left w-[90%]">
            principal.uced@aknu.edu.in
          </div>
        </div>

        <div className="bg-[#f4e4c9] px-4 sm:px-10 flex flex-col justify-center pr-4 sm:pr-16 w-full">
          <div className="text-[#374151] text-[15px] sm:text-[16px] text-justify leading-6">
            Prof. KondruSubba Rao is a stalwartand a revolutionary visionary in
            the field of Teacher Education. He heads the University Colleges of
            Education as Principal, offering a platter of coursesin education
            ranging from diploma to masters level. He holds several prestigious
            portfolios like the Dean Faculty of Education, Chairman, Board of
            Studies in Education, Physical Education and also the Coordinator
            for Sports Board representing AdikaviNannaya University,
            Rajamahendravaram. Prof. Subba Rao holds several degrees in various
            disciplines proving to be a man of divergent capabilities. He has
            obtained his Ph.D. in Education from Andhra University and M.Phil.,
            from Madurai Kamraj University, Tamilnadu,.He studied M.Sc(Botany)
            from Bhopal University, M.A.(English) from Alagappa University,
            Tamil Nadu,M.Sc (Psychology) from M.S. University, Tamil Nadu
            andM.Ed from Andhra University, Visakhapatnam. His oratory skills
            along with wide range of interests, knowledge and skills make him an
            innovative teacher where he instills thoughts in his studentswhich
            he has been doing since the past 24 years.
          </div>
        </div>
      </div>

      <h2 className="text-3xl sm:text-3xl font-bold text-teal-800  px-12 max-w-[95vw] px-12 mx-auto text-left text-green-800 mb-6 mt-12">
        Departments
      </h2>
      <div className="w-[95vw] max-w-[95vw] mx-auto px-12">
        {subDepartsWithFullData.map((dept, idx) => (
          <div key={dept.name} className="mb-4 border border-[#ddd] shadow-sm">
            <button
              className="w-full text-left py-3 px-4 bg-teal-700 text-white font-semibold text-lg flex justify-between items-center"
              onClick={() => setOpenDept(openDept === idx ? null : idx)}
            >
              {dept.name}
              <span
                className={`transform transition-transform duration-300 ${
                  openDept === idx ? "rotate-180" : "rotate-0"
                }`}
              >
                ▼
              </span>
            </button>

            {openDept === idx && (
              <div className="flex flex-col w-full">
                <div className="flex flex-col md:flex-row w-full min-h-[260px]">
                  <div className="bg-teal-700 md:w-1/4 flex flex-col items-center justify-start pt-10 pb-2">
                    <img
                      src={dept.profile.img}
                      alt={dept.profile.name}
                      className="w-[210px] h-[210px] object-cover bg-white border-4 border-white mb-4 shadow-md"
                    />
                    <div className="text-white font-bold text-base mt-4 mb-1 text-left w-[90%]">
                      {dept.profile.name}
                    </div>
                    <div className="text-white text-sm mb-1 text-left w-[90%]">
                      {dept.profile.designation}
                    </div>
                    {/* <div className="text-white text-sm mb-1 text-left w-[90%]">
                      {dept.profile.phone}
                    </div> */}
                    <div className="text-white text-sm text-left w-[90%]">
                      {dept.profile.email}
                    </div>
                    <div className="text-white text-sm text-left w-[90%] mt-2.5">
                      {dept.profile.qualifications}
                    </div>
                  </div>

                  <div className="bg-white md:w-3/4 p-10 flex flex-col justify-center">
                    <div className="font-bold text-teal-700 text-lg mb-2.5">
                      About Department
                    </div>
                    <div className="text-[#374151] text-sm text-justify leading-6">
                      {dept.about}
                    </div>
                  </div>
                </div>

                <div className="w-full bg-white">
                  {[
                    ...(dept?.programsOffered?.length
                      ? ["Programs Offered"]
                      : []),
                    // "Vision",
                    // "Mission",
                    "Faculty",
                  ].map((section, i) => (
                    <InnerDropdown
                      key={section}
                      title={section}
                      isOpen={innerOpen[idx] === i}
                      onClick={() => handleInnerDropdown(idx, i)}
                    >
                      {section === "Programs Offered" ? (
                        <div className=" overflow-x-auto">
                          <table className="min-w-full text-left border border-[#ccc]">
                            <thead>
                              <tr className="bg-teal-700 text-white">
                                <th className="px-4 py-2">S.No</th>
                                <th className="px-4 py-2">Name</th>
                                <th className="px-4 py-2">Syllabus</th>
                                <th className="px-4 py-2">Intake</th>
                              </tr>
                            </thead>
                            <tbody>
                              {dept?.programsOffered?.map((p_ele, idx) => (
                                <tr key={idx} className="border border-[#ccc]">
                                  <td className="px-4 py-2">{p_ele.sno}</td>
                                  <td className="px-4 py-2 whitespace-nowrap">
                                    {p_ele?.name}
                                  </td>
                                  <td className="px-4 py-2 text-teal-800 pl-[20px]">
                                    {" "}
                                    {p_ele?.syllabus ? (
                                      p_ele?.syllabus?.title ? (
                                        <a href={p_ele?.syllabus?.link}>
                                          {p_ele?.syllabus?.title}
                                        </a>
                                      ) : (
                                        <a href={p_ele.syllabus}>
                                          <AiOutlineFilePdf size={30} />
                                        </a>
                                      )
                                    ) : (
                                      "--"
                                    )}
                                  </td>
                                  <td className="px-4 py-2">{p_ele.intake}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : null}
                      {section === "Vision" && <div>{dept.vision}</div>}
                      {section === "Mission" && (
                        <ul className="list-disc pl-2">
                          {dept.mission.map((m, mi) => (
                            <li key={mi}>{m}</li>
                          ))}
                        </ul>
                      )}
                      {section === "Faculty" && (
                        <div className="overflow-x-auto mt-4">
                          <table className="min-w-full text-left border border-[#ccc]">
                            <thead className="bg-teal-700 text-white">
                              <tr>
                                <th className="px-4 py-2">S.No</th>
                                <th className="px-4 py-2">Staff Member</th>
                                <th className="px-4 py-2">Designation</th>
                                <th className="px-4 py-2">Email</th>
                                <th className="px-4 py-2">Image</th>
                                <th className="px-4 py-2">Profile</th>
                              </tr>
                            </thead>
                            <tbody>
                              {dept.faculty.map((f, fi) => (
                                <tr
                                  key={f.email || f.name}
                                  className="border-t border-[#ccc]"
                                >
                                  <td className="px-4 py-2">{fi + 1}</td>
                                  <td className="px-4 py-2">{f.name}</td>
                                  <td className="px-4 py-2">{f.designation}</td>
                                  <td className="px-4 py-2">{f.email}</td>
                                  <td className="px-4 py-2">
                                    {f.img ? (
                                      <img
                                        src={f.img}
                                        alt={f.name}
                                        className="w-16 h-16 object-cover rounded"
                                      />
                                    ) : (
                                      <div className="w-16 h-16 bg-gray-300 rounded flex items-center justify-center text-gray-500 text-sm">
                                        No Image
                                      </div>
                                    )}
                                  </td>

                                  <td className="px-4 py-2">
                                    <button
                                      className="text-blue-600 underline hover:text-blue-800"
                                      onClick={() => handleProfileClick(f)}
                                      type="button"
                                    >
                                      Profile
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </InnerDropdown>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Modal for faculty profile */}
      {openProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="fixed inset-0 bg-white/30 backdrop-blur-md transition-all duration-200"
            onClick={handleCloseProfile}
          />
          <div className="relative bg-white rounded-lg shadow-lg p-8 w-[700px] mx-auto z-10 flex flex-col items-center max-h-[90vh] overflow-y-auto">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-3xl font-bold"
              onClick={handleCloseProfile}
              aria-label="Close"
              type="button"
            >
              ×
            </button>
            <div className="text-3xl font-bold text-teal-700 mb-4">Profile</div>
            <img
              src={openProfile.img}
              alt={openProfile.name}
              className="w-32 h-32 object-cover rounded-full border-4 border-teal-700 mb-4"
            />
            <div className="text-lg font-bold text-teal-700 mb-1">
              {openProfile.name}
            </div>
            <div className="text-base text-gray-700 mb-1">
              {openProfile.designation}
            </div>
            <div className="text-base text-gray-700 mb-1">
              {openProfile.email}
            </div>

            {openProfile.qualifications &&
              Array.isArray(openProfile.qualifications) && (
                <div className="w-full mt-3 mb-2">
                  <div className="font-semibold text-teal-700 mb-1">
                    Qualifications
                  </div>
                  <table className="min-w-full text-left border border-[#ccc] mb-2">
                    <thead className="bg-[#f5f5f5]">
                      <tr>
                        <th className="px-3 py-1 border">Degree</th>
                        <th className="px-3 py-1 border">Specialization</th>
                      </tr>
                    </thead>
                    <tbody>
                      {openProfile.qualifications.map((q, i) => (
                        <tr key={i}>
                          <td className="px-3 py-1 border">{q.label}</td>
                          <td className="px-3 py-1 border">{q.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

            {openProfile.experience && (
              <div className="w-full mb-2">
                <div className="font-semibold text-teal-700">Experience</div>
                <div className="text-gray-700 text-sm mb-1">
                  {openProfile.experience}
                </div>
              </div>
            )}

            {openProfile.publications && (
              <div className="w-full mb-2">
                <div className="font-semibold text-teal-700">
                  Publications & Projects
                </div>
                <div className="text-gray-700 text-sm mb-1">
                  {openProfile.publications}
                </div>
              </div>
            )}

            {openProfile.brief && Array.isArray(openProfile.brief) && (
              <div className="w-full mb-2">
                <div className="font-semibold text-teal-700">Brief</div>
                <ul className="list-disc pl-5 text-gray-700 text-sm">
                  {openProfile.brief.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
