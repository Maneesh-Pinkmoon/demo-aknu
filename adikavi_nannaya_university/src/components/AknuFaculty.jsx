import React, { useState } from "react";
import { subDepartsWithFullData } from "../siteData/departmentsData";
import { BackButton } from "./BackButton";

export default function AknuFaculty() {
  const [openProfile, setOpenProfile] = useState(null);

  const handleProfileClick = (faculty) => {
    setOpenProfile(faculty);
  };

  const handleCloseProfile = () => {
    setOpenProfile(null);
  };

  // Combine all faculty data into a single array with department info
  const allFaculty = subDepartsWithFullData.flatMap((dept) =>
    dept.faculty.map((faculty) => ({
      ...faculty,
      department: dept.name,
    }))
  );

  // Drag-and-scroll handlers
  const handleDragStart = (e) => {
    e.currentTarget.style.cursor = "grabbing";
    e.currentTarget.dataset.dragging = true;
    e.currentTarget.dataset.scrollStart = e.currentTarget.scrollLeft;
    e.currentTarget.dataset.mouseStart = e.clientX;
  };

  const handleDragMove = (e) => {
    const container = e.currentTarget;
    if (container.dataset.dragging === "true") {
      const scrollDelta =
        parseInt(container.dataset.mouseStart, 10) - e.clientX;
      container.scrollLeft =
        parseInt(container.dataset.scrollStart, 10) + scrollDelta;
    }
  };

  const handleDragEnd = (e) => {
    e.currentTarget.style.cursor = "grab";
    e.currentTarget.dataset.dragging = false;
  };

  return (
    <div>
      <div className="w-full p-16 pt-10">
        <BackButton className="mb-8" />
        <h2 className="text-3xl font-bold text-teal-800 mb-4">Our Faculty</h2>
        <p className="text-gray-700 mb-6 text-[16px]">
          Our faculty members are a distinguished team of academicians, industry
          experts, and dedicated professionals committed to delivering
          high-quality education and hands-on training. Each faculty member
          brings a unique combination of academic knowledge and practical
          experience, ensuring students receive a balanced and career-oriented
          learning environment.
        </p>
        <h4 className="text-3xl font-bold text-teal-800 mb-4">
          Key Hightlights
        </h4>
        <ul className="ml-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-2 mt-2">
          <li className="flex items-center text-gray-700 mb-1">
            <span className="inline-block w-2 h-2 rounded-full bg-teal-600 mr-3"></span>
            <span className="font-semibold text-[16px]">Highly Qualified</span>
          </li>
          <li className="flex items-center text-gray-700 mb-1">
            <span className="inline-block w-2 h-2 rounded-full bg-teal-600 mr-3"></span>
            <span className="font-semibold text-[16px]">
              Experienced Educators
            </span>
          </li>
          <li className="flex items-center text-gray-700 mb-1">
            <span className="inline-block w-2 h-2 rounded-full bg-teal-600 mr-3"></span>
            <span className="font-semibold text-[16px]">Industry Exposure</span>
          </li>
          <li className="flex items-center text-gray-700 mb-1">
            <span className="inline-block w-2 h-2 rounded-full bg-teal-600 mr-3"></span>
            <span className="font-semibold text-[16px]">
              Research & Innovation
            </span>
          </li>
          <li className="flex items-center text-gray-700 mb-1">
            <span className="inline-block w-2 h-2 rounded-full bg-teal-600 mr-3"></span>
            <span className="font-semibold text-[16px]">Student-Centric</span>
          </li>
          <li className="flex items-center text-gray-700 mb-1">
            <span className="inline-block w-2 h-2 rounded-full bg-teal-600 mr-3"></span>
            <span className="font-semibold text-[16px]">
              Mentorship & Guidance
            </span>
          </li>
        </ul>
        <div
          className="overflow-x-auto mt-4  p-4  shadow-sm  mb-5"
          onMouseDown={handleDragStart}
          onMouseMove={handleDragMove}
          onMouseUp={handleDragEnd}
          onMouseLeave={handleDragEnd}
        >
          <table className="min-w-full text-left border border-[#ccc]">
            <thead className="bg-teal-700 text-white">
              <tr>
                <th className="px-4 py-2">S.No</th>
                <th className="px-4 py-2">Staff Member</th>
                <th className="px-4 py-2">Designation</th>
                <th className="px-4 py-2">Department</th>
                <th className="px-4 py-2">Email</th>
                <th className="px-4 py-2">Phone Number</th>
                <th className="px-4 py-2">Photo</th>
                <th className="px-4 py-2">Profile</th>
              </tr>
            </thead>
            <tbody>
              {allFaculty.map((faculty, idx) => (
                <tr
                  key={faculty.email || faculty.name}
                  className="border-t border-[#ccc]"
                >
                  <td className="px-4 py-2">{idx + 1}</td>
                  <td className="px-4 py-2">{faculty.name}</td>
                  <td className="px-4 py-2">{faculty.designation}</td>
                  <td className="px-4 py-2">{faculty.department}</td>
                  <td className="px-4 py-2">{faculty.email}</td>
                  <td className="px-4 py-2">{faculty.phone}</td>

                  <td className="px-4 py-2">
                    <img
                      src={faculty.img}
                      alt={faculty.name}
                      className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded-full"
                    />
                  </td>
                  <td className="px-4 py-2">
                    <button
                      className="text-blue-600 underline hover:text-blue-800"
                      onClick={() => handleProfileClick(faculty)}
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
      </div>
      {/* Modal for faculty profile */}
      {openProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="fixed inset-0 bg-white/30 backdrop-blur-md transition-all duration-200"
            onClick={handleCloseProfile}
          />
          <div className="relative bg-white rounded-lg shadow-lg p-4 sm:p-8 w-[90vw] sm:w-[700px] mx-auto z-10 flex flex-col items-center max-h-[90vh] overflow-y-auto">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-800 text-3xl font-bold"
              onClick={handleCloseProfile}
              aria-label="Close"
              type="button"
            >
              ×
            </button>
            <div className="text-xl sm:text-3xl font-bold text-teal-700 mb-4">
              Profile
            </div>
            <img
              src={openProfile.img}
              alt={openProfile.name}
              className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-full border-4 border-teal-700 mb-4"
            />
            <div className="text-lg sm:text-xl font-bold text-teal-700 mb-1">
              {openProfile.name}
            </div>
            <div className="text-sm sm:text-base text-gray-700 mb-1">
              {openProfile.designation}
            </div>
            <div className="text-sm sm:text-base text-gray-700 mb-1">
              {openProfile.email}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
