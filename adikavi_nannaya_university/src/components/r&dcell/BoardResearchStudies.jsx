import React from "react";
import { BackButton } from "../BackButton";

const BoardResearchStudies = () => {
  // PDF links data
  const pdfLinks = [
    {
      title:
        "17-03-2023 ANUR - Dean, R&D - Constitution of BRS members - Orders - issued",
      url: "https://aknu.edu.in/Research/links/Board%20of%20Research%20Studies%20committee%2021-03-2023.pdf",
      isNew: true,
    },
    {
      title: "BRS Guidelines",
      url: "https://aknu.edu.in/Research/links/BRS_Guidelines.pdf",
      isNew: false,
    },
    {
      title: "Research Admission Guidelines",
      url: "https://aknu.edu.in/Research/links/Research_Admission_Guidelines.pdf",
      isNew: false,
    },
  ];

  // Handle PDF link click
  const handlePdfClick = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <BackButton />
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Content */}
        <div className="lg:w-3/4">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-3xl font-bold text-center text-teal-700 mb-6">
              Board of Research Studies
            </h2>

            {/* PDF Link with new indicator */}
            <div
              className="mb-6 p-4 border border-teal-700 rounded-lg bg-white bg-opacity-10 hover:bg-opacity-20 transition-colors cursor-pointer"
              onClick={() => handlePdfClick(pdfLinks[0].url)}
            >
              <div className="flex items-center ">
                <span className="text-teal-700 font-medium flex-grow">
                  {pdfLinks[0].title}
                </span>
                {pdfLinks[0].isNew && (
                  <span className="ml-2">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                    </span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:w-1/4">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-teal-700 mb-4">
              Research Documents
            </h3>
            <div className="space-y-3">
              {pdfLinks.slice(1).map((link, index) => (
                <div
                  key={index}
                  className="p-3 rounded-md hover:bg-blue-50 hover:border-blue-200 transition-colors cursor-pointer"
                  onClick={() => handlePdfClick(link.url)}
                >
                  <p className="text-teal-700 hover:text-teal-700">
                    {link.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoardResearchStudies;
