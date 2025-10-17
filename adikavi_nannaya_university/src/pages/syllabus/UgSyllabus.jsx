import { useEffect, useState } from "react";
import {
  FiDownload,
  FiChevronDown,
  FiChevronUp,
  FiSearch,
  FiCalendar,
  FiBook,
  FiFilter,
  FiX,
} from "react-icons/fi";

const UgSyllabus = () => {
  // Complete data structure for UG courses
  const coursesByYear = {
    "2023-24 Onwards": {
      Languages: [
        {
          name: "English (Common for All Courses)",
          semesters: [
            {
              name: "Syllabus",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/Languages/English%202023-24..pdf",
            },
          ],
        },
        {
          name: "Telugu",
          semesters: [
            {
              name: "Syllabus",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/Languages/TELUGU%202023-24.pdf",
            },
          ],
        },
        {
          name: "Sanskrit",
          semesters: [
            {
              name: "Syllabus",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/Languages/SANSKRIT%202023-24.pdf",
            },
          ],
        },
        {
          name: "Hindi",
          semesters: [
            {
              name: "Syllabus",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/Languages/HINDI%202023-24.pdf",
            },
          ],
        },
        {
          name: "Urdu",
          semesters: [
            {
              name: "Syllabus",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/Languages/URDU%202023-24.pdf",
            },
          ],
        },
      ],
      "Multidisciplinary Courses": [
        {
          name: "I Semester Multidisciplinary Courses",
          semesters: [
            {
              name: "Introduction to Social Work",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/Introduction%20to%20Social%20Work.pdf",
            },
            {
              name: "Principles of Psychology",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/Principles%20of%20Psychology.pdf",
            },
            {
              name: "Indian History",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/Indian%20History.pdf",
            },
            {
              name: "Principles of Biological Sciences",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/Principles%20of%20Biological%20Sciences..pdf",
            },
            {
              name: "Principles of Chemical Sciences",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/Principles%20of%20Chemical%20Sciences..pdf",
            },
            {
              name: "Principles of Physical Sciences",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/Principles%20of%20Physical%20Sciences..pdf",
            },
          ],
        },
        {
          name: "III Semester Multidisciplinary Courses",
          semesters: [
            {
              name: "Introduction to Public Administration",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/MULTIDISCIPLINARY%20COURSES/Introduction%20to%20Public%20Administration.pdf",
            },
            {
              name: "Principles of Management",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/MULTIDISCIPLINARY%20COURSES/PRINCIPLES%20OF%20MANAGEMENT.pdf",
            },
            {
              name: "Principles of Accounting",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/MULTIDISCIPLINARY%20COURSES/PRINCIPLES%20OF%20ACCOUNTING.pdf",
            },
            {
              name: "Basic Electronics",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/MULTIDISCIPLINARY%20COURSES/Basic%20Electronics.pdf",
            },
            {
              name: "Health and Hygiene",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/MULTIDISCIPLINARY%20COURSES/Health%20and%20Hygine.pdf",
            },
            {
              name: "Basic Mathematics",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/MULTIDISCIPLINARY%20COURSES/Basic%20Mathematics.pdf",
            },
          ],
        },
        {
          name: "IV Semester Multidisciplinary Courses",
          semesters: [
            {
              name: "Introduction to Nanotechnology",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/MULTIDISCIPLINARY%20COURSES/IVSemester/Introduction%20to%20Nanotechnology.pdf",
            },
            {
              name: "Introduction to Geography",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/MULTIDISCIPLINARY%20COURSES/IVSemester/Introduction%20to%20Geography.pdf",
            },
            {
              name: "Indian Philosophy",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/MULTIDISCIPLINARY%20COURSES/IVSemester/INDIAN%20PHILOSOPHY.pdf",
            },
            {
              name: "Fundamentals of Economics",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/MULTIDISCIPLINARY%20COURSES/IVSemester/FUNDEMENTALS%20OF%20ECONOMICS.pdf",
            },
            {
              name: "Performing Arts",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/MULTIDISCIPLINARY%20COURSES/IVSemester/Performing%20Arts.pdf",
            },
            {
              name: "Basic Statistics",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/MULTIDISCIPLINARY%20COURSES/IVSemester/Basic%20Statistics.pdf",
            },
          ],
        },
      ],
      "Skill Courses": [
        {
          name: "I Semester Skill Courses",
          semesters: [
            {
              name: "Entrepreneurship Development",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/Entrepreneurship%20Development.pdf",
            },
            {
              name: "Leadership Skills",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/Leadership%20Skills..pdf",
            },
            {
              name: "Analytical Skills",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/Analytical%20Skills..pdf",
            },
            {
              name: "Communication Skills",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/Communication%20Skills..pdf",
            },
          ],
        },
        {
          name: "II Semester Skill Enhancement Courses",
          semesters: [
            {
              name: "Business Writing",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/Business%20Writing.pdf",
            },
            {
              name: "Marketing Skills",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/Marketing%20Skills.pdf",
            },
            {
              name: "Stock Market Operations",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/Stock%20Marketing%20Operations.pdf",
            },
            {
              name: "Investment Planning",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/Investment%20Planning.pdf",
            },
            {
              name: "Digital Literacy",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/Digital%20Literacy.pdf",
            },
          ],
        },
        {
          name: "III Semester Skill Courses",
          semesters: [
            {
              name: "Business Forecasting",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/Skill%20Courses/Business%20Forecasting.pdf",
            },
            {
              name: "Project Management",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/Skill%20Courses/Project%20Management.pdf",
            },
            {
              name: "Information and Communication Technology",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/Skill%20Courses/Information%20and%20Communication%20Technology.pdf",
            },
            {
              name: "Data Analysis",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/Skill%20Courses/Data%20Analysis.pdf",
            },
          ],
        },
        {
          name: "IV Semester Skill Courses",
          semesters: [
            {
              name: "Tourism Guidance",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/Skill%20Courses/IVSemester/Tourism%20Guidance.pdf",
            },
            {
              name: "Design Thinking",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/Skill%20Courses/IVSemester/Design%20Thinking.pdf",
            },
            {
              name: "Digital Marketing",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/Skill%20Courses/IVSemester/Digital%20Marketing.pdf",
            },
            {
              name: "Cyber Security",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/Skill%20Courses/IVSemester/Cyber%20Security.pdf",
            },
          ],
        },
      ],
      "B.Sc Subjects": [
        {
          name: "Animation",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/allsem/Animation.pdf",
            },
          ],
        },
        {
          name: "Aquaculture",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/allsem/Aquaculture.pdf",
            },
          ],
        },
        {
          name: "Artificial Intelligence",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/allsem/Artificial%20Intelligence.pdf",
            },
          ],
        },
        {
          name: "Agriculture and Rural Development",
          semesters: [
            {
              name: "Syllabus (1 to 4 Semesters)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/AGRICULTURE%20AND%20RURAL%20DEVELOPMENT.pdf",
            },
          ],
        },
        {
          name: "Bio-Chemistry",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/allsem/Bio%20Chemistry020725.pdf",
            },
          ],
        },
        {
          name: "Bio-Technology",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/allsem/Bio%20Technology.pdf",
            },
          ],
        },
        {
          name: "Botany",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/allsem/Botany231224.pdf",
            },
          ],
        },
        {
          name: "Chemistry",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/allsem/Chemistry.pdf",
            },
          ],
        },
        {
          name: "Computer Science",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/allsem/Computer%20Science%20Major.pdf",
            },
          ],
        },
        {
          name: "Cyber Forensic",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/allsem/Cyber%20Forensics.pdf",
            },
          ],
        },
        {
          name: "Data Science",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/allsem/Data%20Science.pdf",
            },
          ],
        },
        {
          name: "Electronics",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/allsem/Electronics.pdf",
            },
          ],
        },
        {
          name: "Fisheries",
          semesters: [
            {
              name: "Syllabus (1 to 4 Semesters)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/Fisheries.pdf",
            },
          ],
        },
        {
          name: "Food Science and Nutrition",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/allsem/Food%20Science%20and%20Nutrition.pdf",
            },
          ],
        },
        {
          name: "Food Science and Technology",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/allsem/Food%20Science%20&%20Technology.pdf",
            },
          ],
        },
        {
          name: "Forensic Science",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/allsem/Forensic%20Science.pdf",
            },
          ],
        },
        {
          name: "Geology",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/allsem/Geology.pdf",
            },
          ],
        },
        {
          name: "Human Genetics",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/allsem/Human%20Genetics1.pdf",
            },
          ],
        },
        {
          name: "Mathematics",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/allsem/Mathematics.%20(2).pdf",
            },
          ],
        },
        {
          name: "Micro-Biology",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/allsem/MICROBIOLOGY-1.pdf",
            },
          ],
        },
        {
          name: "Physics",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/allsem/Physics.pdf",
            },
          ],
        },
        {
          name: "Statistics",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/allsem/STATISTICS.pdf",
            },
          ],
        },
        {
          name: "Zoology",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/allsem/Zoology.pdf",
            },
          ],
        },
      ],
      "B.A Subjects": [
        {
          name: "Human Resource Management",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BA/Human%20Resource%20Management.pdf",
            },
          ],
        },
        {
          name: "Special Telugu",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BA/Special%20Telugu%20%20Major.pdf",
            },
          ],
        },
        {
          name: "Special English",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BA/Special%20English.pdf",
            },
          ],
        },
        {
          name: "Social Work",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BA/Social%20Work.pdf",
            },
          ],
        },
        {
          name: "Public Administration",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BA/Public%20Administration.pdf",
            },
          ],
        },
        {
          name: "Political Science",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BA/Political%20Science.pdf",
            },
          ],
        },
        {
          name: "Philosophy",
          semesters: [
            {
              name: "Syllabus (1 to 4 Semester)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BA/Philosophy%20I-V%20Sem.pdf",
            },
          ],
        },
        {
          name: "History",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BA/B.A.%20Honours%20in%20History.pdf",
            },
          ],
        },
        {
          name: "Economics",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BA/Economics%20Major.pdf",
            },
            {
              name: "Revised Syllabus (2024-25)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BA/B.A.%20Honours%20in%20Economics%20(Major).pdf",
            },
          ],
        },
      ],
      "B.Com Subjects": [
        {
          name: "General",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BCom/B.Com.%20General3.pdf",
            },
          ],
        },
        {
          name: "Computer Applications",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BCom/B.Com.%20Computer%20Applications.pdf",
            },
          ],
        },
        {
          name: "Banking Financial Services & Insurance (BFSI)",
          semesters: [
            {
              name: "I & II Semester Syllabus",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BCom/B.Com%20BFSI%201&2%20sem.pdf",
            },
          ],
        },
      ],
      "BBA Subjects": [
        {
          name: "Digital Marketing",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BBA/BBA%20DIGITAL%20MARKETING.pdf",
            },
          ],
        },
        {
          name: "Business Administration",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BBA/B.B.A.%20Business%20Administration.pdf",
            },
          ],
        },
        {
          name: "Business Analytics",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BBA/B.B.A.%20Business%20Analytics1.pdf",
            },
          ],
        },
      ],
      "BCA Subjects": [
        {
          name: "Data Science",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BCA/B.C.A.%20DATA%20SCIENCE.pdf",
            },
          ],
        },
        {
          name: "Computer Applications",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BCA/B.C.A.%20%20Computer%20Applications.pdf",
            },
          ],
        },
      ],
      "B.Voc Subjects": [
        {
          name: "Medical Image Technology",
          semesters: [
            {
              name: "Syllabus (1 to 4 Semester)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BVoc/Medical%20Image%20Technology13.07.2025.pdf",
            },
          ],
        },
        {
          name: "Horticulture",
          semesters: [
            {
              name: "Syllabus (1 to 4 Semesters)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BVoc/B.Voc%20Horticulture%20I%20to%20V%20SEM.pdf",
            },
          ],
        },
        {
          name: "Food Technology",
          semesters: [
            {
              name: "Syllabus (2023-24)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BVoc/Single%20Major%20B.Voc.%20Food%20Technology%20(w.e.f2023-24A.B).pdf",
            },
          ],
        },
        {
          name: "Agriculture",
          semesters: [
            {
              name: "Syllabus (1 to 4 Semesters)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BVoc/B%20Voc%20-%20Agriculture%20I-IV%20Sem.pdf",
            },
          ],
        },
        {
          name: "Critical Care Management",
          semesters: [
            {
              name: "Syllabus (1 to 4 Semesters)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BVoc/B.Voc.%20Critical%20Care%20Management%20%20I-IV%20Sem.pdf",
            },
          ],
        },
        {
          name: "Health Care & Nursing",
          semesters: [
            {
              name: "I Semester Syllabus",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/majorsemII/BVoc/B.Voc.%20Honours%20Health%20Care%20&%20Nursing.pdf",
            },
          ],
        },
      ],
      "UG Minor Courses": [
        {
          name: "Science Minor Courses",
          semesters: [
            {
              name: "Animation",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/54%20Animation%20MINOR.pdf",
            },
            {
              name: "Applied Mathematics",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/APPLIED%20MATHEMATICS.pdf",
            },
            {
              name: "Biochemistry",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/48%20Biochemistry%20Minor.pdf",
            },
            {
              name: "Biotechnology",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/BIOTECHNOLOGY%20MINOR.pdf",
            },
            {
              name: "Botany",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/47%20BOTANY%20Minor.pdf",
            },
            {
              name: "Chemistry",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/46%20CHEMISTRY%20Minor.pdf",
            },
            {
              name: "Computer Science",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/Computer%20Science%20Minor.pdf",
            },
            {
              name: "Cyber Forensics",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/53%20CYBER%20FORENSICS%20MINOR.pdf",
            },
            {
              name: "Data Science",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/30%20DATA%20SCIENCE%20MINOR.pdf",
            },
            {
              name: "Electronics",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/42%20ELECTRONICS%20MINOR.pdf",
            },
            {
              name: "Food Science & Technology",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/34%20FOOD%20SCIENCE%20&%20TECHNOLOGY%20MINOR.pdf",
            },
            {
              name: "Forensic Science",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/52%20Forensic%20Science%20MINOR.pdf",
            },
            {
              name: "Geology",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/38%20GEOLOGY%20MINOR.pdf",
            },
            {
              name: "Human Genetics",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/51%20HUMAN%20GENETICS%20MINOR.pdf",
            },
            {
              name: "Microbiology",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/44%20MICROBIOLOGY%20Minor.pdf",
            },
            {
              name: "Mathematics",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/50%20MATHEMATICS%20MINOR.pdf",
            },
            {
              name: "Physics",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/41%20PHYSICS%20MINOR.pdf",
            },
            {
              name: "Statistics",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/STATISTICS%20MINOR.pdf",
            },
            {
              name: "Zoology",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/43%20ZOOLOGY%20MINOR.pdf",
            },
            {
              name: "Cloud Computing (for Computer Science Major)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/Cloud%20Computing%20(for%20Computer%20Science%20Major).pdf",
            },
            {
              name: "Cloud Computing (for Non Computer Science Major)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/Cloud%20Computing%20(for%20Non%20Computer%20Science%20Major).pdf",
            },
          ],
        },
        {
          name: "Arts Minor Courses",
          semesters: [
            {
              name: "Accounting",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/ACCOUNTING.pdf",
            },
            {
              name: "Commerce",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/COMMERCE.pdf",
            },
            {
              name: "Financial Management",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/23%20Financial%20Management%20Minors.pdf",
            },
            {
              name: "Insurance Management",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/INSURANCE%20MANAGEMENT.pdf",
            },
            {
              name: "Economics",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/8%20Economics%20Minor.pdf",
            },
            {
              name: "History",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/7%20HISTORY%20%20Minor.pdf",
            },
            {
              name: "Human Resource Management",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/11Human%20Resource%20Management%20Minors.pdf",
            },
            {
              name: "Political Science",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/6%20Political%20Science%20Minor.pdf",
            },
            {
              name: "Public Administration",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/4%20Public%20Administration%20Minor.pdf",
            },
            {
              name: "Social Work",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/2%20Social%20Work%20Minor.pdf",
            },
            {
              name: "Special English",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/Special%20English.pdf",
            },
            {
              name: "Special Telugu",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/Telugu.pdf",
            },
            {
              name: "Business Management",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/76%20Business%20Management%20MINOR.pdf",
            },
            {
              name: "Digital Marketing",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/83%20DIGITAL%20MARKETING%20MINOR.pdf",
            },
            {
              name: "Finance (For Commerce and other Majors)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/Finance.pdf",
            },
            {
              name: "Marketing",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2023-24/Marketing.pdf",
            },
          ],
        },
      ],
    },
    "2020-21 Onwards": {
      Languages: [
        {
          name: "English",
          semesters: [
            {
              name: "Syllabus (2016-17)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/English.pdf",
            },
            {
              name: "Syllabus (2020-21)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2021/LANGUAGE-%20ENGLISH-2020-21.pdf",
            },
          ],
        },
        {
          name: "Telugu",
          semesters: [
            {
              name: "Syllabus (2016-17)",
              syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/Telugu.pdf",
            },
            {
              name: "Syllabus (2020-21)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2021/LANGUAGE-GENERAL-TELUGU-2020-21.pdf",
            },
          ],
        },
        {
          name: "Sanskrit",
          semesters: [
            {
              name: "Syllabus (2016-17)",
              syllabus:
                "https://aknu.edu.in/Academics/links/Syllabus/UG/2020-21/Languages/Sanskrit_2016-17.pdf",
            },
            {
              name: "Syllabus (2020-21)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2021/LANGUAGE-SANSKRIT-2020-21.pdf",
            },
          ],
        },
        {
          name: "Hindi",
          semesters: [
            {
              name: "Syllabus (2016-17)",
              syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/Hindi.pdf",
            },
            {
              name: "Syllabus (2020-21)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2021/LANGUAGE-General%20HINDI-2020-21.pdf",
            },
          ],
        },
        {
          name: "Urdu",
          semesters: [
            {
              name: "Syllabus (2016-17)",
              syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/Urdu.pdf",
            },
            {
              name: "Syllabus (2020-21)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2021/LANGUAGE%20-%20URDU%202020-21.pdf",
            },
          ],
        },
      ],
      "Foundation Courses": [
        {
          name: "Life Skill & Skill Development Courses",
          semesters: [
            {
              name: "Syllabus (2020-21)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/Foundation%20Courses%202016-17.pdf",
            },
          ],
        },
      ],
      "B.A Subjects": [
        {
          name: "Computer Applications",
          semesters: [
            {
              name: "Syllabus (2016-17)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/BA/BA%20Computer%20Applications%202016-17.pdf",
            },
            {
              name: "Syllabus (2020-21 I-V sem)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2021/III%20yr/B.%20A%20-%20Computer%20Applications.pdf",
            },
          ],
        },
        {
          name: "Economics",
          semesters: [
            {
              name: "Syllabus (2016-17)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/BA/BA%20Economics%202016-17.pdf",
            },
            {
              name: "Syllabus (2020-21)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2021/BA/BA-ECONOMICS-2020-21.pdf",
            },
            {
              name: "V Semester Syllabus",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2021/III%20yr/ECONOMICS.pdf",
            },
          ],
        },
        {
          name: "Geography",
          semesters: [
            {
              name: "2016-17",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/BA/BA%20Geography%202016-17.pdf",
            },
            {
              name: "2020-21",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2021/BA/B.A-GEOGRAPHY-2020-21-1.pdf",
            },
            {
              name: "2020-21 (V sem)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2021/III%20yr/Geography%20V%20Sem.pdf",
            },
          ],
        },
        {
          name: "History",
          semesters: [
            {
              name: "2016-17",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/BA/BA%20History%202016-17.pdf",
            },
            {
              name: "2020-21",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2021/BA/BA-HISTORY-2020-21.pdf",
            },
            {
              name: "2020-21 (V sem)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2021/III%20yr/History.pdf",
            },
          ],
        },
        {
          name: "Human Resource Management",
          semesters: [
            {
              name: "2016-17",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/BA/BA%20HRM%202016-17.pdf",
            },
            {
              name: "2020-21",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2021/BA/B.A-Human%20Resource%20Management-2020-21.pdf",
            },
            {
              name: "2020-21 (V sem)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2021-22/Human%20Resource%20Management.pdf",
            },
          ],
        },
        {
          name: "Journalism & Mass Communication",
          semesters: [
            {
              name: "2016-17",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/BA/BA%20Journalism%202016-17.pdf",
            },
            {
              name: "2017-18",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/BA/BA%20Journalism%20and%20Mass%20Communication%202017-18.pdf",
            },
            {
              name: "2020-21",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2021/BA/B.A-Journalism%20and%20Mass%20Communication-2020-21.pdf",
            },
            {
              name: "2020-21 (V sem)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2021/III%20yr/Journalism_5th%20SEM.pdf",
            },
          ],
        },
        {
          name: "Mathematics",
          semesters: [
            {
              name: "2016-17",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/BA/BA%20Maths%202016-17.pdf",
            },
            {
              name: "2020-21 (I-IV sem)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2021/III%20yr/BA-B.Sc%20Mathematics%20I-IV%20Sem.pdf",
            },
            {
              name: "2020-21 (V sem)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2021/BA/Mathematics_REVISED_FINAL20-09-2022.pdf",
            },
          ],
        },
        {
          name: "Political Science",
          semesters: [
            {
              name: "2016-17",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/BA/BA%20Political%20Science%202017-18.pdf",
            },
            {
              name: "2020-21",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2021/BA/B.A-Political%20Science-2020-21.pdf",
            },
            {
              name: "2020-21(I-V sem)",
              syllabus:
                "https://aknu.edu.in/Academics/links/AAF/UG/2021/III%20yr/Local%20Self%20Government%20vsem.pdf",
            },
            { name: "2020-21 (V sem)", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/2021/III%20yr/POLITICAL%20SCIENCE.pdf" },
          ],
        },
        {
          name: "Psychology",
          semesters: [
            { name: "2016-17", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/BA/BA%20Psychology%202016-17.pdf" },
            { name: "2020-21", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/2021/BA/B.A%20-Psychology%20-2020-21.pdf" },
            { name: "2020-21 (V sem)", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/2021/III%20yr/B.A%20-%20Psychology%20V%20Sem.pdf" },
          ],
        },
        {
          name: "Public Administration",
          semesters: [
            { name: "2016-17", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/BA/BA%20Public%20Administration%202016-17.pdf" },
            { name: "2020-21", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/2021/BA/B.A-Public%20Administration-2020-21.pdf" },
            { name: "2020-21 (V sem)", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/2021/III%20yr/B.A%20-%20PUBLIC%20ADMINISTRATION.pdf" },
          ],
        },
        {
          name: "Social Work",
          semesters: [
            { name: "2016-17", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/BA/BA%20SocialWork%202016-17.pdf" },
            { name: "2020-21", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/2021/BA/B.A%20Social%20Work-2020-21.pdf" },
            { name: "2020-21 (V sem)", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/2021/III%20yr/Social%20Work.pdf" },
          ],
        },
        {
          name: "Sociology",
          semesters: [
            { name: "2016-17", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/BA/BA%20Sociology%202016-17.pdf" },
            { name: "2020-21", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/2021/BA/B.A-Sociology-2020-21.pdf" },
            { name: "2020-21 (V sem)", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/2021/III%20yr/sociology.pdf" },
          ],
        },
        {
          name: "Special English",
          semesters: [
            { name: "2016-17", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/BA/BA%20Special%20Englsih%202016-17.pdf" },
            { name: "2020-21", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/2021/BA/B.A-Special%20Englisg-2020-21%20Revised.pdf" },
            { name: "2020-21 (V sem)", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/2021/III%20yr/Special%20English%20V%20Sem.pdf" },
          ],
        },
        {
          name: "Special Telugu",
          semesters: [
            { name: "2016-17", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/BA/BA%20Special%20Telugu%202016-17.pdf" },
            { name: "2020-21", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/2021/BA/B.A-Special%20Telugu-2020-21.pdf" },
            { name: "2020-21 (V sem)", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/2021/III%20yr/special%20telugu%20final.pdf" },
          ],
        },
        {
          name: "Tourism and Travel Management",
          semesters: [
            { name: "2020-21", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/2021/BA/B.A-Tourism%20and%20Travel%20Mgt-2020-21(New%20course).pdf" },
            { name: "2020-21 (V sem)", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/2021/III%20yr/B.A%20Tourism%20and%20Travel%20Management(24.01.2023).pdf" },
          ],
        },
        {
          name: "English for Digital Age",
          semesters: [{ name: "2020-21", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/2021/BA/B.A%20-%20English%20for%20Digital%20Age-2020-21(New%20course).pdf" }],
        },
        {
          name: "Philosophy",
          semesters: [
            { name: "2020-21", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/2021/BA/16%20B.A%20PHILOSOPHY%20-2020-21.pdf" },
            { name: "2020-21 (V sem)", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/2021/III%20yr/Philosophy.pdf" },
          ],
        },
        {
          name: "BA OL(Telugu)",
          semesters: [
            { name: "2017-18", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/BA/BA%20OL%20Telugu%202017-18.pdf" },
            { name: "2020-21", syllabus: "https://aknu.edu.in/Academics/links/AAF/UG/2021/BA/B.A%20Oriental%20Language%20-%202020-21.pdf" },
          ],
        },
      ],
      "B.Com": [
        {
          name: "B.Com(Computer Applications)",
          semesters: [
            { name: "2016-17", syllabus: "#" },
            { name: "2017-18", syllabus: "#" },
            { name: "2020-21", syllabus: "#" },
            { name: "2020-21 (V sem)", syllabus: "#" },
          ],
        },
        {
          name: "B.Com (General)",
          semesters: [
            { name: "2016-17", syllabus: "#" },
            { name: "2020-21", syllabus: "#" },
            { name: "2020-21 (V sem)", syllabus: "#" },
          ],
        },
        {
          name: "B.Com - Taxation & Accounting",
          semesters: [
            { name: "2020-21", syllabus: "#" },
            { name: "2020-21 (V sem)", syllabus: "#" },
          ],
        },
      ],
      "B.Sc": [
        {
          name: "Animation",
          semesters: [
            { name: "2016-17", syllabus: "#" },
            { name: "2017-18 (II,III)", syllabus: "#" },
            { name: "2018-19 (I)", syllabus: "#" },
            { name: "2020-21 (I-V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Artificial Intelligence and Robotics",
          semesters: [
            { name: "2019-20", syllabus: "#" },
            { name: "2020-21 (I-V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Analytical chemistry",
          semesters: [{ name: "2020-21", syllabus: "#" }],
        },
        {
          name: "Aquaculture Technology",
          semesters: [{ name: "2020-21 (I-V sem)", syllabus: "#" }],
        },
        {
          name: "Biochemistry",
          semesters: [
            { name: "2016-17", syllabus: "#" },
            { name: "2020-21 (I-IV sem)", syllabus: "#" },
            { name: "2020-21 (V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Biotechnology",
          semesters: [
            { name: "2016-17", syllabus: "#" },
            { name: "2020-21 (I-V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Forestry",
          semesters: [
            { name: "2020-21 (I-IV sem)", syllabus: "#" },
            { name: "2020-21 (V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Botany",
          semesters: [
            { name: "2016-17", syllabus: "#" },
            { name: "2020-21 (I-V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Chemistry",
          semesters: [
            { name: "2016-17", syllabus: "#" },
            { name: "2020-21 (I-IV sem)", syllabus: "#" },
            { name: "2020-21 (V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Computer Applications",
          semesters: [
            { name: "2016-17", syllabus: "#" },
            { name: "2020-21 (I-V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Computer Science",
          semesters: [
            { name: "2016-17", syllabus: "#" },
            { name: "2020-21 (I-V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Data Science",
          semesters: [
            { name: "2019-20", syllabus: "#" },
            { name: "2020-21 (I-V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Economics",
          semesters: [
            { name: "2016-17", syllabus: "#" },
            { name: "2020-21", syllabus: "#" },
          ],
        },
        {
          name: "Internet of Things (IoT)",
          semesters: [{ name: "2020-21 (I-V sem)", syllabus: "#" }],
        },
        {
          name: "Electronics",
          semesters: [
            { name: "2016-17", syllabus: "#" },
            { name: "2020-21 (I-V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Film Studies",
          semesters: [{ name: "2020-21 (I-V sem)", syllabus: "#" }],
        },
        {
          name: "Fisheries",
          semesters: [
            { name: "2018-19", syllabus: "#" },
            { name: "2020-21 (I-V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Food Technology",
          semesters: [
            { name: "2016-17", syllabus: "#" },
            { name: "2020-21 (I-V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Forensic Science",
          semesters: [
            { name: "2017-18", syllabus: "#" },
            { name: "2018-19", syllabus: "#" },
            { name: "2020-21 (I-V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Geography",
          semesters: [
            { name: "2016-17", syllabus: "#" },
            { name: "2020-21", syllabus: "#" },
          ],
        },
        { name: "Geology", semesters: [{ name: "2017-18", syllabus: "#" }] },
        {
          name: "Horticulture",
          semesters: [
            { name: "2017-18", syllabus: "#" },
            { name: "2020-21 (I-V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Human Genetics",
          semesters: [
            { name: "2016-17", syllabus: "#" },
            { name: "2020-21 (I-IV sem)", syllabus: "#" },
            { name: "2020-21 (V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Mathematics",
          semesters: [
            { name: "2016-17", syllabus: "#" },
            { name: "2020-21 (I-IV sem)", syllabus: "#" },
            { name: "2020-21 (V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Microbiology",
          semesters: [
            { name: "2016-17", syllabus: "#" },
            { name: "2020-21 (I-IV sem)", syllabus: "#" },
            { name: "2020-21 (V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Physics",
          semesters: [
            { name: "2016-17", syllabus: "#" },
            { name: "2020-21 (I-V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Statistics",
          semesters: [
            { name: "2016-17", syllabus: "#" },
            { name: "2020-21 (I-V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Zoology",
          semesters: [
            { name: "2016-17", syllabus: "#" },
            { name: "2020-21 (I-V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Cyber Forensics",
          semesters: [{ name: "2020-21 (I-V sem)", syllabus: "#" }],
        },
      ],
      "B.Voc": [
        {
          name: "Agriculture",
          semesters: [
            { name: "2019-20", syllabus: "#" },
            { name: "2020-21", syllabus: "#" },
            { name: "2020-21 (V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Agriculture & Entrepreneurship",
          semesters: [
            { name: "2020-21", syllabus: "#" },
            { name: "2020-21 (V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Critical Care Management",
          semesters: [
            { name: "2020-21", syllabus: "#" },
            { name: "2020-21 (V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Fisheries",
          semesters: [
            { name: "2020-21", syllabus: "#" },
            { name: "2020-21 (V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Food Science and Nutrition",
          semesters: [
            { name: "2020-21", syllabus: "#" },
            { name: "2020-21 (V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Food Technology",
          semesters: [
            { name: "2019-20", syllabus: "#" },
            { name: "2020-21", syllabus: "#" },
            { name: "2020-21 (V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Horticulture",
          semesters: [
            { name: "2019-20", syllabus: "#" },
            { name: "2020-21", syllabus: "#" },
            { name: "2020-21 (V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Industrial Aquaculture & Fisheries",
          semesters: [
            { name: "2020-21", syllabus: "#" },
            { name: "2020-21 (V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Medical Image Technology",
          semesters: [
            { name: "2020-21", syllabus: "#" },
            { name: "2020-21 (V sem)", syllabus: "#" },
          ],
        },
        {
          name: "Medical Technology",
          semesters: [
            { name: "2020-21", syllabus: "#" },
            { name: "2020-21 (V sem)", syllabus: "#" },
          ],
        },
        {
          name: "NSQF - Mushroom Cultivation",
          semesters: [{ name: "2020-21", syllabus: "#" }],
        },
        {
          name: "NSQF - Aquaculture Feed",
          semesters: [{ name: "2020-21", syllabus: "#" }],
        },
        {
          name: "NSQF - Counselling skills",
          semesters: [{ name: "2020-21", syllabus: "#" }],
        },
        {
          name: "UGD - Medical Lab Technology",
          semesters: [{ name: "2020-21", syllabus: "#" }],
        },
      ],
      BBA: [
        {
          name: "BBA",
          semesters: [
            { name: "2016-17", syllabus: "#" },
            { name: "2020-21", syllabus: "#" },
            { name: "2020-21 (V sem)", syllabus: "#" },
          ],
        },
        {
          name: "BBA(Digital Marketing)",
          semesters: [
            { name: "2019-20", syllabus: "#" },
            { name: "2020-21", syllabus: "#" },
            { name: "2020-21 (V sem)", syllabus: "#" },
          ],
        },
      ],
      BCA: [
        {
          name: "BCA",
          semesters: [
            { name: "2016-17", syllabus: "#" },
            { name: "2020-21", syllabus: "#" },
            { name: "2020-21 (V sem)", syllabus: "#" },
          ],
        },
      ],
      "B.Pharmacy": [
        { name: "B.Pharmacy", semesters: [{ name: "2019-20", syllabus: "#" }] },
      ],
      Law: [
        {
          name: "3 Years Course(LLB)",
          semesters: [{ name: "Course Structure & Syllabus", syllabus: "#" }],
        },
        {
          name: "5 Years Course(B.A LLB)",
          semesters: [{ name: "Course Structure & Syllabus", syllabus: "#" }],
        },
        {
          name: "5 Years Course(B.B.A LLB)",
          semesters: [{ name: "Course Structure & Syllabus", syllabus: "#" }],
        },
      ],
    },
    Engineering: {
      "B.Tech": [
        {
          name: "Civil Engineering (2023-24)",
          semesters: [{ name: "I & II Year", syllabus: "#" }],
        },
        {
          name: "Computer Science Engineering (2023-24)",
          semesters: [{ name: "Syllabus", syllabus: "#" }],
        },
        {
          name: "Electronics & Communication Engineering (2023-24)",
          semesters: [{ name: "I & II Year", syllabus: "#" }],
        },
        {
          name: "Electronics & Instrumentation Engineering (2023-24)",
          semesters: [{ name: "Syllabus", syllabus: "#" }],
        },
        {
          name: "Mechanical Engineering (2023-24)",
          semesters: [{ name: "I & II Year", syllabus: "#" }],
        },
        {
          name: "Civil Engineering (2020-21)",
          semesters: [{ name: "Syllabus", syllabus: "#" }],
        },
        {
          name: "Computer Science Engineering (2020-21)",
          semesters: [{ name: "Syllabus", syllabus: "#" }],
        },
        {
          name: "Electronics & Communication Engineering (2020-21)",
          semesters: [{ name: "Syllabus", syllabus: "#" }],
        },
        {
          name: "Electronics & Instrumentation Engineering (2020-21)",
          semesters: [{ name: "Syllabus", syllabus: "#" }],
        },
        {
          name: "Mechanical Engineering (2020-21)",
          semesters: [{ name: "Syllabus", syllabus: "#" }],
        },
        {
          name: "Civil Engineering (2019-20)",
          semesters: [
            { name: "I-II Sem", syllabus: "#" },
            { name: "III-IV Sem", syllabus: "#" },
            { name: "V-VIII Sem", syllabus: "#" },
          ],
        },
        {
          name: "Computer Science Engineering (2019-20)",
          semesters: [
            { name: "I-II Sem", syllabus: "#" },
            { name: "III-VIII Sem", syllabus: "#" },
          ],
        },
        {
          name: "Electronics & Communication Engineering (2019-20)",
          semesters: [
            { name: "I-II Sem", syllabus: "#" },
            { name: "III-VIII Sem", syllabus: "#" },
          ],
        },
        {
          name: "Mechanical Engineering (2019-20)",
          semesters: [
            { name: "I-II Sem", syllabus: "#" },
            { name: "III-VIII Sem", syllabus: "#" },
          ],
        },
        {
          name: "Computer Science & Engineering (2017-18)",
          semesters: [
            { name: "I-I Syllabus", syllabus: "#" },
            { name: "I-I Model Papers", syllabus: "#" },
            { name: "I-II Syllabus", syllabus: "#" },
            { name: "I-II Model Papers", syllabus: "#" },
          ],
        },
        {
          name: "Information Technology (2017-18)",
          semesters: [
            { name: "II-I Syllabus", syllabus: "#" },
            { name: "II-II Syllabus", syllabus: "#" },
            { name: "III-I Syllabus", syllabus: "#" },
            { name: "III-II Syllabus", syllabus: "#" },
          ],
        },
        {
          name: "Electronics & Communication Engineering (2017-18)",
          semesters: [
            { name: "I-I Syllabus", syllabus: "#" },
            { name: "I-I Model Papers", syllabus: "#" },
            { name: "I-II Syllabus", syllabus: "#" },
            { name: "I-II Model Papers", syllabus: "#" },
          ],
        },
        {
          name: "Electronics & Instrumentation Engineering (2017-18)",
          semesters: [
            { name: "I-I Syllabus", syllabus: "#" },
            { name: "I-I Model Papers", syllabus: "#" },
            { name: "I-II Syllabus", syllabus: "#" },
            { name: "I-II Model Papers", syllabus: "#" },
          ],
        },
        {
          name: "Computer Science & Engineering (2016-17)",
          semesters: [
            { name: "II-I Syllabus", syllabus: "#" },
            { name: "II-I Model Papers", syllabus: "#" },
            { name: "II-II Syllabus", syllabus: "#" },
            { name: "II-II Model Papers", syllabus: "#" },
            { name: "III-I Syllabus", syllabus: "#" },
            { name: "III-II Syllabus", syllabus: "#" },
            { name: "IV-I & II Syllabus", syllabus: "#" },
          ],
        },
        {
          name: "Electronics & Instrumentation Engineering (2016-17)",
          semesters: [
            { name: "II-I Syllabus", syllabus: "#" },
            { name: "II-I Model Papers", syllabus: "#" },
            { name: "II-II Syllabus", syllabus: "#" },
            { name: "II-II Model Papers", syllabus: "#" },
            { name: "III-I Syllabus", syllabus: "#" },
            { name: "III-I Model Papers", syllabus: "#" },
            { name: "III-II Syllabus", syllabus: "#" },
            { name: "III-II Model Papers", syllabus: "#" },
            { name: "IV-I & II Syllabus", syllabus: "#" },
            { name: "IV-I Model Papers", syllabus: "#" },
            { name: "IV-II Model Papers", syllabus: "#" },
          ],
        },
      ],
    },
  };

  // State management
  const [activeYear, setActiveYear] = useState("2023-24 Onwards");
  const [activeDepartment, setActiveDepartment] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedCourses, setExpandedCourses] = useState({});
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Toggle course expansion
  const toggleCourse = (courseName) => {
    setExpandedCourses((prev) => ({
      ...prev,
      [courseName]: !prev[courseName],
    }));
  };

  // Filter courses based on search
  const filteredDepartments = Object.keys(coursesByYear[activeYear]).filter(
    (dept) => {
      if (!activeDepartment) return true;
      return dept === activeDepartment;
    }
  );

  // Get all unique departments across years for filter
  const allDepartments = Array.from(
    new Set(Object.values(coursesByYear).flatMap((year) => Object.keys(year)))
  );

  // ===================== Link After Hash
  useEffect(() => {
    const hash = window.location.hash.slice(1); // remove "#"
    if (hash) {
      const params = new URLSearchParams(hash);
      const year = params.get("year");
      const dept = params.get("dept");
      const search = params.get("q");
      console.log("UGUG",year, dept,search)

      if (year) setActiveYear(year);
      if (dept) setActiveDepartment(dept);
      if (search) setSearchQuery(search);
    }
  }, []);

  // 🔹 Update hash when state changes
  useEffect(() => {
    const params = new URLSearchParams();
    if (activeYear) params.set("year", activeYear);
    if (activeDepartment) params.set("dept", activeDepartment);
    if (searchQuery) params.set("q", searchQuery);

    window.location.hash = params.toString();
  }, [activeYear, activeDepartment, searchQuery]);
  // ======================

  return (
    <div className="min-h-screen bg-teal-50">
      {/* Header */}
      <header className="bg-teal-800 text-white py-6 shadow-lg">
        <div className="container text-center mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-bold">
            Adikavi Nannaya University
          </h1>
          <p className="mt-2 text-teal-200">
            Undergraduate Syllabus Repository
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-16  py-8">
        {/* Year Selection */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-teal-900 mb-4">
            Select Academic Year
          </h2>
          <div className="flex flex-wrap gap-2">
            {Object.keys(coursesByYear).map((year) => (
              <button
                key={year}
                onClick={() => {
                  setActiveYear(year);
                  setActiveDepartment(null);
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeYear === year
                    ? "bg-teal-600 text-white shadow-md"
                    : "bg-white text-teal-800 hover:bg-teal-100"
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 bg-white rounded-xl shadow-sm p-4">
          {/* Search */}
          <div className="flex-1 relative mb-6">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiSearch className="text-teal-600" />
            </div>
            <input
              type="text"
              placeholder="Search courses..."
              className="w-full pl-10 pr-4 py-2 border border-teal-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex flex-col md:flex-row gap-4">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="md:hidden flex items-center justify-center gap-2 px-4 py-2 bg-teal-100 text-teal-800 rounded-lg"
            >
              <FiFilter /> Departments
            </button>

            {/* Desktop Department Filter */}
            <div className="hidden md:flex flex-wrap gap-2">
              <button
                onClick={() => setActiveDepartment(null)}
                className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
                  !activeDepartment
                    ? "bg-teal-600 text-white"
                    : "bg-teal-100 text-teal-800"
                }`}
              >
                <FiBook /> All Departments
              </button>
              {allDepartments.map((dept) => (
                <button
                  key={dept}
                  onClick={() =>
                    setActiveDepartment(dept === activeDepartment ? null : dept)
                  }
                  disabled={!coursesByYear[activeYear][dept]}
                  className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
                    activeDepartment === dept
                      ? "bg-teal-600 text-white"
                      : coursesByYear[activeYear][dept]
                        ? "bg-teal-100 text-teal-800"
                        : "bg-gray-100 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Filters Modal */}
        {mobileFiltersOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md max-h-[80vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-teal-900">
                    Filter Departments
                  </h3>
                  <button
                    onClick={() => setMobileFiltersOpen(false)}
                    className="text-gray-500"
                  >
                    <FiX size={24} />
                  </button>
                </div>
                <div className="space-y-2">
                  <button
                    onClick={() => {
                      setActiveDepartment(null);
                      setMobileFiltersOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-lg ${
                      !activeDepartment
                        ? "bg-teal-600 text-white"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    All Departments
                  </button>
                  {allDepartments.map((dept) => (
                    <button
                      key={dept}
                      onClick={() => {
                        setActiveDepartment(dept);
                        setMobileFiltersOpen(false);
                      }}
                      disabled={!coursesByYear[activeYear][dept]}
                      className={`w-full text-left px-4 py-3 rounded-lg ${
                        activeDepartment === dept
                          ? "bg-teal-600 text-white"
                          : coursesByYear[activeYear][dept]
                            ? "bg-gray-100 text-gray-800"
                            : "bg-gray-50 text-gray-400 cursor-not-allowed"
                      }`}
                    >
                      {dept}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Courses List */}
        <div className="space-y-6">
          {filteredDepartments.map((department) => (
            <div
              key={department}
              className="bg-white rounded-xl shadow-sm overflow-hidden"
            >
              <div className="bg-teal-700 text-white px-6 py-4">
                <h2 className="text-xl font-semibold">{department}</h2>
              </div>
              <div className="divide-y divide-teal-100">
                {coursesByYear[activeYear][department]
                  .filter(
                    (course) =>
                      searchQuery === "" ||
                      course.name
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase())
                  )
                  .map((course) => (
                    <div key={course.name} className="p-6">
                      <div
                        className="flex justify-between items-center cursor-pointer"
                        onClick={() => toggleCourse(course.name)}
                      >
                        <h3 className="text-lg font-medium text-teal-900">
                          {course.name}
                        </h3>
                        <button className="text-teal-600">
                          {expandedCourses[course.name] ? (
                            <FiChevronUp />
                          ) : (
                            <FiChevronDown />
                          )}
                        </button>
                      </div>

                      {expandedCourses[course.name] && (
                        <div className="mt-4 pl-2 border-l-2 border-teal-200">
                          {course.semesters.length === 0 ? (
                            <p className="text-gray-500 italic">
                              Syllabus not available
                            </p>
                          ) : (
                            <div className="space-y-4">
                              {course.semesters.map((sem, index) => (
                                <div key={index} className="mb-4">
                                  <a
                                    href={sem.syllabus}
                                    className="flex items-center gap-2 px-4 py-2 bg-teal-50 hover:bg-teal-100 rounded-lg border border-teal-200"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    <FiDownload className="text-teal-600" />
                                    <span>{sem.name}</span>
                                  </a>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredDepartments.length === 0 ||
        filteredDepartments.every(
          (dept) =>
            coursesByYear[activeYear][dept].filter(
              (course) =>
                searchQuery === "" ||
                course.name.toLowerCase().includes(searchQuery.toLowerCase())
            ).length === 0
        ) ? (
          <div className="bg-white p-8 rounded-xl shadow-sm text-center">
            <div className="text-teal-500 mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-12 w-12 mx-auto"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-teal-900 mb-2">
              No courses found
            </h3>
            <p className="text-teal-700 mb-4">
              Try adjusting your search or filters
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveDepartment(null);
              }}
              className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : null}
      </main>
    </div>
  );
};

export default UgSyllabus;
