import React, { useState } from "react";
import { ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { sportsGallary } from "../../siteData/sports";
import { BackButton } from "../../components/BackButton";
import { vswamy23 } from "../../assets";

const SportsMenu = () => {
  const [activeSection, setActiveSection] = useState("About");
  const [showAll, setShowAll] = useState(false);
  const [selectedYear, setSelectedYear] = useState(null);

  // Sports data
  const sportsData = {
    activities: [
      {
        year: "2024-25",
        items: [
          {
            label: "27-03-2025 ANUR-SPORTS BOARD - Circular- 11",
            href: "https://aknu.edu.in/Sports/links/Sports/Sports%20Circular%20-11%2027.03.2025.pdf",
          },
          {
            label: "03-01-2025 ANUR-SPORTS BOARD - Circular- 10",
            href: "https://aknu.edu.in/Sports/links/Sports/Sports%20Circular%20-%2010%20%2003.01.2024.pdf",
          },
          {
            label: "11-12-2024 ANUR-SPORTS BOARD - Circular- 9",
            href: "https://aknu.edu.in/Sports/links/Sports/Sports%20Circular%20-%209%20%20%2010.12.24.pdf",
          },
          {
            label: "06-12-2024 ANUR-SPORTS BOARD - Circular- 8",
            href: "https://aknu.edu.in/Sports/links/Sports/Sports%20Circular%20-8%20%20..pdf",
          },
          {
            label: "29-11-2024 ANUR-SPORTS BOARD - Circular- 7",
            href: "https://aknu.edu.in/Sports/links/Sports/Sports%20Circular%20-%207..pdf",
          },
          {
            label: "20-11-2024 ANUR-SPORTS BOARD - Circular- 6",
            href: "https://aknu.edu.in/Sports/links/Sports/Sports%20Circular%20-%206..pdf",
          },
          {
            label: "20-11-2024 ANUR-SPORTS BOARD - Circular- 5",
            href: "https://aknu.edu.in/Sports/links/Sports/Sports%20Circular%20-%205..pdf",
          },
          {
            label:
              "18-11-2024 ANUR-SPORTS BOARD - Intercollegiate Yoga (Men & Women) Postponed",
            href: "https://aknu.edu.in/Sports/links/Sports/Intercollegiate%20%20Championship%20Yoga%20(Men%20&%20Women)%20Postponed%20(1).pdf",
          },
          {
            label: "05-11-2024 ANUR-SPORTS BOARD - Circular- 4",
            href: "https://aknu.edu.in/Sports/links/Sports/Sports%20Circular%20-%204%20%20.pdf",
          },
          {
            label: "24-10-2024 ANUR-SPORTS BOARD - Circular- 3",
            href: "https://aknu.edu.in/Sports/links/Sports/Sports%20Circular%20-%203.%2024.10.2024.pdf",
          },
          {
            label: "19-10-2024 ANUR-SPORTS BOARD - Student Eligibility",
            href: "https://aknu.edu.in/Sports/links/Sports/Student%20Particulars-(1).pdf",
          },
          {
            label:
              "19-10-2024 ANUR-SPORTS BOARD - Syllabus, Rules & Regulations for All India Inter University Yogasana (M & W) Championship.",
            href: "https://aknu.edu.in/Sports/links/Sports/Syllabus,%20Rules%20&%20Regulations%20for%20All%20India%20Inter%20University%20Yogasana%20(M%20&%20W)%20Championship%20to%20be%20held%20at%20KIIT%20University,%20Bhubaneswar%20from%2024th%20-%2027th%20December%202024..pdf",
          },
          {
            label: "19-10-2024 ANUR-SPORTS BOARD - Circular- 2",
            href: "https://aknu.edu.in/Sports/links/Sports/Sports%20Circular%20-2..pdf",
          },
          {
            label:
              "18-10-2024 ANUR-SPORTS BOARD - Intercollegiate Tournaments and University Team Selections - Hosting Colleges",
            href: "https://aknu.edu.in/Sports/links/Sports/Intercollegiate%20Colleges%20-Allotted%20-%20AKNU.pdf",
          },
          { label: "15-10-2024 ANUR-SPORTS BOARD - Yearly Report", href: "https://aknu.edu.in/Sports/links/Sports/Yearly%20Report.pdf" },
          { label: "07-10-2024 ANUR-SPORTS BOARD - Circular- 1", href: "https://aknu.edu.in/Sports/links/Sports/Sports%20Circular%20-1.pdf" },
          {
            label:
              "23-09-2024 ANUR-SPORTS BOARD - Circular- General Body meeting of Sports Board of Adikavi Nannaya University",
            href: "https://aknu.edu.in/Sports/links/Sports/AGB%20MEETING.pdf",
          },
        ],
      },
      {
        year: "2023-24",
        items: [
          {
            label: "03-04-2024 ANUR-SPORTS BOARD - Men's Selected Players list",
            href: "#",
          },
          {
            label:
              "03-04-2024 ANUR-SPORTS BOARD - Women's Selected Players list",
            href: "#",
          },
          {
            label:
              "01-04-2024 ANUR-SPORTS BOARD -All India Best Physique Appreciation",
            href: "#",
          },
          {
            label:
              "01-04-2024 ANUR-SPORTS BOARD -All India Weight Lifting (Men) Appreciation",
            href: "#",
          },
          {
            label:
              "01-04-2024 ANUR-SPORTS BOARD -All India Weight Lifting (Women) Appreciation",
            href: "#",
          },
          {
            label:
              "15-03-2024 ANUR-SPORTS BOARD -Kick Boxing Bronze Medalist Appreciation",
            href: "#",
          },
          {
            label: "01-03-2024 ANUR-SPORTS BOARD -SPORTS CIRCULAR -16",
            href: "#",
          },
          {
            label:
              "10-02-2024 ANUR-SPORTS BOARD - Khelo India Weight Lifting Selected Players list",
            href: "#",
          },
          {
            label:
              "30-01-2024 ANUR-SPORTS BOARD - SPORTS CIRCULAR -14 (Powerlifting event postponed)",
            href: "#",
          },
          {
            label: "10-01-2024 ANUR-SPORTS BOARD - SPORTS CIRCULAR -15",
            href: "#",
          },
          {
            label: "04-01-2024 ANUR-SPORTS BOARD - SPORTS CIRCULAR -14",
            href: "#",
          },
          {
            label: "29-12-2023 ANUR-SPORTS BOARD - SPORTS CIRCULAR -13",
            href: "#",
          },
          {
            label: "26-12-2023 ANUR-SPORTS BOARD - SPORTS CIRCULAR -12",
            href: "#",
          },
          {
            label: "20-12-2023 ANUR-SPORTS BOARD - SPORTS CIRCULAR -11",
            href: "#",
          },
          {
            label: "19-12-2023 ANUR-SPORTS BOARD - SPORTS CIRCULAR -10",
            href: "#",
          },
          {
            label: "14-12-2023 Tennis Men's Selections Prephoned circular",
            href: "#",
          },
          {
            label: "14-12-2023 ANUR-SPORTS BOARD - SPORTS CIRCULAR -9-1",
            href: "#",
          },
          {
            label: "01-12-2023 ANUR-SPORTS BOARD - SPORTS CIRCULAR -7",
            href: "#",
          },
          {
            label: "18-11-2023 ANUR-SPORTS BOARD - SPORTS CIRCULAR -6",
            href: "#",
          },
          {
            label: "15-11-2023 ANUR-SPORTS BOARD - SPORTS CIRCULAR -5",
            href: "#",
          },
          {
            label: "07-11-2023 ANUR-SPORTS BOARD - SPORTS CIRCULAR -4",
            href: "#",
          },
          {
            label: "31-10-2023 ANUR-SPORTS BOARD - SPORTS CIRCULAR -3",
            href: "#",
          },
          {
            label: "31-10-2023 ANUR-SPORTS BOARD - SPORTS CIRCULAR -2",
            href: "#",
          },
          {
            label: "11-10-2023 ANUR-SPORTS BOARD - SPORTS CIRCULAR -1",
            href: "#",
          },
          {
            label: "28-03-2023 ANUR-SPORTS BOARD - Men's Selected Players List",
            href: "#",
          },
          {
            label:
              "28-03-2023 ANUR-SPORTS BOARD - Women's Selected Players List",
            href: "#",
          },
          { label: "31-01-2023 Softball Men Postponed Schedule", href: "#" },
          {
            label: "12-01-2023 Preponed Shooting (Men & Women) 23rd Jan 2023",
            href: "#",
          },
          {
            label: "03-01-2023 ANUR-SPORTS BOARD - SPORTS CIRCULAR -8",
            href: "#",
          },
        ],
      },
      {
        year: "2022-23",
        items: [
          {
            label: "28-12-2022 ANUR-SPORTS BOARD - SPORTS CIRCULAR -7",
            href: "#",
          },
          {
            label: "15-12-2022 ANUR-SPORTS BOARD - SPORTS CIRCULAR -6",
            href: "#",
          },
          {
            label: "12-12-2022 ANUR-SPORTS BOARD - SPORTS CIRCULAR -5",
            href: "#",
          },
          {
            label: "07-12-2022 ANUR-SPORTS BOARD - SPORTS CIRCULAR -4",
            href: "#",
          },
          {
            label: "02-12-2022 ANUR-SPORTS BOARD - SPORTS CIRCULAR -3",
            href: "#",
          },
          {
            label: "28-11-2022 ANUR-SPORTS BOARD - SPORTS CIRCULAR -2",
            href: "#",
          },
          {
            label: "21-11-2022 ANUR-SPORTS BOARD - SPORTS CIRCULAR -1",
            href: "#",
          },
          {
            label:
              "11-10-2022 36th National Games Gujarath 2022 Gymnastics (Women) Appriciation",
            href: "#",
          },
          {
            label:
              "15-07-2022 ANUR- Sports Board - Proceedings - Academic year 2021-2022 - Incentives given to Medal winners in the All India Competitions / Tournaments",
            href: "#",
          },
          {
            label: "15-06-2022 Cricket Women Selected Players List",
            href: "#",
          },
          { label: "15-06-2022 Cricket Men Selected Players List", href: "#" },
          {
            label: "27-05-2022 Cricket Men University Team Selections 2021-22",
            href: "#",
          },
          {
            label: "16-03-2022 Selected Players List - Yoga (Men & Women)",
            href: "#",
          },
          {
            label:
              "16-03-2022 Selected Players List - Wrestling Greco Roman (Men)",
            href: "#",
          },
          {
            label:
              "16-03-2022 Selected Players List - Wrestling Free Style (Men)",
            href: "#",
          },
          {
            label: "16-03-2022 Selected Players List - Weight Lifting ( Women)",
            href: "#",
          },
          {
            label:
              "16-03-2022 Selected Players List - Weight Lifting & Best Physique ( Men)",
            href: "#",
          },
          {
            label: "16-03-2022 Selected Players List - Volleyball (Men)",
            href: "#",
          },
          {
            label: "16-03-2022 Selected Players List - Kho-Kho (Women)",
            href: "#",
          },
          {
            label: "16-03-2022 Selected Players List - Kho-Kho (Men)",
            href: "#",
          },
          {
            label: "16-03-2022 Selected Players List - Karate (Men & Women)",
            href: "#",
          },
          {
            label: "16-03-2022 Selected Players List - Kabaddi (Women)",
            href: "#",
          },
          {
            label: "16-03-2022 Selected Players List - Kabaddi (Men)",
            href: "#",
          },
          {
            label: "16-03-2022 Selected Players List - Handball (Women)",
            href: "#",
          },
          {
            label: "16-03-2022 Selected Players List - Handball (Men)",
            href: "#",
          },
          {
            label:
              "16-03-2022 Selected Players List - Cross Country (Men & Women)",
            href: "#",
          },
          {
            label: "16-03-2022 Selected Players List - Basketball (Women)",
            href: "#",
          },
          {
            label: "16-03-2022 Selected Players List - Basketball (Men)",
            href: "#",
          },
          {
            label: "16-03-2022 Selected Players List - Ball Badminton (Men)",
            href: "#",
          },
          {
            label: "16-03-2022 Selected Players List - Athletics (Women)",
            href: "#",
          },
          {
            label: "16-03-2022 Selected Players List - Archery (Men & Women)",
            href: "#",
          },
          {
            label: "16-03-2022 Selected Players List - Aquatics (Men & Women)",
            href: "#",
          },
          { label: "09-03-2022 Sports Circular - 9", href: "#" },
          { label: "26-02-2022 Sports Circular - 8", href: "#" },
          { label: "22-02-2022 Sports Circular - 7", href: "#" },
          { label: "19-02-2022 Sports Circular - 6", href: "#" },
          { label: "03-01-2022 Sports Circular - 5", href: "#" },
        ],
      },
      {
        year: "2021-22",
        items: [
          {
            label: "31-12-2021 Sports - Selected Players List(Football (Men))",
            href: "#",
          },
          {
            label: "31-12-2021 Sports - Selected Players List(Athletics (Men)",
            href: "#",
          },
          {
            label:
              "31-12-2021 Sports - Selected Players List(Table Tennis (Men)",
            href: "#",
          },
          { label: "20-12-2021 Sports Circular - 4", href: "#" },
          {
            label: "13-12-2021 Sports - Selected Players List(Badminton(Women)",
            href: "#",
          },
          {
            label:
              "13-12-2021 Sports - Selected Players List(Volleyball(Women)",
            href: "#",
          },
          {
            label: "10-12-2021 Sports - Selected Players List(Badminton(Men)",
            href: "#",
          },
          { label: "09-12-2021 Parent Undertaking Letter", href: "#" },
          { label: "09-12-2021 Sports Circular - 3", href: "#" },
          { label: "03-12-2021 Sports Circular - 2", href: "#" },
          {
            label:
              "03-12-2021 Syllabus Rules and Regulations for All India Inter University Championship in yoga-22Nov19",
            href: "#",
          },
          { label: "03-12-2021 Sports Circular - 1", href: "#" },
          { label: "03-12-2021 Inter Collegiate Eligibility Form", href: "#" },
          { label: "03-12-2021 Student Particulars", href: "#" },
          {
            label:
              "26-11-2021 ANUR Sports Board Annual General Body Meeting to be held on 1st Dec 2021",
            href: "#",
          },
        ],
      },
      {
        year: "2020-21",
        items: [
          {
            label:
              "22-01-2020 Sports Circular -9 Inter Collegiate Cricket(Men) Tournament",
            href: "#",
          },
          {
            label:
              "22-01-2020 Sports Circular -8 Inter Collegiate cum University Baseball(Men) Taekwondo(Women) Team Selections",
            href: "#",
          },
        ],
      },
      {
        year: "2019-20",
        items: [
          {
            label:
              "04-12-2019 Sports Circular - Revised Schedule for Sepak Takraw (Men and Women)",
            href: "#",
          },
          {
            label:
              "25-11-2019 Sports Circular - Revised Schedule for Handball(Men)",
            href: "#",
          },
          {
            label:
              "25-11-2019 Sports Circular - Revised Schedule for Basketball(Men)",
            href: "#",
          },
          {
            label:
              "22-11-2019 Syllabus Rules and Regulations for All India Inter University Championship in yoga",
            href: "#",
          },
          {
            label:
              "21-11-2019 Sports Circular -7 Inter Collegiate Tournament - 2019- 20",
            href: "#",
          },
          {
            label:
              "21-11-2019 Sports Circular - Revised Schedule for Judo(Men)",
            href: "#",
          },
          {
            label:
              "14-11-2019 Sports Circular -6 Inter Collegiate Tournament - 2019- 20",
            href: "#",
          },
          {
            label:
              "30-10-2019 All India Inter University Rope Skipping Tournament(Men & Women) - 2019-20",
            href: "#",
          },
          {
            label:
              "30-10-2019 Sports Circular -5 Inter Collegiate Tournament - 2019- 20",
            href: "#",
          },
          {
            label:
              "30-10-2019 Revised Sports Circular -4 Inter Collegiate Tournament - 2019- 20",
            href: "#",
          },
          {
            label:
              "21-10-2019 Sports Circular -4 Inter Collegiate Tournament - 2019- 20",
            href: "#",
          },
          {
            label:
              "25-09-2019 Sports Circular - Revised Schedule for Kho - Kho (Women)",
            href: "#",
          },
          {
            label: "18-09-2019 Athletics(Men & Women) Detailed Entry Proforma",
            href: "#",
          },
          {
            label:
              "18-09-2019 Sports Circular -3 Inter Collegiate Tournament - 2019- 20",
            href: "#",
          },
          {
            label:
              "16-09-2019 Sports Circular -2 Inter Collegiate Tournament - 2019- 20",
            href: "#",
          },
          {
            label:
              "09-09-2019 Sports Circular -1 Inter Collegiate Tournament - 2019- 20",
            href: "#",
          },
          { label: "09-09-2019 Student Particulars", href: "#" },
          { label: "09-09-2019 Eligibility Proforma", href: "#" },
          { label: "09-09-2019 Sports Board Resolutions", href: "#" },
          {
            label:
              "08-07-2019 Sports - Annual General Body Meeting scheduled to be held on 16-07-2019",
            href: "#",
          },
          {
            label:
              "08-02-2019 Sports Circular -18 Inter Collegiate Tournament - 2018- 19",
            href: "#",
          },
          {
            label:
              "21-01-2019 Sports Circular - Cricket(women) Postponed to 29th & 30th January-2019",
            href: "#",
          },
          {
            label:
              "11-01-2019 Sports Circular -17 Inter Collegiate Tournament - 2018- 19",
            href: "#",
          },
        ],
      },
      {
        year: "2018-19",
        items: [
          {
            label:
              "18-12-2018 Ball badminton(Men) Team Wining 3rd Place in All India Inter University Championship at SRM University",
            href: "#",
          },
          {
            label:
              "06-12-2018 Sports Circular - West Godavari District Jnanabheri Inter Collegiate Tournaments - 2018",
            href: "#",
          },
          {
            label:
              "06-12-2018 Sports Circular -16 Inter Collegiate Tournament - 2018- 19",
            href: "#",
          },
          {
            label:
              "29-11-2018 Sports Circular -15 Inter Collegiate Tournament - 2018- 19",
            href: "#",
          },
          {
            label:
              "17-11-2018 Sports Circular -14 Inter Collegiate Tournament - 2018- 19",
            href: "#",
          },
          {
            label:
              "17-11-2018 Ball Badminton (Men) Preponed to 22nd and 23rd November-2018",
            href: "#",
          },
          {
            label:
              "15-11-2018 Sports - Selected Players List (Athletic(Men & Women), Badminton(Men), Basketball(Men), Weightlifting & Bestphysique(Men), Hockey (Men), Volleyball(Men))",
            href: "#",
          },
          {
            label:
              "09-11-2018 Sports Circular-13 - Inter Collegiate cum University team Selections 2018-19",
            href: "#",
          },
          {
            label:
              "31-10-2018 Athletics (Men & Women) Postponed to 5th & 6th November-2018",
            href: "#",
          },
          {
            label:
              "31-10-2018 Gymnastics (Men & Women) Preponed to 3rd November-2018",
            href: "#",
          },
          {
            label:
              "22-10-2018 Sports Circular-11 - Inter Collegiate cum University team Selections 2018-19",
            href: "#",
          },
          {
            label:
              "20-10-2018 Sports Circular-10 - Inter Collegiate cum University team Selections 2018-19",
            href: "#",
          },
          {
            label:
              "06-10-2018 Sports Circular-9 - Inter Collegiate cum University team Selections 2018-19",
            href: "#",
          },
          {
            label:
              "06-10-2018 Sports Circular-8 Chess(M) Team Selection Trails Postponed",
            href: "#",
          },
          {
            label: "06-10-2018 Kho - Kho(Women) Selected Players List",
            href: "#",
          },
          {
            label: "06-10-2018 Cross Country Selected Players List",
            href: "#",
          },
          {
            label:
              "25-09-2018 Sports Circular-7 - Inter Collegiate cum University team Selections 2018-19",
            href: "#",
          },
          {
            label:
              "25-09-2018 Sports Circular-6 - ANUR - Inter Collegiate cum University team selections for Cricket(Men) Postponed to 6th to 8th October-2018",
            href: "#",
          },
          {
            label:
              "25-09-2018 Sports Circular-5 - ANUR - Inter Collegiate cum University team selections for Volley Ball(Women) Preponed to 4th and 5th October-2018",
            href: "#",
          },
          {
            label:
              "25-09-2018 Sports Circular-4 - Revised schedule for Volley Ball(Men)",
            href: "#",
          },
          {
            label:
              "24-09-2018 Sports Circular-3 - Inter Collegiate cum University team Selections 2018-19",
            href: "#",
          },
          {
            label:
              "14-09-2018 Sports Circular-2 - Inter Collegiate cum University team Selections 2018-19",
            href: "#",
          },
          {
            label:
              "12-09-2018 Sports Circular-1 - Inter Collegiate cum University team Selections 2018-19",
            href: "#",
          },
          {
            label:
              "12-09-2018 Eligibility Pro-forma for Inter Collegiate cum University team Selections 2018-19",
            href: "#",
          },
        ],
      },
    ],
    circulars: [
      { label: "27-03-2025 ANUR-SPORTS BOARD - Circular- 11", href: "#" },
      { label: "03-01-2025 ANUR-SPORTS BOARD - Circular- 10", href: "#" },
    ],
  };

  const handleActivitiesClick = () => {
    setActiveSection("Activities");
    // Set the first year as selected by default when Activities is clicked
    if (!selectedYear && sportsData.activities.length > 0) {
      setSelectedYear(sportsData.activities[0].year);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      {/* Sidebar Navigation */}
      <div className="w-full md:w-64 bg-teal-800 text-white p-4">
        <h3 className="text-xl font-bold mb-6 pt-4">Sports Menu</h3>
        <ul className="space-y-2">
          {["About", "Activities", "Circulars", "Gallery"].map((item) => (
            <li key={item}>
              <button
                onClick={() => {
                  if (item === "Activities") {
                    handleActivitiesClick();
                  } else {
                    setActiveSection(item);
                    setShowAll(false);
                  }
                }}
                className={`w-full text-left px-4 py-2 rounded-lg flex items-center justify-between ${
                  activeSection === item
                    ? "bg-teal-700 font-medium"
                    : "hover:bg-teal-700/50"
                }`}
              >
                <span>{item}</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Year submenu for Activities */}
              {item === "Activities" && activeSection === "Activities" && (
                <ul className="ml-4 mt-2 space-y-1">
                  {sportsData.activities.map((yearData) => (
                    <li key={yearData.year}>
                      <button
                        onClick={() => setSelectedYear(yearData.year)}
                        className={`w-full text-left px-3 py-1 rounded-lg text-sm flex items-center ${
                          selectedYear === yearData.year
                            ? "bg-teal-600 font-medium"
                            : "hover:bg-teal-600/50"
                        }`}
                      >
                        {yearData.year}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
      {console.log("____sportsData", sportsData)}
      {/* Main Content */}
      <div className="flex-1 p-6">
        {activeSection === "About" && <AboutSection />}
        {activeSection === "Activities" && (
          <DocumentSection
            title={`${selectedYear || ""} Sports Activities`}
            documents={
              selectedYear
                ? sportsData.activities.find((y) => y.year === selectedYear)
                    ?.items || []
                : []
            }
            showAll={showAll}
            setShowAll={setShowAll}
          />
        )}
        {activeSection === "Circulars" && (
          <DocumentSection
            title="Sports Circulars"
            documents={sportsData.circulars}
            showAll={showAll}
            setShowAll={setShowAll}
          />
        )}
        {activeSection === "Gallery" && <SportsGallary />}
      </div>
    </div>
  );
};

const AboutSection = () => {
  const objectives = [
    "Organize and supervise various sports and games events amongst students of university constituent colleges.",
    "Organize, control, manage and supervise inter collegiate sports and games events amongst students of university constituent colleges and affiliated colleges.",
    "Select and train the teams to participate in South Zone and All India Inter University Tournaments.",
    "Conduct Inter University / South Zone Tournaments",
    "Encouraging the students in sports and games by giving incentives, awards and medals to the participants and medal winners of various events in south zone and inter university tournaments.",
    "Conduct sports and games competitions to university students on various occasions and celebrations with the help of department of physical education.",
    "Establishing and managing sports furniture and material.",
    "Conducting budget meetings for allocation of funds to various events.",
    "Circulating the AIU sports calendar among affiliated colleges.",
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mx-16 mb-9">
        <BackButton />
      </div>
      <div className="bg-[#f4e4c9] flex flex-col md:flex-row w-full min-h-[260px] rounded-lg overflow-hidden shadow-md">
        <div className="bg-teal-700 md:w-2/5 flex flex-col items-center justify-start pt-10 pb-2">
          <img
            src={vswamy23}
            alt="Prof. K.V. Swamy"
            className="w-[210px] h-[240px] object-cover bg-white border-4 border-white mb-4 shadow-md"
          />
          <p className="text-white font-bold text-base mt-4 mb-1 text-left w-[90%]">
            Prof. K.V. Swamy
          </p>
          <p className="text-white text-sm text-left w-[90%]">
            Secretary(i/c), Sports Board
          </p>
          <p className="text-white text-sm text-left w-[90%]">+91 9581145333</p>
          <p className="text-white text-sm text-left w-[90%]">
            anursports@gmail.com
          </p>
        </div>

        <div className="bg-[#f4e4c9] md:w-3/4 p-6 flex flex-col justify-center">
          <h1 className="text-3xl font-bold text-teal-800 mb-4">
            About Sports Board
          </h1>
          <p className="text-gray-700 mb-4 text-[16px]">
            Adikavi Nannaya University was established in the year 2006 to cater
            the educational need of the public of both East and West Godavari
            districts. Sports board of the university was established in the
            year 2010 with an objective of bringing all round development in the
            students of university constituent colleges and affiliated colleges
            through promoting sportsmanship and team spirit. Moreover Sports is
            a means of physical and mental development besides creating harmony
            in the country. The university Sports Board is an important and key
            unit of Adikavi Nannaya University which coordinates different
            sports activities among the university constituent colleges and
            affiliated colleges.
          </p>

          <div className="mt-6">
            <h2 className="text-2xl font-bold text-teal-800 mb-4">
              Objectives
            </h2>
            <ul className="space-y-3">
              {objectives.map((objective, index) => (
                <li key={index} className="flex items-start">
                  <span
                    className="flex-shrink-0 h-6 w-6 rounded-full flex items-center justify-center mr-3 mt-1"
                    style={{ backgroundColor: "#007367" }}
                  >
                    <Check className="h-4 w-4 text-white" />
                  </span>
                  <span className="text-gray-700 text-[16px]">{objective}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

const DocumentSection = ({ title, documents, showAll, setShowAll }) => {
  // For circulars (flat structure)
  if (title === "Sports Circulars") {
    const displayedDocs = showAll ? documents : documents.slice(0, 10);
    console.log("__displayedDocs", displayedDocs);
    return (
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-teal-800 mb-6">{title}</h2>
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <ul className="divide-y divide-gray-200">
            {displayedDocs.map((doc, index) => (
              <li key={index} className="hover:bg-gray-50 transition-colors">
                {console.log("_+++++doc", doc)}
                <a
                  href={doc.href}
                  className="block px-6 py-4 text-gray-700 hover:text-teal-700"
                >
                  <div className="flex items-center">
                    <span className="flex-shrink-0 h-2 w-2 rounded-full bg-teal-600 mr-3"></span>
                    <span>{doc.label}</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
          {documents.length > 10 && (
            <div className="px-6 py-4 bg-gray-50 text-center">
              <button
                onClick={() => setShowAll(!showAll)}
                className="text-teal-700 font-medium hover:underline"
              >
                {showAll ? "Show Less" : `Show All (${documents.length})`}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // For activities (single year)
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-teal-800 mb-6">{title}</h2>
      {documents.length > 0 ? (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <ul className="divide-y divide-gray-200">
            {documents.map((doc, index) => (
              <li key={index} className="hover:bg-gray-50 transition-colors">
                <a
                  href={doc.href}
                  className="block px-6 py-4 text-gray-700 hover:text-teal-700"
                >
                  <div className="flex items-center">
                    <span className="flex-shrink-0 h-2 w-2 rounded-full bg-teal-600 mr-3"></span>
                    <span>{doc.label}</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-6 text-center text-gray-500">
          No activities found for the selected year.
        </div>
      )}
    </div>
  );
};

function SportsGallary() {
  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold text-teal-800 mb-8">Sports Gallery</h2>
      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {sportsGallary.map((item, index) => (
          <div
            key={index}
            className="break-inside-avoid relative group cursor-pointer transform hover:scale-[1.02] transition-all duration-300"
          >
            <div className="relative overflow-hidden rounded-xl shadow-lg">
              <img
                src={item.link}
                alt={item.title}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-5 w-full transition-all duration-300 group-hover:pb-7">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {item.title}
                </h3>
                <div className="h-px w-16 bg-teal-300 mb-3 transition-all duration-300 group-hover:w-24" />
                <p className="text-white/80 text-sm opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  {item.description ||
                    "Sports event at Adikavi Nannaya University"}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SportsBoard() {
  return (
    <div className="bg-gray-50">
      <div className="px-6 py-16 md:p-16">
        <h1 className="text-3xl font-bold text-teal-800 mb-2">Sports Board</h1>
        <p className="text-gray-600 mb-8">
          Promoting sportsmanship and team spirit across the university
        </p>
        <SportsMenu />
      </div>
    </div>
  );
}
