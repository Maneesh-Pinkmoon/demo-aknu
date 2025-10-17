import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  data__circulars,
  data__jobs,
  data__results,
  data__tenders,
  examinations_Data,
  examination_Applications_data,
  examination_TimeTable_data,
  examination_jumbling_center,
} from "./Mock_Data";
import {
  BadgeCheck,
  Briefcase,
  FileText,
  Megaphone,
  ClipboardList,
  ScrollText,
} from "lucide-react";

const TabButton = ({ label, icon, active, onClick }) => {
  const colorClass = active
    ? "text-[#21605A] text-xl"
    : "text-gray-600 hover:text-[#21605A] text-xl";

  return (
    <button
      onClick={onClick}
      className={`text-xs sm:text-sm font-medium px-2 sm:px-4 py-2 border-b-2 flex flex-col sm:flex-row items-center gap-1 ${
        active ? "border-[#21605A]" : "border-transparent"
      }`}
    >
      <span className={`${colorClass}`}>{icon}</span>
      <span className={`${colorClass}`}>{label}</span>
    </button>
  );
};

const SidebarTab = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`block text-left px-3 sm:px-4 py-2 w-full text-xs sm:text-sm font-medium ${
      active
        ? "bg-[#21605A] text-white"
        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
    }`}
  >
    {label}
  </button>
);

function isExcelContentType(contentType) {
  if (!contentType) return false;

  const excelTypes = [
    "application/vnd.ms-excel", // .xls
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // .xlsx
    "application/vnd.ms-excel.sheet.macroEnabled.12", // .xlsm
    "application/vnd.openxmlformats-officedocument.spreadsheetml.template", // .xltx
  ];

  return excelTypes.includes(contentType.toLowerCase());
}

const NewsList = ({ resrc_name }) => {
  const [showAll, setShowAll] = useState(false);
  const [items, setItems] = useState([]);
  // useEffect(() => {
  //   (async () => {
  //     if (resrc_name) {
  //       const BACKEND_DOMAIN = import.meta.env.VITE_API_URL;
  //       // const GET_PATH = BACKEND_DOMAIN + "api/info/" + resrc_name + "/all";

  //       let GET_PATH;
  //       if (resrc_name === "results") {
  //         // 👇 Different API for "results"    const apiUrl = `${BASE_URL}/pdfUpload`;
  //         GET_PATH = `${BACKEND_DOMAIN}api/pdfUpload`;
  //       } else {
  //         GET_PATH = `${BACKEND_DOMAIN}api/info/${resrc_name}/all`;
  //       }
  //       console.log("GET_PATH", GET_PATH);
  //       const results = await axios.get(GET_PATH);
  //       console.log("___sdfads", results);
  //       if (results?.data?.length) {
  //         // Process the data to sort by date (newest first) and mark recent items
  //         const processedItems = results.data
  //           .map((ele) => ({
  //             date: ele.date.split("T")[0],
  //             title: ele.title,
  //             ...(resrc_name === "results"
  //               ? (isExcelContentType(ele?.file?.contentType) ? {url:"/results"}:  {
  //                   url: `${BACKEND_DOMAIN}api/pdfUpload/file/view/${ele._id}`, // ✅ use your file route
  //                 })
  //               : ele?.file
  //                 ? {
  //                     url: `${BACKEND_DOMAIN}api/info/${resrc_name}/file/view/${ele._id}`,
  //                   }
  //                 : {}),
  //             timestamp: new Date(ele.date).getTime(),
  //           }))
  //           .sort((a, b) => b.timestamp - a.timestamp);
  //         console.log("AAAAA", processedItems)
  //         setItems(processedItems);
  //       }
  //     }
  //   })();
  // }, [resrc_name]);

  useEffect(() => {
    (async () => {
      if (!resrc_name) return;

      const BACKEND_DOMAIN = import.meta.env.VITE_API_URL;
      let GET_PATH = `${BACKEND_DOMAIN}api/info/${resrc_name}/all`;
      let GET_PATH_2 = null;

      if (resrc_name === "results") {
        GET_PATH = `${BACKEND_DOMAIN}api/pdfUpload`;
        GET_PATH_2 = `${BACKEND_DOMAIN}api/results/all-batches`;
      }

      try {
        // 1️⃣ Try localStorage first
        const cached = localStorage.getItem(`items_${resrc_name}`);
        if (cached) {
          setItems(JSON.parse(cached));
          return;
        }

        // 2️⃣ Fetch APIs
        let results_2_data = [];
        if (GET_PATH_2) {
          const results_2 = await axios.get(GET_PATH_2);
          if (results_2?.data?.data?.length) {
            results_2_data = results_2.data.data.map((ele) => ({
              date: ele.resultDate.split("T")[0],
              title: ele.title,
              url: "/results",
              timestamp: new Date(ele.resultDate).getTime(),
            }));
          }
        }

        const results = await axios.get(GET_PATH);

        let processedItems = [];
        if (results?.data?.length) {
          processedItems = results.data.map((ele) => ({
            date: ele.date.split("T")[0],
            title: ele.title,
            ...(resrc_name === "results"
              ? isExcelContentType(ele?.file?.contentType)
                ? { url: "/results" }
                : { url: `${BACKEND_DOMAIN}api/pdfUpload/file/view/${ele._id}` }
              : ele?.file
                ? {
                    url: `${BACKEND_DOMAIN}api/info/${resrc_name}/file/view/${ele._id}`,
                  }
                : {}),
            timestamp: new Date(ele.date).getTime(),
          }));
        }

        // 3️⃣ Merge results if "results"
        const finalItems = [...processedItems, ...results_2_data].sort(
          (a, b) => b.timestamp - a.timestamp
        );

        console.log("FINAL PROCESSED ITEMS", finalItems);
        setItems(finalItems);

        // 4️⃣ Save to localStorage
        localStorage.setItem(`items_${resrc_name}`, JSON.stringify(finalItems));
      } catch (err) {
        console.error("Error fetching resource:", err);
      }
    })();
  }, [resrc_name]);

  // Calculate date 7 days ago
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const itemsToShow = showAll ? items : items.slice(0, 15);
  console.log("___itemsToShow", itemsToShow);
  return (
    <>
      <ul className="space-y-3 mt-4">
        {itemsToShow.map((item, idx) => {
          const itemDate = new Date(item.date);
          const isNew = itemDate >= sevenDaysAgo;
          console.log("_____item.url", item.url);
          return (
            <li key={idx} className="text-xs sm:text-sm">
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="text-[#21605A] hover:underline flex flex-col sm:flex-row gap-1 sm:gap-2 items-start sm:items-center"
              >
                <span className="whitespace-nowrap font-semibold">
                  {item.date} ::
                </span>
                <span className="flex-1 text-[16px]">
                  {item.title}
                  {isNew && (
                    <span className="ml-2 px-2 py-[2px] text-[10px] sm:text-xs font-semibold text-white bg-red-400 rounded-full animate-pulse shadow-md">
                      New
                    </span>
                  )}
                </span>
              </a>
            </li>
          );
        })}
      </ul>

      {items.length > 15 && !showAll && (
        <button
          onClick={() => setShowAll(true)}
          className="mt-4 px-4 py-2 bg-[#21605A] text-white hover:bg-[#1a4e48] mb-6 text-xs sm:text-sm"
        >
          Show More
        </button>
      )}
    </>
  );
};
import { useLocation } from "react-router-dom";

const getApiPath = () => {
  const BACKEND_DOMAIN = import.meta.env.VITE_API_URL;

  if (activeTab === "Results") {
    return `${BACKEND_DOMAIN}/api/results/all`; // Custom endpoint for Results
  }

  // Default structure for other tabs
  let endpoint = "";
  if (activeTab === "Circular") endpoint = "circular";
  if (activeTab === "Jobs") endpoint = "jobs";
  if (activeTab === "Tenders") endpoint = "tenders";
  if (activeTab === "Examination") {
    if (activeSubTab === "Notifications") endpoint = "exam_notifications";
    if (activeSubTab === "Applications") endpoint = "exam_applications";
    if (activeSubTab === "Time Table") endpoint = "exam_timetable";
    if (activeSubTab === "Jumbling Centres") endpoint = "exam_jumblingcenters";
    if (activeSubTab === "Circulars/Proceedings")
      endpoint = "curcular_proceedings";
  }

  return endpoint ? `${BACKEND_DOMAIN}/api/info/${endpoint}/all` : "";
};

export default function AKNUStyleTabs() {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("Examination");
  const [activeSubTab, setActiveSubTab] = useState("Notifications");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const tabs = [
    // { label: "Results", icon: ScrollText },
    { label: "Examination", icon: ClipboardList },
    { label: "Circular", icon: FileText },
    { label: "Jobs", icon: Briefcase },
    { label: "Tenders", icon: Megaphone },
  ];

  // useEffect(() => {
  //   const params = new URLSearchParams(location.search);
  //   const item = params.get("item");
  //   if (item) {
  //     setActiveTab(item);
  //   }
  // }, [location.search]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const item = params.get("item");
    const sub = params.get("sub");

    if (item) {
      setActiveTab(item);
    }
    if (sub) {
      setActiveSubTab(sub);
    }
  }, [location.search]);

  const getResourceName = () => {
    let resrc_name = "";

    if (activeTab === "Circular") resrc_name = "circular";
    if (activeTab === "Jobs") resrc_name = "jobs";
    if (activeTab === "Results") resrc_name = "results";
    if (activeTab === "Tenders") resrc_name = "tenders";
    if (activeTab === "Examination") {
      if (activeSubTab === "Notifications") resrc_name = "exam_notifications";
      if (activeSubTab === "Applications") resrc_name = "exam_applications";
      if (activeSubTab === "Time Table") resrc_name = "exam_timetable";
      if (activeSubTab === "Jumbling Centres")
        resrc_name = "exam_jumblingcenters";

      if (activeSubTab === "Circular/Proceedings")
        resrc_name = "curcular_proceedings";

      if (activeSubTab === "Results") resrc_name = "results";
    }
    if (activeTab === "Circular") {
      if (activeSubTab === "CDC Circulars") resrc_name = "cdc_circulars";
      if (activeSubTab === "Other Circulars") resrc_name = "all_circulars";
    }

    return resrc_name;
  };

  return (
    <section
      className="w-full px-4 sm:px-8 md:px-16 pt-16 sm:pt-16"
      id="important-links"
    >
      <div className="mb-6">
        <h1 className="text-3xl sm:text-3xl font-bold text-teal-800 mb-6 sm:mb-6">
          Important Information
        </h1>

        <div className="flex overflow-x-auto pb-2 gap-2 sm:gap-6 border-b hide-scrollbar">
          {tabs.map(({ label, icon }) => (
            <TabButton
              key={label}
              label={label}
              icon={React.createElement(icon, {
                className: "w-4 h-4 sm:w-6 sm:h-6",
              })}
              active={activeTab === label}
              // onClick={() => {
              //   setActiveTab(label);
              //   setActiveSubTab("Notifications");
              // }}
              onClick={() => {
                setActiveTab(label);

                if (label === "Examination") setActiveSubTab("Notifications");
                else if (label === "Circular") setActiveSubTab("CDC Circulars");
                else setActiveSubTab("");
              }}
            />
          ))}
        </div>
      </div>

      <div className="px-2 sm:px-6 shadow-md pb-4">
        <div className="flex flex-col sm:flex-row items-start gap-4">
          {activeTab === "Examination" && (
            <>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="sm:hidden w-full bg-[#21605A] text-white px-4 py-2 flex items-center justify-between"
              >
                <span>{activeSubTab}</span>
                <span>{mobileMenuOpen ? "▲" : "▼"}</span>
              </button>

              <aside
                className={`${mobileMenuOpen ? "block" : "hidden"} sm:block w-full sm:w-40 space-y-2`}
              >
                {[
                  "Notifications",
                  "Applications",
                  "Time Table",
                  "Jumbling Centres",
                  "Circular/Proceedings",
                  "Results",
                ].map((name) => (
                  <SidebarTab
                    key={name}
                    label={name}
                    active={activeSubTab === name}
                    onClick={() => {
                      setActiveSubTab(name);
                      setMobileMenuOpen(false);
                    }}
                  />
                ))}
              </aside>
            </>
          )}
          {activeTab === "Circular" && (
            <>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="sm:hidden w-full bg-[#21605A] text-white px-4 py-2 flex items-center justify-between"
              >
                <span>{activeSubTab}</span>
                <span>{mobileMenuOpen ? "▲" : "▼"}</span>
              </button>

              <aside
                className={`${mobileMenuOpen ? "block" : "hidden"} sm:block w-full sm:w-40 space-y-2`}
              >
                {["CDC Circulars", "Other Circulars"].map((name) => (
                  <SidebarTab
                    key={name}
                    label={name}
                    active={activeSubTab === name}
                    onClick={() => {
                      setActiveSubTab(name);
                      setMobileMenuOpen(false);
                    }}
                  />
                ))}
              </aside>
            </>
          )}

          <div
            className={`${
              activeTab === "Examination" ? "sm:w-3/4 w-full" : "w-full"
            } pb-6`}
          >
            {activeTab === "Examination" && (
              <h2 className="text-lg font-semibold text-[#21605A] mb-4 hidden sm:block">
                {activeSubTab}
              </h2>
            )}

            {(activeTab === "Results" || activeSubTab === "Results") && (
              <a
                href="/results"
                className="text-lg font-semibold text-[#21605A] mb-4  sm:block  transition-colors border rounded-md w-min text-nowrap px-2 py-1 hover:bg-[#21605A] hover:text-white"
              >
                {/* hover:text-[#1a4a45] hover:underline */}▶ Check Your
                Results ◀
              </a>
            )}

            <NewsList resrc_name={getResourceName()} key={getResourceName()} />
          </div>
        </div>
      </div>
      <div className="w-fit bg-emerald-50 border-l-4 border-emerald-500 rounded-r-lg p-4 mb-6 shadow-sm hover:shadow-md transition-shadow duration-200 mr-auto mt-3">
        <div className="flex items-center">
          <p className="text-emerald-800 font-medium mr-2">
            For previous information please visit old website
          </p>
          <a
            href="https://old.aknu.edu.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 text-emerald-600 hover:text-emerald-800 transition-colors duration-200"
            aria-label="Visit old website"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </a>
        </div>
      </div>
      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
