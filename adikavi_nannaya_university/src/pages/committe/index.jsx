import React, { useState } from "react";
import UGCCell from "./UgcCell";
import EqualOpportunityCell from "../../components/home/EqualOpportunityCell";
import STCell from "../../components/home/STCell";
import WomenCell from "../WomenCell";

const CommitteeCell = () => {
  const [activeCommittee, setActiveCommittee] = useState("ugc");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const committees = [
    { id: "ugc", name: "UGC", component: <UGCCell /> },
    {
      id: "equal-opportunity-cell",
      name: "Equal Opportunity Cell",
      component: <EqualOpportunityCell />,
    },
    { id: "sc-st-cell", name: "SC/ST Cell", component: <STCell /> },
    { id: "women-cell", name: "Women Cell", component: <WomenCell /> },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="bg-teal-900 text-white p-4 flex justify-between items-center md:hidden">
        <h1 className="text-xl font-bold">Committee Cell</h1>
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`${isSidebarOpen ? "block" : "hidden"} md:block w-full md:w-64 bg-teal-900 text-white flex-shrink-0`}
      >
        <div className="p-4 border-b border-teal-800 hidden md:block">
          <h1 className="text-xl font-bold">Committee Cell</h1>
          <p className="text-sm text-teal-200">Management Dashboard</p>
        </div>
        <nav className="p-2">
          <ul>
            {committees.map((committee) => (
              <li key={committee.id} className="mb-1">
                <button
                  onClick={() => {
                    setActiveCommittee(committee.id);
                    setIsSidebarOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-md transition-colors ${
                    activeCommittee === committee.id
                      ? "bg-teal-700 text-white font-semibold"
                      : "text-teal-200 hover:bg-teal-800 hover:text-white"
                  }`}
                >
                  {committee.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="absolute bottom-0 w-64 p-4 border-t border-teal-800 hidden md:block">
          <p className="text-xs text-teal-300">© 2023 Committee Cell</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-4 md:p-8">
        {/* <div className="mb-6">
          <h1 className="text-2xl font-bold text-teal-900">
            {committees.find(c => c.id === activeCommittee)?.name} Committee
          </h1>
          <p className="text-teal-700">Detailed information and management tools</p>
        </div> */}

        <div>{committees.find((c) => c.id === activeCommittee)?.component}</div>
      </div>

      {/* Overlay for mobile when sidebar is open */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default CommitteeCell;
