import { useEffect, useState } from 'react';
import { FiDownload, FiChevronDown, FiChevronUp, FiSearch, FiCalendar, FiBook, FiFilter, FiX } from 'react-icons/fi';

const PgSyllabus = () => {
  // Complete data structure matching AKNU website exactly
  const coursesByYear = {
    "2024-25 Onwards": {
      "Engineering": [
        { 
          name: "M.TECH (CSE)", 
          semesters: [
            { name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/M.Tech/M.TECH%20(CSE).pdf" }
          ] 
        }
      ],
      "Science": [
        { 
          name: "M. Sc. Geoinformatics", 
          semesters: [
            { name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/Semester1%20Syllabus%20of%20M.%20Sc.%20Geoinformatics%20for%202024-25%20A.%20B..pdf" }
          ] 
        }
      ],
      "Law": [
        { 
          name: "LLM Course(2 Years)", 
          semesters: [
            { name: "Course Structure", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/LAW/1.%20BRANCH%20I%20-%20LLM-CONSTITUTIOAL%20LAW%20&%20LEGAL%20ORDER%202024-2025.pdf" }
          ] 
        },
        { 
          name: "BRANCH I - LLM-CONSTITUTIONAL LAW & LEGAL ORDER", 
          semesters: [
            { name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/LAW/1.%20BRANCH%20I%20-%20LLM-CONSTITUTIOAL%20LAW%20&%20LEGAL%20ORDER%202024-2025.pdf" }
          ] 
        },
        { 
          name: "BRANCH IV- LABOUR CAPITAL AND LAW", 
          semesters: [
            { name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/LAW/2.%20BRANCH%20IV-%20LABOUR%20CAPITAL%20AND%20LAW%202024-2025.pdf" }
          ] 
        },
        { 
          name: "BRANCH VIII - LL.M CORPORATE LAW", 
          semesters: [
            { name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/LAW/3.%20BRANCH%20VIII%20-%20LL.M%20%20CORPORATE%20LAW%202024-2025.pdf" }
          ] 
        }
      ],
      "Diploma": [
        { 
          name: "PG Diploma in Yoga", 
          semesters: [
            { name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2023-24/PG%20DIPLOMA%20IN%20YOGA%20SYLLABUS_W.E.F%202024-2025.pdf" }
          ] 
        }
      ]
    },
    "2023-24 Onwards": {
      "Science": [
        { 
          name: "M.Sc Food Science and Technology (I Sem)", 
          semesters: [
            { name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2023-24/FOOD%20SCIENCE%20AND%20TECHNOLOGY%20-%20I%20SEMESTER%20SYLLABUS%20-%202023-24.pdf" }
          ] 
        },
        { 
          name: "M.Sc Psychology", 
          semesters: [
            { name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2023-24/MSc%20Psychology%20Syllabus_2023.pdf" }
          ] 
        }
      ]
    },
    "2021-22 Onwards": {
      "Science": [
        { 
          name: "M.Sc. Forensic Science Chemistry and Toxicology", 
          semesters: [
            { name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2021-22/M.Sc.%20FSc%20Chem%20&%20Tox.pdf" }
          ] 
        },
        { 
          name: "M.Sc. Forensic Science Questioned Documents and Fingerprints", 
          semesters: [
            { name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2021-22/M.Sc.%20FSc%20QDE%20&%20FP.pdf" }
          ] 
        },
        { 
          name: "M.Sc. Forensic Science DNA Fingerprinting", 
          semesters: [
            { name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2021-22/M.Sc.%20FSc%20DNA.pdf" }
          ] 
        },
        { 
          name: "M.Sc. Digital Forensics and Information Security", 
          semesters: [
            { name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2021-22/M.Sc.%20Digital%20Forencis%20and%20Information%20Security.pdf" }
          ] 
        },
        { 
          name: "M.Sc. Cybersecurity", 
          semesters: [
            { name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2021-22/M.Sc.%20Cybersecurity.pdf" }
          ] 
        }
      ]
    },
    "2019-20 AB": {
      "Science": [
        { name: "M.Sc. Analytical Chemistry", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/Analytical_2019-20.pdf" }] },
        { name: "M.Sc. Aquaculture", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/M%20Sc%20Aquaculture%20Syllabus%20-%202019%20-%202020.pdf" }] },
        { name: "M.Sc. Biochemistry", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/M.Sc%20Biochemistry%20Syllabus%202019-2020.pdf" }] },
        { name: "M.Sc. Biotechnology", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/M.Sc%20Biotechnology%20Syllabus%20-%202019%20-%202020.pdf" }] },
        { name: "M.Sc. Botany", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/M%20Sc%20Botany%20syllabus%202019-2020.pdf" }] },
        { name: "M.Sc. Clinical Nutrition", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/M.Sc%20Clinical%20Nutrition%20Syllabus%202019-2020.pdf" }] },
        { name: "M.Sc. Forensic Science", semesters: [] },
        { name: "M.Sc. Geology", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/MSc%20Geo-PE%20-19-20%20-%2018june19.pdf" }] },
        { name: "M.Sc. Geophysics", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/M.%20Sc.%20Geophysics%20%202019-20ab.pdf" }] },
        { name: "M.Sc. Microbiology", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/MSc%20Microbiology%20Syllabus%202019-2020.pdf" }] },
        { name: "M.Sc. Applied Mathematics", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/Msc%20Applied%20Mathematics.pdf" }] },
        { name: "M.Sc. Mathematics", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/Mathematics_2019-20AB.pdf" }] },
        { name: "M.Sc. Organic Chemistry", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/Organic_2019-20.pdf" }] },
        { name: "M.Sc. Physical Chemistry", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/Physical_2019-20.pdf" }] },
        { name: "M.Sc. Physics", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/PG-Physics%20-19-20%20-%204nov19.pdf" }] },
        { name: "M.Sc. Zoology", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/M.Sc.%20Zoology%20Syllabus%20-%202019-2020.pdf" }] },
        { name: "PG Diploma Mudlogging(2020-21 AB)", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/Pg-Diploma-%20Mudlogging%20syllabi%20-%202mar21.pdf" }] }
      ],
      "Arts": [
        { name: "M.A Economics", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/MA%20Economics.pdf" }] },
        { name: "M.A English", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/M.A.%20English.pdf" }] },
        { name: "M.A Political Science", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/MA%20%20Political%20Science%20%202019-20.pdf" }] },
        { name: "M.A Psychology", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/Psychology%20PG%20%20Syllabus%20Complete%202019-2020.pdf" }] },
        { name: "M.A Public Administration", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/MA%20Publci%20Adm%20Syllabus%202019-20.pdf" }] },
        { name: "M.A Social Work", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/M.A%20Social%20Work.pdf" }] },
        { name: "M.A Telugu", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/Telugu-Syllabus%202019-20.pdf" }] },
        { name: "M.Com", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/M.%20Com%20course%20structue%20New%20(2019-20%20AB).pdf" }] }
      ],
      "Professional": [
        { name: "B.Ed", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/EDU/BOS%20approved%20B.Ed%20Curriculuam.pdf" }] },
        { name: "B.P.Ed", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/EDU/BPED%20SYLLABUS.PDF" }] },
        { name: "D.P.Ed", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/EDU/DPED%20SYLLABUS.PDF" }] },
        { name: "M.Ed", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/EDU/ANUR_M.Ed._Regulations_Curriculum_2015-17.pdf" }] },
        { name: "M.P.Ed", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/EDU/ANUR_M.P.Ed._Regulations_Curriculum_2015-17%20final.pdf" }] },
        { 
          name: "MCA (w.e.f 2020-21 AB)", 
          semesters: [
            { name: "Syllabus & Model Papers", syllabus: "https://www.aknu.edu.in/UCE/Syllabus/MCA.pdf" }
          ] 
        },
        { 
          name: "MBA (w.e.f 2019-20 AB)", 
          semesters: [
            { name: "Syllabus & Model Papers", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/MBA%20Syllabus%202019-20%20AB.pdf" }
          ] 
        },
        { 
          name: "MBA(Tourism & Hospitality)", 
          semesters: [
            { name: "Syllabus & Model Papers", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/MBT%20Syllabus%202019-20%20AB%20-06March2021.pdf" }
          ] 
        }
      ]
    },
    "2020-21 AB": {
      "Diploma": [
        { name: "PG Diploma Mudlogging", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/Pg-Diploma-%20Mudlogging%20syllabi%20-%202mar21.pdf" }] }
      ]
    },
    "2016-17 AB": {
      "Arts": [
        { name: "M.A Economics", semesters: [{ name: "Syllabus (All Semesters)", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/MA%20Economics.pdf" }] },
        { name: "M.A English", semesters: [{ name: "Syllabus (All Semesters)", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/M.A.%20English.pdf" }] },
        { name: "M.A Political Science", semesters: [{ name: "Syllabus (All Semesters)", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/MA%20%20Political%20Science%20%202019-20.pdf" }] },
        { name: "M.A Public Administration", semesters: [{ name: "Syllabus (All Semesters)", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/MA%20Publci%20Adm%20Syllabus%202019-20.pdf" }] },
        { name: "M.A Psychology", semesters: [{ name: "Syllabus (All Semesters)", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/Psychology%20PG%20%20Syllabus%20Complete%202019-2020.pdf" }] },
        { name: "M.A Social Work", semesters: [{ name: "Syllabus (All Semesters)", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/M.A%20Social%20Work.pdf" }] },
        { name: "M.A Telugu", semesters: [{ name: "Syllabus (All Semesters)", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/Telugu-Syllabus%202019-20.pdf" }] },
        { name: "M.Com", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/AAF/PG2019/M.%20Com%20course%20structue%20New%20(2019-20%20AB).pdf" }] }
      ],
      "Science": [
        { name: "M.Sc. Computer Science", semesters: [
            { name: "Course Structure", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/M.Sc.CS_Syllabus_AKNU_2016-17_Final_23July2016.pdf" },
          { name: "2nd Sem Model Papers", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/M.Sc%20Computers%201st%20Year%202nd%20Semester%20MQP.pdf" },
          { name: "3rd Sem Model Papers", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/MSC-THIRDSEM-MQP.pdf" }
        ]},
        { name: "M.Sc. Aquaculture", semesters: [{ name: "Syllabus (All Semesters)", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/M.Sc.%20Aquaculture%20Syllabus%2008-07-2016.PDF" }] },
        { name: "M.Sc. Analytical Chemistry", semesters: [
          { name: "I & II Semesters", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/Chemistry%20for%202016-17AB%20(common%20for%20Analyticla_Physical_Organic)_i_iiSEM.pdf" },
          { name: "III Sem Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/analytical%20chem%20syllabus%202016-17ab.pdf" },
          { name: "III Sem Model Papers", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/analytical%20chem%20modelpapers%202016-17ab.pdf" }
        ]},
        { name: "M.Sc. Applied Mathematics", semesters: [
          { name: "Syllabus (All Semesters)", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/M.Sc.%20Applied%20Mathematics(2016%20A.B)%20Modified%20on%2022-11-23.pdf" },
          { name: "Model Papers", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/Applied%20Mathematics%20MQP.PDF" },
          { name: "IV Sem Model Papers", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/IV%20Sem%20Applied%20Mathematics%20MQP.pdf" }
        ]},
        { name: "M.Sc. Biochemistry", semesters: [{ name: "Syllabus (All Semesters)", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/M.Sc%20Biochemistry%20Syllabus%202016.pdf" }] },
        { name: "M.Sc. Biotechnology", semesters: [{ name: "Syllabus (All Semesters)", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/M.Sc%20Biotechnology%20Syllabus%202016.pdf" }] },
        { name: "M.Sc. Botany", semesters: [{ name: "Syllabus (All Semesters)", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/M.Sc%20Botany%20Syllabus%20Model%20Papers%20%20wef%202016-17ab.pdf" }] },
        { name: "M.Sc. Clinical Nutrition", semesters: [{ name: "Syllabus (All Semesters)", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/MSc%20Clinical%20Nutrition%20Syllabus%202016-17-2.pdf" }] },
        { name: "M.Sc. Geology", semesters: [{ name: "Syllabus (All Semesters)", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/2016MScGeo_PE%20syllabus.pdf" }] },
        { name: "M.Sc. Geophysics", semesters: [{ name: "Syllabus (All Semesters)", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/M.Sc%20Geophysics%20Syllabus.pdf" }] },
        { name: "M.Sc. Mathematics", semesters: [
          { name: "Syllabus (All Semesters)", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/MscMathematics_Final.pdf" },
          { name: "IV Sem Model Papers", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/IV%20Semester%20Mathematics%20MQP.pdf" }
        ]},
        { name: "M.Sc. Microbiology", semesters: [{ name: "Syllabus (All Semesters)", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/M.Sc%20Microbiology%20Syllabus%202016.pdf" }] },
        { name: "M.Sc. Organic Chemistry", semesters: [
          { name: "I & II Semesters", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/Chemistry%20for%202016-17AB%20(common%20for%20Analyticla_Physical_Organic)_i_iiSEM.pdf" },
          { name: "III & IV Semesters", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/THIRD_and_FOURTH_SEMESTER_syllabus.PDF" },
          { name: "III Sem Model Papers", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/M.Sc%20Organic%20Chemistry%203rd%20Semester%20MQP.pdf" }
        ]},
        { name: "M.Sc. Physical Chemistry", semesters: [
          { name: "I & II Semesters", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/Chemistry%20for%202016-17AB%20(common%20for%20Analyticla_Physical_Organic)_i_iiSEM.pdf" },
          { name: "III Semester", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/M.Sc%20PHYSICAL%20CHEMISTRY%20SYLLABUS_iiisem_2016-17ab.pdf" },
          { name: "III Sem Model Papers", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/Physical%20Chemistry%203rd%20Semester%20MQP.pdf" }
        ]},
        { name: "M.Sc. Physics", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/Physics%20syllabus_2016-17ab.pdf" }] },
        { name: "M.Sc. Polymer Science", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/First%20semester-CHEMISTRY-%20SYLLABUS-ANUR.pdf" }] },
        { name: "M.Sc. Zoology", semesters: [{ name: "Syllabus (All Semesters)", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/SCIENCE/M.Sc%20Zoology%20Syllabus%202016-17.PDF" }] }
      ],
      "Law": [
        { 
          name: "LLM Course(2 Years)", 
          semesters: [
            { name: "Course Structure", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/LAW/LLM_CS.pdf" },
            { name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/LAW/Revised%20LL.M%20Syllabus.pdf" }
          ] 
        }
      ],
      "Professional": [
        { name: "B.Ed", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/EDU/BOS%20approved%20B.Ed%20Curriculuam.pdf" }] },
        { name: "B.P.Ed", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/EDU/BPED%20SYLLABUS.PDF" }] },
        { name: "D.P.Ed", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/EDU/DPED%20SYLLABUS.PDF" }] },
        { name: "M.Ed", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/EDU/ANUR_M.Ed._Regulations_Curriculum_2015-17.pdf" }] },
        { name: "M.P.Ed", semesters: [{ name: "Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/EDU/ANUR_M.P.Ed._Regulations_Curriculum_2015-17%20final.pdf" }] },
        { 
          name: "MBA", 
          semesters: [
            { name: "1st Semester Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/MBA%20SYLLABUS%20-Isem.pdf" },
            { name: "1st Semester Model Papers", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/MBA%20I%20Semester%20Mqp.pdf" },
            { name: "2nd Semester Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/ANUR_MBA_%20II%20sem%20_2016-17%20AB.pdf" },
            { name: "2nd Semester Model Papers", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/mba%20II%20sem%20model%20papers.pdf" },
            { name: "3rd & 4th Semesters Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/mba%20syllabus%20latest%20050717_final_2016-17ab1.pdf" },
            { name: "3rd Semester Model Papers", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/MBA%20III%20Semester%20mqp%20wef%202016-17.pdf" },
            { name: "Modified syllabus in IV Semester", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/behavioral%20finance.pdf" }
          ] 
        },
        { 
          name: "MCA", 
          semesters: [
            { name: "1st Semester Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/mca-final-I%20sem-2016.pdf" },
            { name: "1st Semester Model Papers", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/MCA-Final-Model%20QP-17Sep2016.pdf" },
            { name: "2nd Semester Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/MCA_IISEM_2016-17AB.pdf" },
            { name: "2nd Semester Model Papers", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/MCA%202nd%20Semester%20MQP.pdf" },
            { name: "III, IV, V & VI Semester Syllabus", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/MCA_III-VI_2016-17AB.pdf" },
            { name: "III Sem Model Papers", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/THIRDSEM-MCA-MQP.pdf" },
            { name: "IV Sem Model Papers", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/MCA%20IV%20Sem%20MQP.pdf" },
            { name: "V Sem Model Papers", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/MCA%20V%20Semester%20MQP.pdf" },
            { name: "Project Guidelines and Formats", syllabus: "https://aknu.edu.in/Academics/links/Syllabus/PG/PROFESSIONAL/MCA%20Project%20Guidelines%20and%20Formats.pdf" }
          ] 
        }
      ]
    }
  };

  // State management
  const [activeYear, setActiveYear] = useState("2024-25 Onwards");
  const [activeDepartment, setActiveDepartment] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedCourses, setExpandedCourses] = useState({});
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Toggle course expansion
  const toggleCourse = (courseName) => {
    setExpandedCourses(prev => ({
      ...prev,
      [courseName]: !prev[courseName]
    }));
  };

  // Filter courses based on search
  const filteredDepartments = Object.keys(coursesByYear[activeYear]).filter(dept => {
    if (!activeDepartment) return true;
    return dept === activeDepartment;
  });

  // Get all unique departments across years for filter
  const allDepartments = Array.from(
    new Set(
      Object.values(coursesByYear).flatMap(year => 
        Object.keys(year)
      )
    )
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
          <h1 className="text-2xl md:text-3xl font-bold">Adikavi Nannaya University</h1>
          <p className="mt-2 text-teal-200">Post Graduate Syllabus Repository</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Year Selection */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-teal-900 mb-4">Select Academic Year</h2>
          <div className="flex flex-wrap gap-2">
            {Object.keys(coursesByYear).map(year => (
              <button
                key={year}
                onClick={() => {
                  setActiveYear(year);
                  setActiveDepartment(null);
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeYear === year
                    ? 'bg-teal-600 text-white shadow-md'
                    : 'bg-white text-teal-800 hover:bg-teal-100'
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 bg-white rounded-xl shadow-sm p-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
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
                    ? 'bg-teal-600 text-white'
                    : 'bg-teal-100 text-teal-800'
                }`}
              >
                <FiBook /> All Departments
              </button>
              {allDepartments.map(dept => (
                <button
                  key={dept}
                  onClick={() => setActiveDepartment(dept === activeDepartment ? null : dept)}
                  disabled={!coursesByYear[activeYear][dept]}
                  className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
                    activeDepartment === dept
                      ? 'bg-teal-600 text-white'
                      : coursesByYear[activeYear][dept]
                        ? 'bg-teal-100 text-teal-800'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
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
                  <h3 className="text-lg font-semibold text-teal-900">Filter Departments</h3>
                  <button onClick={() => setMobileFiltersOpen(false)} className="text-gray-500">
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
                        ? 'bg-teal-600 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    All Departments
                  </button>
                  {allDepartments.map(dept => (
                    <button
                      key={dept}
                      onClick={() => {
                        setActiveDepartment(dept);
                        setMobileFiltersOpen(false);
                      }}
                      disabled={!coursesByYear[activeYear][dept]}
                      className={`w-full text-left px-4 py-3 rounded-lg ${
                        activeDepartment === dept
                          ? 'bg-teal-600 text-white'
                          : coursesByYear[activeYear][dept]
                            ? 'bg-gray-100 text-gray-800'
                            : 'bg-gray-50 text-gray-400 cursor-not-allowed'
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
          {filteredDepartments.map(department => (
            <div key={department} className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="bg-teal-700 text-white px-6 py-4">
                <h2 className="text-xl font-semibold">{department}</h2>
              </div>
              <div className="divide-y divide-teal-100">
                {coursesByYear[activeYear][department]
                  .filter(course => 
                    searchQuery === "" || 
                    course.name.toLowerCase().includes(searchQuery.toLowerCase())
                  )
                  .map(course => (
                    <div key={course.name} className="p-6">
                      <div 
                        className="flex justify-between items-center cursor-pointer"
                        onClick={() => toggleCourse(course.name)}
                      >
                        <h3 className="text-lg font-medium text-teal-900">{course.name}</h3>
                        <button className="text-teal-600">
                          {expandedCourses[course.name] ? <FiChevronUp /> : <FiChevronDown />}
                        </button>
                      </div>
                      
                      {expandedCourses[course.name] && (
                        <div className="mt-4 pl-2 border-l-2 border-teal-200">
                          {course.semesters.length === 0 ? (
                            <p className="text-gray-500 italic">Syllabus not available</p>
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
          filteredDepartments.every(dept => 
            coursesByYear[activeYear][dept].filter(course => 
              searchQuery === "" || 
              course.name.toLowerCase().includes(searchQuery.toLowerCase())
            ).length === 0
          ) ? (
          <div className="bg-white p-8 rounded-xl shadow-sm text-center">
            <div className="text-teal-500 mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-teal-900 mb-2">No courses found</h3>
            <p className="text-teal-700 mb-4">Try adjusting your search or filters</p>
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

export default PgSyllabus;