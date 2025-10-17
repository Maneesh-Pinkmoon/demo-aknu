import React, { useEffect, useState } from "react";

import { artsANDScience, jyothirmai, jyothirmainew } from "../assets";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AiOutlineFilePdf } from "react-icons/ai";
import { subDepartsWithFullData } from "../siteData/departmentsData";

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

export default function CACDepartment() {
  const navigate = useNavigate();

  const [openDept, setOpenDept] = useState(null);
  const [innerOpen, setInnerOpen] = useState({});
  const [openProfile, setOpenProfile] = useState(null);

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
  useEffect(() => {
    if (openProfile) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }

    // Clean up when component unmounts
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [openProfile]);

  return (
    <div>
      <div className="relative w-full h-[50vh] overflow-hidden">
        <img
          src={artsANDScience}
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
          <ChevronLeft className="w-5 h-5 mr-1" /> {/* Or replace with ← */}
          Back
        </button>
      </div>

      <div className="w-[95vw] px-12 max-w-[95vw] mx-auto mt-8 mb-2 text-teal-700 text-left">
        <h2 className="text-3xl sm:text-3xl font-bold text-teal-800 mb-6 sm:mb-10">
          About the College of Arts and Commerce
        </h2>
        <p className=" text-[#303630] mt-4 text-justify text-[16px]">
          An integrated college of Arts, Science and Commerce was established in
          2006. Later College of Arts & Commerce was carved out of the same in
          the year 2012. The College has 6 departments organizing 11 courses
          covering disciplines like Management Studies, Humanities, social and
          Behavioral Sciences. Many faculty members of the Arts and Commerce
          College have made significant academic contributions both at the
          National and International levels.
        </p>
      </div>
      <h2 className="text-3xl sm:text-3xl font-bold text-teal-800  w-[95vw] px-12 max-w-[95vw] px-12 mx-auto text-left text-green-800 mb-6 mt-12">
        Principal
      </h2>
      <div className="flex flex-col md:flex-row ml-4  mt-6 w-[95vw] px-12 max-w-[95vw] px-12 mx-auto min-h-[260px] mx-auto ">
        <div className="bg-teal-700 flex flex-col items-center justify-start pt-10 pb-2 px-6 sm:px-16 w-full md:w-auto">
          <img
            src={jyothirmainew}
            alt="Prof. D Jyothirmai"
            className="w-[230px] h-[170px] sm:w-[230px] sm:h-[210px] object-cover bg-transparent mb-4 "
          />
          <div className="text-white font-bold text-base mt-4 mb-1 text-left w-[90%]">
            Prof. D Jyothirmai
          </div>
          <div className="text-white text-[16px] text-left w-[90%] mt-2.5">
            Principal(I/C)
          </div>
          {/* <div className="text-white text-[16px] text-left w-[90%]">
            +91 0883 2566017
          </div> */}
          <div
            className="text-white text-[16px] text-left w-[90%]"
            onCopy={(e) => e.preventDefault()}
            onCut={(e) => e.preventDefault()}
          >
            principal.ucac@aknu.edu.in
          </div>
        </div>

        <div className="bg-[#f4e4c9] px-4 sm:px-10 flex flex-col justify-center pr-4 sm:pr-16 w-full">
          <div className="text-[#374151] text-[15px] sm:text-[16px] text-justify leading-6">
            The University College of Arts and Commerce is committed to
            fostering creativity, critical thinking, and leadership among its
            students. Since its establishment, the college has grown into a
            vibrant center for academic excellence in the fields of arts,
            humanities, management, and social sciences. With a diverse range of
            programs and a dedicated faculty, the college provides a dynamic
            learning environment that encourages intellectual exploration and
            personal growth. Through innovative teaching methods, industry
            collaborations, and a focus on holistic development, students are
            equipped with the knowledge and skills needed to excel in their
            chosen careers. The college actively promotes cultural, academic,
            and professional opportunities, ensuring that graduates are
            well-prepared to contribute meaningfully to society and the global
            community.
          </div>
        </div>
      </div>

      <h2 className="text-3xl sm:text-3xl font-bold text-teal-800  w-[95vw] px-12 max-w-[95vw] px-12 mx-auto text-left text-green-800 mb-6 mt-12">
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
                    <div className="text-white text-sm text-left w-[90%] mt-2.5">
                      {dept.profile.qualifications}
                    </div>
                    <div className="text-white text-sm mb-1 text-left w-[90%]">
                      {dept.profile.designation}
                    </div>
                    {/* <div className="text-white text-sm mb-1 text-left w-[90%]">
                      {dept.profile.phone}
                    </div> */}
                    <div
                      className="text-white text-sm text-left w-[90%]"
                      onCopy={(e) => e.preventDefault()}
                    >
                      {dept.profile.email}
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
                        <div className="overflow-x-auto">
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
