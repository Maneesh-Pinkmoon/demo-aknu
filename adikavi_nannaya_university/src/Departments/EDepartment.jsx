import React, { useState } from "react";
import { subDepartsWithFullData } from "../siteData/edepartmentsData";
import { artsANDScience, edubulding, venkateswaraRao } from "../assets";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { AiOutlineFilePdf } from "react-icons/ai";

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

export default function EDepartment() {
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
        <h2 className="text-3xl sm:text-3xl font-bold text-teal-800  mb-6 mt-12">
          About the College of Engineering
        </h2>
        <p className=" text-[#303630] mt-4 text-justify text-[16px]">
          University College of Engineering, Adikavi Nannaya University,
          Rajahmahendravaram was established with a goal to serve the academic
          needs of the students in the frontiers of Technical Education. The
          College of Engineering since its inception is on the rapid path of
          progress and expansion. The College aspires to achieve holistic
          development of the student through latest techniques and methods of
          teaching. The College offers UG, PG and PhD programs in various
          streams of Engineering. The UG and PG courses are interdisciplinary in
          nature thereby enhancing the employment and research opportunities for
          the students. The courseware for B.Tech and MCA is designed in CBCS
          pattern wherein the student is given freedom to choose his subjects of
          interest. The courses are framed keeping in mind the dynamic needs of
          the industry. Prioritisation is given to hands-on experience and
          practical knowledge of the subjects to ensure smooth transition from
          education to job for the students. University College of Engineering
          is a promising gateway to knowledge, growth and opportunity.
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
            To emerge as a leading institute in research and technological
            innovations across disciplines of engineering for progress of the
            nation.
          </p>
        )}
        {activeTab === "mission" && (
          <p>
            To ignite passion for engineering through nurturing the novelty of
            thought with the objective of creating technically competent,
            skilled and socially responsible engineers.
          </p>
        )}
      </div>
      <h2 className="text-3xl sm:text-3xl font-bold text-teal-800  w-[95vw] px-12 max-w-[95vw] px-12 mx-auto text-left text-green-800 mb-6 mt-12">
        Principal
      </h2>
      <div className="flex flex-col md:flex-row ml-4  mt-6 w-[95vw] px-12 max-w-[95vw] px-12 mx-auto min-h-[260px] mx-auto ">
        <div className="bg-teal-700 flex flex-col items-center justify-start pt-10 pb-2 px-16">
          <img
            src={venkateswaraRao}
            alt="Dr. P Venkateswara Rao"
            className="w-[230px] h-[210px] object-cover bg-transparent  mb-4 "
          />
          <div className="text-white font-bold text-base mt-4 mb-1 text-left w-[90%]">
            Dr. P Venkateswara Rao
          </div>
          <div className="text-white text-[16px] text-left w-[90%] mt-2.5">
            Principal{" "}
          </div>
          {/* <div className="text-white text-[16px]  text-left w-[90%]">
            7093008482
          </div> */}
          <div className="text-white text-[16px] text-left w-[90%]">
            principal.ucoe@aknu.edu.in
          </div>
        </div>

        <div className="bg-[#f4e4c9]  px-10 flex flex-col justify-center pr-16">
          <div className="text-[#374151] text-[16px] text-justify leading-6">
            University College of Engineering was established with the goal to
            create engineers with innovative spirit to contribute to the
            national development. The College has from its nascent stages
            emerged as a promising institute for technological education for the
            student community of the region. The College has also attained
            approval from AICTE for its programs ensuring that more academic
            opportunities can be offered to the students. The College has taken
            up various initiatives that are aimed at making the learning
            experience more holistic. Over the years, the College has initiated
            ways to forge a strong ecosystem of academia and industry through
            collaborations, extensions and internships ensuring that the
            students transits smoothly into their desired job.
          </div>
        </div>
      </div>
      {/* Quick Links Section: Information Brochure & AICTE */}
      <div className="w-full flex flex-wrap gap-6 justify-center my-10">
        {/* Information Brochure Card */}
        <a
          href="https://www.aknu.edu.in/UCE/links/UCE%20BROCHURE%202021.pdf" // Update this URL as needed
          target="_blank"
          rel="noopener noreferrer"
          className="block w-72 rounded-xl shadow-lg bg-white transition-colors duration-200 p-6 text-teal-700 text-center cursor-pointer group"
          style={{ textDecoration: "none" }}
        >
          <div className="text-3xl mb-2">📘</div>
          <div className="text-xl font-bold mb-1">Information Brochure</div>
          <div className="text-sm mb-4 opacity-80">
            Download the latest college information brochure.
          </div>
          <div className="inline-block px-4 py-2 rounded bg-white text-teal-700 font-semibold group-hover:bg-teal-50 transition">
            View Brochure
          </div>
        </a>
        {/* AICTE Card */}
        <a
          href="https://www.aicte-india.org/" // Update this URL as needed
          target="_blank"
          rel="noopener noreferrer"
          className="block w-72 rounded-xl shadow-lg bg-white  transition-colors duration-200 p-6  border-teal-700  text-teal-700 text-center cursor-pointer group"
          style={{ textDecoration: "none" }}
        >
          <div className="text-3xl mb-2">🏛️</div>
          <div className="text-xl font-bold mb-1">AICTE</div>
          <div className="text-sm mb-4 opacity-80">
            Visit the official AICTE website for more details.
          </div>
          <div className="inline-block px-4 py-2 rounded bg-white text-teal-700 font-semibold border-teal-700 transition">
            Go to AICTE
          </div>
        </a>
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
                    <div className="text-white font-bold text-base mt-4 mb-1 text-left w-[90%] flex items-center gap-2">
                      {dept.profile.name}
                      {/* {dept.profile.qualifications && (
                        <span className="text-[10px] font-normal text-white/80 ml-2">
                          {dept.profile.qualifications}
                        </span>
                      )} */}
                    </div>
                    {dept.profile.qualifications && (
                      <div className="text-white font-bold text-base mb-1 text-left w-[90%] flex items-center gap-2">
                        <span className="text-[10px] font-normal text-white/80">
                          {dept.profile.qualifications}
                        </span>
                      </div>
                    )}
                    <div className="text-white text-sm mb-1 text-left w-[90%]">
                      {dept.profile.designation}
                    </div>
                    {/* <div className="text-white text-sm mb-1 text-left w-[90%]">
                      {dept.profile.phone}
                    </div> */}
                    <div className="text-white text-sm text-left w-[90%]">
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
                    "Placements",
                    "Department Activities",
                    "Infrastructure",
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
                                <th className="px-4 py-2">
                                  Name of the Program
                                </th>
                                {dept?.programsOffered &&
                                dept?.programsOffered[0].year ? (
                                  <th className="px-4 py-2">Year</th>
                                ) : null}
                                <th className="px-4 py-2">Syllabus</th>
                                <th className="px-4 py-2">Intake</th>
                              </tr>
                            </thead>
                            <tbody>
                              {dept?.programsOffered?.map((p_ele, idx) => (
                                <tr key={idx} className="border border-[#ccc]">
                                  <td className="px-4 py-2">{p_ele.sno}</td>
                                  <td className="px-4 py-2 w-50% max-w-[100px]">
                                    {p_ele?.name}
                                  </td>
                                  {p_ele && p_ele?.year ? (
                                    <td className="px-4 py-2">{p_ele?.year}</td>
                                  ) : null}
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

                      {section === "Placements" && (
                        <div className="flex flex items-center gap-6 py-6">
                          {/* Recruiters Images Section */}
                          <div className="flex flex-col items-center gap-4 w-full">
                            {dept.placements?.img1?.ourrecruters && (
                              <img
                                src={dept.placements.img1.ourrecruters}
                                alt="Our Recruiters"
                                className="w-full max-w-[400px] object-contain rounded shadow"
                              />
                            )}

                            {dept.placements?.img2 && (
                              <img
                                src={dept.placements.img2}
                                alt="Placements"
                                className="w-full max-w-[400px] object-contain rounded shadow"
                              />
                            )}
                          </div>

                          {/* Placement Reports Section */}
                          {dept.placements?.report?.length > 0 ? (
                            <div className="w-full max-w-[500px] bg-white p-4 rounded-lg shadow">
                              <h3 className="font-semibold text-teal-700 mb-3 text-lg flex items-center gap-2">
                                <AiOutlineFilePdf
                                  className="text-red-600"
                                  size={24}
                                />
                                Placement Reports
                              </h3>
                              <ul className="space-y-3">
                                {dept.placements.report.map((r, i) => (
                                  <li
                                    key={i}
                                    className="flex items-start gap-2"
                                  >
                                    <AiOutlineFilePdf
                                      className="text-red-600 mt-0.5 flex-shrink-0"
                                      size={20}
                                    />
                                    <a
                                      href={r.link}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-blue-700 hover:text-blue-900 transition-colors underline hover:underline-offset-2"
                                    >
                                      {r.title}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ) : (
                            !dept.placements?.img1 &&
                            !dept.placements?.img2 && (
                              <div className="text-gray-500 bg-white p-4 rounded-lg shadow text-center w-full max-w-md">
                                No placement data available
                              </div>
                            )
                          )}
                        </div>
                      )}

                      {section === "Department Activities" && (
                        <div className="w-full  max-w-full bg-white p-4 rounded-lg mx-auto">
                          <h3 className="font-semibold text-teal-700 mb-3 text-lg flex  gap-2">
                            <AiOutlineFilePdf
                              className="text-red-600"
                              size={24}
                            />
                            Department Activities
                          </h3>
                          {dept.DepartmentActivities &&
                          dept.DepartmentActivities.length > 0 ? (
                            <ul className="space-y-3">
                              {dept.DepartmentActivities.map((activity, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <AiOutlineFilePdf
                                    className="text-red-600 mt-0.5 flex-shrink-0"
                                    size={20}
                                  />
                                  <a
                                    href={activity.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-700 hover:text-blue-900 transition-colors underline hover:underline-offset-2"
                                  >
                                    {activity.title}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <div className="text-gray-500">
                              No department activities available.
                            </div>
                          )}
                        </div>
                      )}

                      {section === "Infrastructure" && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4">
                          {dept.Infrastructur?.map((img, i) => (
                            <div
                              key={i}
                              className="flex flex-col items-center bg-white rounded shadow p-4"
                            >
                              <img
                                src={img.img}
                                alt={`Infrastructure ${i + 1}`}
                                className="w-full max-w-[300px] object-cover rounded mb-2"
                              />
                              <div className="text-sm text-teal-700 mt-2 font-medium">
                                Infrastructure Image {i + 1}
                              </div>
                            </div>
                          ))}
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
