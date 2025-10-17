import {
  hodUdhay,
  aquaculture1,
  sridhar2,

  // Biochemistry
  kalyani3,
  padmavathi4,
  kamalakarrao5,

  // Biotechnology
  mattareddy6,
  prakash7,
  muralimohan8,

  // Botany
  samuelkumar9,
  mutyalunaidu10,
  padmavathi11,

  // Chemistry
  muralikrishna12,
  padmarao13,
  deepthi14,
  jaganmohanreddy15,
  vidyasagar16,
  ramakrishna17,

  // FST
  kalyani18,

  // Geo Sciences
  apparrao19,
  nookaratnam20,
  samulepeter21,
  sudharani22,
  vswamy23,
  srinivasarao24,
  venkatateja25,

  // Mathematics
  sujatha26,
  srinivasaraomath27,
  ashok28,
  varakumar29,
  revathi30,

  // Physics
  vamsikrishna31,
  rajasekhar32,
  sushmapriya33,
  rajyalakshmi34,

  // Psychology
  narayana35,
  rajasekharpsy36,
  bhavani37,

  // Zoology
  mattareddyzoo38,
  satishkumar39,
  vijayanirmala40,
  lakshmi,
  MM_Krishnaveni,
  K_Ramaneswari,
  img_T_Hymavathi,
  img_V_Mallipriya,
  img_K_Geetha_Lakshmi,
  img_gallary_Sedimentology_Lab,
  img_gallary_Geological_Museum,
  img_gallary_Geo_Chemistry_Lab,
  img_gallary_Remote_Sensing_and_GIS_Lab,
  phanindra,
  kbsn,
  ramagopal,
  solomandevanand,
  narayanamurthy,
  subrahmanyam,
} from "../assets";

const departments = [
  {
    title: " ARTS & COMMERCE",
    image:
      "https://media.istockphoto.com/id/1998218884/photo/happy-medical-students-talking-in-class.jpg?s=612x612&w=is&k=20&c=9bDndior9V7U4TezuAdDVRIeF0xUsG_yVH9WGzJtzxQ=",
    programs: 15,
  },
  {
    title: "SCIENCE & TECHNOLOGY",
    image:
      "https://media.istockphoto.com/id/1402700291/photo/group-of-children-coloring-in-art-class-with-the-supervision-of-their-teacher.jpg",
    programs: 2,
  },
  {
    title: "ENGINEERING",
    image:
      "https://as1.ftcdn.net/jpg/11/15/70/58/1000_F_1115705801_9x33ejbc8pI3krsWWjDynmLws1QsSUJF.jpg",
    programs: 6,
  },
  {
    title: "EDUCATION",
    image:
      "https://plus.unsplash.com/premium_photo-1681426558755-71090cebadff?q=80&w=1470&auto=format&fit=crop",
    programs: 10,
  },
];
// MAIN
const subDepartsWithFullData = [
  {
    name: "Aquaculture",
    profile: {
      img: K_Ramaneswari,
      name: "Prof. K Ramaneswari",
      designation: "Head",
      phone: "9491520547",
      email: "aqua.ucst@aknu.edu.in",
      qualifications: "B.Sc, M.Sc, Ph.D",
    },
    about:
      "The aquaculture program is initiated in the university in 2016, with a vision of giving importance to the sustainable aquaculture practices, where the students are open to the innovations and developments related to aquaculture. To encourage the students in perception, thinking and knowledge, in view of research and development studies. It will make contributions to universal knowledge, to meet the requirements of the current aquaculture sector where regional needs have privilege. The curriculum is designed as per the requirements of global placements following current trends in scientific developments and research in the field of aquaculture.",
    vision: `To become a leading center for sustainable aquaculture education and research, fostering innovation and global competence while addressing regional and industry-specific needs through advanced scientific knowledge and practical skills.`,
    mission: [
      "To provide students with a comprehensive understanding of sustainable aquaculture practices aligned with global and regional industry demands.",
      "To promote research and development by cultivating critical thinking, innovation, and scientific inquiry among students.",
      "To design and deliver an industry-relevant curriculum that equips students for global placements and contributes to the advancement of aquaculture science.",
    ],
    programsOffered: [
      {
        sno: 1,
        name: "M.Sc Aquaculture",
        syllabus: "https://www.aknu.edu.in/UCST/Syllabus/Aquaculture.pdf",
        intake: 16,
      },
      {
        sno: 2,
        name: `Certificate Course in "Aquaculture Feed Preparation, Analysis and Management"`,
        syllabus:
          "https://www.aknu.edu.in/UCST/Syllabus/PG%20Diploma%20Mud-Logging-1.pdf",
        intake: 12,
      },
    ],
    faculty: [
      {
        name: "Prof. K Ramaneswari",
        designation: "Professor",
        email: "aqua.ucst@aknu.edu.in",
        img: "./images/ArtsImages/ramaneswari.jpg",
        profileLink: "#",
        qualifications: [
          { label: "Ph.D.", value: "" },
          { label: "M.Sc.", value: "" },
          { label: "B.Sc.", value: "" },
        ],
        experience: "3 years of Industrial and 23 years of Academic Experience",
        publications:
          "48 papers/articles in national and international journals and conference proceedings. Organized 5 National Workshops, 6 National Seminars, 1 International Seminar. Completed 3 research projects. Currently working on an ICSSR sponsored project.",
        brief: [
          "Senior Faculty Member, Head and Chairman, Board of Studies for the Department of Management Studies, Adikavi Nannaya University, Rajahmundry, India.",
          "Visited USA and Malaysia to present research findings. Research interests: service quality, customer satisfaction, customer loyalty, and retailing.",
          "BRITISHCOUNCIL certified Master Trainer in Communication Skills. Served as executive trainee for GATILTD at Hyderabad.",
          "Email: nudaybhaskar@gmail.com, nub.cms@aknu.edu.in | Ph NO: 9490450510, 9182301625.",
        ],
      },
      {
        name: "Dr. D Sridhar",
        designation: "Assistant Professor(Ad-hoc)",
        email: "sridhar.aqua@aknu.edu.in",
        img: sridhar2,
        profileLink: "#",
        qualifications: [
          { label: "MBA", value: "Business Administration" },
          { label: "M.Sc", value: "Statistics" },
          { label: "Ph.D.", value: "Commerce/Management" },
        ],
        experience:
          "Professional/Teaching: 17.9 Years. Administrative: Team Member in AQAR.",
        publications:
          "Journals: National - 3, International - 1. Conferences: National - 2. Books Authored: 1. Workshops/Conferences/Seminars Attended: 18. Invited Talks/Resource Person: 1.",
        brief: [
          "Department: Commerce & Management Studies, University College of Arts & Commerce.",
          "Date of Birth: 10-09-1982. Email: jrs.cms@aknu.edu.in. Phone: 7416151577.",
          "No. of PhDs Guided: Nil. No. of Patents: Nil. No. of Awards: Nil. Collaborations/Foreign Visits: Nil.",
          "Specializations: Business Administration, Statistics, Commerce.",
        ],
      },
    ],
  },

  {
    name: "Biochemistry",
    profile: {
      img: kalyani3,
      name: " Prof. D Kalyani",
      designation: "Course Co-ordinator",
      phone: "9849419160",
      email: "biochem.ucst@aknu.edu.in",
      qualifications: "M.A., Ph.D., UGC-NET",
    },
    about: `The Department of Biochemistry was established in the year 2016 under University College of Science and Technology, Adikavi Nannaya University. The Department offers a 2 - year M.Sc. program and Ph.D. program in Biochemistry. Since its inception the department strives for holistic development of the student in curricular, co-curricular and extracurricular activities and aims at developing logical thinking, analytical skills, mastering in their fundamentals, leadership and collaborative skills among students. This makes the students build their confidence and boldly face the competitive world to grab different opportunities in Biochemical, Pharma, Medicine, Agriculture, Biotech related laboratories/industries, research institutes.`,
    vision: `To develop the department as centre for excellence in academics and research with detailed understanding of living system in the field of Biochemistry.`,
    mission: [
      "To impart knowledge on the biochemical aspects of living organisms",
      "To inculcate interest in studying Biochemistry as it has enormous contributions towards the development of agriculture, medical and health sciences.",
      "To strengthen the students of this region especially East and West Godavari districts of Andhra Pradesh.",
    ],
    programsOffered: [
      {
        sno: 1,
        name: "M.Sc Biochemistry",
        syllabus:
          "https://www.aknu.edu.in/UCST/Syllabus/M.Sc.%20Biochemistry.pdf",
        intake: 15,
      },
      {
        sno: 2,
        name: "Ph.D. Biochemsitry",
        syllabus: {
          title: "Research Admission Guidelines",
          link: "https://www.aknu.edu.in/Research/links/Research_Admission_Guidelines.pdf",
        },
        intake: "",
      },
    ],
    faculty: [
      {
        name: "Prof. D. Kalyani",
        designation: "Professor, Head of the Department",
        email: "dk.zoo@aknu.edu.in",
        img: kalyani3, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
      {
        name: "Dr. I J N Padmavathi",
        designation: "Assistant Professor (Ad-hoc)",
        email: "ijnp.biochem@aknu.edu.in",
        img: padmavathi4, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
      {
        name: "Dr. K. Kamalakara Rao",
        designation: "Assistant Professor (Ad-hoc)",
        email: "kkr.biochem@aknu.edu.in",
        img: kamalakarrao5, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
    ],
  },
  {
    name: "Biotechnology",
    profile: {
      img: mattareddy6,
      name: "Dr.A Matta Reddy",
      designation: "Head of the Department",
      phone: "9492510010",
      email: "biotech.ucst@aknu.edu.in",
      qualifications: "",
    },
    about: `The department of Biotechnology was established in the year 2008. The department offered a 5 year-integrated M.S Biotechnology program initially in the year 2008. Later it was converted to a 2 year-M.Sc Biotechnology program in 2016. The curriculum is designed as per the requirements of global placements following current trends in scientific developments and research in the field of modern biotechnology. The department has advanced laboratories for conducting laboratory experiments and research for the students, scholars and faculty. These laboratories contain latest equipment such as sterile zone with biosafety cabinet (BSL-II), UV visible spectrophotometer, PCR etc. Thus, at the end of the program, students are able to acquire skills in advanced recent techniques and successfully placed in various government, research organizations, biotech and pharma industries as researchers, scientists and academicians.`,
    vision:
      "To develop the department into a Center of excellence (Coe) and a knowledge hub for Biotechnology. To encourage the students and scholars to achieve academic goals in the field of Biotechnology and also to promote the Institute to Industry (I to I) interaction",
    mission: [],
    programsOffered: [
      {
        sno: 1,
        name: "M.Sc Biotechnology",
        syllabus:
          "https://www.aknu.edu.in/UCST/Syllabus/M.Sc.%20Biotechnology.pdf",
        intake: 15,
      },
    ],
    faculty: [
      {
        name: "Dr.A Matta Reddy",
        designation: "Head of the Department",
        email: "biotech.ucst@aknu.edu.in",
        img: mattareddy6,
        profileLink: "#", // Replace with actual profile link if available
      },
      {
        name: "Dr. D S R S Prakash",
        designation: "Assistant Professor(Ad-hoc)",
        email: "dssp.biotech@aknu.edu.in",
        img: prakash7,
        profileLink: "#", // Replace with actual profile link if available
      },
      {
        name: "Dr. S Murali Mohan",
        designation: "Assistant Professor(Ad-hoc)",
        email: "smm.biotech@aknu.edu.in	",
        img: muralimohan8,
        profileLink: "--",
      },
    ],
  },
  {
    name: "Botany",
    profile: {
      img: padmavathi11, // Replace with actual image if available
      name: "Dr. T Padmavathi",
      designation: " Course Coordinator (I/C)",
      phone: "",
      email: "botany.ucst@aknu.edu.in",
      qualifications: "",
    },
    about: (
      <>
        Ever since its inceptions in 2015, the Department of Botany had been
        growing by the day. With well qualified and experienced Faculty, the
        challenges of establishing the Department for fully equipped
        Laboratories have been efficiently achieved. The faculty members are
        experts in their respective fields of research, evidenced through their
        high quality research publications in reputed National and International
        Journals.
        <br />
        <br />
        The students of Final year of 2016-18 batch have worked on Government
        projects for Agriculture Department to document the Study of ZBNF model
        of farming in agency area of Rampachodavaram – as part of their Project
        Dissertation. The Department is working on a Project in preparation of
        PBR for the AP State Biodiversity Board for different BMCs of AP. The
        Department has conducted Two Workshops earlier and envisions: to procure
        funding through Research Projects; collaborative curriculum for
        students; and establishing a state of the art Botanical Garden – the
        foundation stone for which was laid by the present Vice President of
        India, His Excellency M. Venkaiah Naidu
      </>
    ),
    vision:
      "To emerge as a center of excellence in botanical sciences by nurturing curiosity-driven learning, fostering cutting-edge research, and promoting environmental sustainability through education and innovation.",
    mission: [
      "Marching towards academic excellence.",
      "To shape the students useful to the society and the nation.",
      "To impact value based education besides bookish knowledge.",
      "To prepare students to take various competitive examinations.",
      "To mould the students face the future challenges.",
      "To enable the students to analyise and evaluate various facets of current political issues.",
    ],
    programsOffered: [
      {
        sno: 1,
        name: "M.Sc Botany",
        syllabus: "https://www.aknu.edu.in/UCST/Syllabus/M.%20Sc.%20BOTANY.pdf",
        intake: 30,
      },
      {
        sno: 2,
        name: `Certificate Course in "Mushroom Cultivation and Establishment of Training Unit"`,
        syllabus:
          "https://www.aknu.edu.in/UCST/Syllabus/Certificate%20Course%20in%20Mushroom%20cultivation.pdf",
        intake: 30,
      },
    ],
    faculty: [
      {
        name: "Dr. T Padmavathi",
        designation: "Assistant Professor (Ad-hoc)",
        email: "padmavathi.bot@aknu.edu.in",
        img: padmavathi11, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
      {
        name: "Dr. L Mutyalu Naidu",
        designation: "Assistant Professor (Ad-hoc)",
        email: "lmn.bot@aknu.edu.in",
        img: mutyalunaidu10, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
      // {
      //   name: "Dr. Samuel Kumar Kolli",
      //   designation: "Assistant Professor (Ad-hoc)",
      //   email: "ksk.bot@aknu.edu.in",
      //   img: samuelkumar9, // Replace with actual image path if available
      //   profileLink: "#", // Replace with actual profile link if available
      // },
    ],
  },
  {
    name: "Chemistry",
    profile: {
      img: deepthi14, // Replace with actual image if available
      name: " Dr. K Deepthi",
      designation: "Head of the Department",
      phone: "--",
      email: "chemistry.ucst@aknu.edu.in",
      qualifications: "",
    },
    about: `The Department of chemistry was established initially as 2 year Post Graduation program in the year 2009. Currently the department has four faculty members. They are well qualified with Ph. D degrees in different specializations to cater the educational needs of the students. All the faculty members of the department are competent, experienced who are having specialization in the fields of Youth Empowerment, Primitive Tribes, Development and Displacement, HIV/AIDS besides that theoretical and empirical research in these areas. The department has striving to conduct socio-economic surveys in and around the local area of East Godavari and West Godavari District. At the starting department is headed (I/C) by Prof. P. Suresh Varma, Principal, University College of Arts and Commerce and at present Dr. R. Janaki Rao serving as Course Coordinator. The vision of the department of Social work is to become a major role as one of the leading Social Work education imparting institution in the State of Andhra Pradesh. The Department has been toiling to equip the students with emerging social wisdom, which in turn make the students to face real life and career challenges efficiently and effectively. The department motivates the students towards preparing for the national and state level competitive examinations and enables them for further educational pursuits. The mission of the department is imparting of quality education with high values and ethical standards. This department is committed to provide knowledge; various skills and value based education that enables to the students actively integrate these attributes into their professional careers. Our students were qualified in various examinations like UGC NET, JRF, AP SET and also secured jobs in various public sector as well as private sector.`,
    vision: `The vision of chemistry department is to become a significant role in leading Social Work education in the State of Andhra Pradesh. Further, the department has been toiling to equip the students with emerging social wisdom, which in turn make the students to face real life and career challenges effectively and efficiently.`,
    mission: [
      "The mission of the department is to impart quality education with high values and standards with human ethics.",
      "This department is committed to provide knowledge, skills and value based education that enables the students to actively integrate these attributes into their professional careers.",
      "Balanced mix of basic and applied research that would enrich the advancement of knowledge and provide creative solutions from problems that exist in society both government and private sectors.",
    ],
    programsOffered: [
      {
        sno: 1,
        name: "M.Sc Analytical Chemistry",
        syllabus:
          "https://www.aknu.edu.in/UCST/Syllabus/M.Sc.%20Analytical%20Chemistry.pdf",
        intake: 15,
      },
      {
        sno: 2,
        name: "M.Sc Organic Chemistry",
        syllabus:
          "https://www.aknu.edu.in/UCST/Syllabus/M.%20Sc.%20Organic%20Chemistry.pdf",
        intake: 30,
      },
      { sno: 3, name: "Ph.D in Chemistry", syllabus: "", intake: "" },
    ],
    faculty: [
      {
        name: "Prof. B Jagan Mohan Reddy",
        designation: "Professor",
        email: "bjr.chem@aknu.edu.in",
        img: jaganmohanreddy15, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
      {
        name: "Dr. K Deepthi",
        designation: "Assistant Professor",
        email: "deepthi.chem@aknu.edu.in",
        img: deepthi14, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
      {
        name: "Dr. S Ramakrishna",
        designation: "Assistant Professor (Ad-hoc)",
        email: "srk.chem@aknu.edu.in",
        img: ramakrishna17, // Replace with actual image path if available
        profileLink: "--", // Profile link not provided
      },
      {
        name: "Dr. Ch Murali Krishna",
        designation: "Assistant Professor (Ad-hoc)",
        email: "cmk.chem@aknu.edu.in",
        img: muralikrishna12, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },

      {
        name: "Dr. Ch V Padma Rao",
        designation: "Assistant Professor (Ad-hoc)",
        email: "cvpr.chem@aknu.edu.in",
        img: padmarao13, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
      {
        name: "Dr. P S R Vidya Sagar",
        designation: "Assistant Professor (Ad-hoc)",
        email: "sagar.chem@aknu.edu.in",
        img: vidyasagar16, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
    ],
  },
  {
    name: "Food Science and Technology",
    profile: {
      img: kalyani3, // Replace with actual image if available
      name: " Prof. D Kalyani",
      designation: "Head-in-charge of the Department",
      phone: "9849419160",
      email: "hod.fst@aknu.edu.in",
      qualifications: "",
    },
    about: (
      <>
        Food is one of the most essential commodities of every living organism
        and same for humans. Food is required starting from the birth till
        death. Understanding its importance, people started inventing various
        food processing methods to preserve, extend the shelf-life, reduce the
        waste etc. since ancient times. Over the years, food processing has
        become one of the important industries in India and especially in Andhra
        Pradesh. Food processing sector significantly contributes to Indian
        economy accounting for 13% of exports and 6% of industrial investment.
        This sector is expected to generate 9 million jobs in India by 2024.
        <br />
        <br />
        Several new food industries are emerging with the support from Ministry
        of Food Processing Industries (MoFPI) and other organizations in the
        respective districts to process and export the agriculture and other
        allied food produce. There is a demand for trained professionals in food
        processing industries, government / private sectors like Food
        Corporation of India (FCI), Food Safety & Standard Authority of India
        (FSSAI), Agricultural and Processed Food products Export Development
        Authority (APEDA), Bureau of Indian Standards (BIS), Ministry of Health
        and Family Welfare (MoHFW), Ministry of Food processing Industries
        (MoFPI) Central Food Technological Research Institute (CFTRI), Defense
        Food Research Laboratories (DFRLs), state and regional Food Testing
        Laboratories (FTLs), Quality Council of India (QCI) and other
        agriculture allied food processing Industries.
        <br />
        <br />
        Since inception, Adikavi Nannaya University has been aiming at catering
        the needs of local people, take up programs of societal relevance,
        meeting the requirements of nearby cottage and small-scale industries of
        food sector and promote the demand for trained professionals in this
        sector. Thus, the university has established the Department of Food
        Science &Technology (FST) in the year 2023 under the umbrella of
        University College of Science and Technology (UCST). This department
        offers a 2-year M.Sc. program in Food Science and Technology. Soon after
        the establishment, in order to strengthen M.Sc. program, the university
        entered into Memorandum of Understanding (MoU) with CSIR-CFTRI for
        supporting, learning and training aspects of students under the guidance
        and expertise of Prof. P. Ramakrishna, Professor of Practice, FST.
        <br />
        <br />
        <ul className="list-disc">
          <li>
            INDUSTRIAL VISIT ( SRI SARAVARAYA COCO-COLA BOTTLING UNIT-KESAVARAM)
          </li>
          <li>
            MoU with CFTRI (CENTRAL FOOD TECHNOLOGICAL RESEARCH INSTITUTE)
          </li>
        </ul>
      </>
    ),
    vision:
      "To be a state of art resource center and offer technical support in research & development (R&D), Quality control (QC), Testing and Training to cater to the needs of food industry especially cottage industries of this region.",
    mission: [
      "To equip students with the practical skills and knowledge required to address current and future challenges in the food industry, preparing them for successful careers in various career paths in the food industry, including food production, quality control, research and development, regulatory affairs and academia.",
      "To support students through mentorship by faculty members, with their expertise in their respective fields to guide students towards academic and professional success.",
      "To nurture future leaders and innovators in the realm of food science and technology, empowering students to drive positive transformation and make meaningful contributions to society.",
    ],
    programsOffered: [
      {
        sno: 1,
        name: "M.Sc. Food science and Technology",
        syllabus: "https://www.aknu.edu.in/UCST/fst.php#",
        intake: 22,
      },
    ],
    faculty: [
      {
        name: "Prof. D. Kalyani",
        designation: "Professor, Head-in-charge of the Department",
        email: "hod.fst@aknu.edu.in",
        phone: "9849419160",
        img: kalyani18, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
      // {
      //   name: "Prof. P. Ramakrishna",
      //   designation: "Professor of Practice",
      //   email: "ramakrishna.p@hotmail.com",
      //   phone: "7702653444",
      //   img: ramakrishna17, // Replace with actual image path if available
      //   profileLink: "#", // Replace with actual profile link if available
      // },
      // {
      //   name: "Ms. M. Lakshmi Lavanya",
      //   designation: "Assistant Professor (Ad-hoc)",
      //   email: "lavanya.fst@aknu.edu.in",
      //   phone: "9492330415",
      //   img: lakshmi, // Replace with actual image path if available
      //   profileLink: "#", // Replace with actual profile link if available
      // },
      {
        name: "Ms. M. Madhulatha Krishnaveni",
        designation: "Assistant Professor (Ad-hoc)",
        email: "madhulatha.fst@aknu.edu.in",
        phone: "9491191679",
        img: MM_Krishnaveni, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
    ],
  },
  {
    name: "Geo_Sciences",
    profile: {
      img: srinivasarao24, // Replace with actual image if available
      name: "Prof. Y Srinivasa Rao",
      designation: "Head of the Department",
      phone: "9440801165",
      email: "geology.ucst@aknu.edu.in",
      qualifications: "",
    },
    about: `The department of Geology in the university was started in the year 2012 with a 2 year PG program in M. Sc. Geology (Petroleum exploration specialization). In 2017 it has introduced a 2 year PG program i.e., M. Sc. (Geophysics). Later, on 22.10.2021 the name of the department of geology has been changed as the department of Geo-Sciences to diversify its academics and to include more academic programs in various geoscience fields’ viz., geography, geo-environments etc.. At present the department offers two 2 year PG programs, two Ph. D. programs and one PG diploma program. The department has developed good infrastructure facilities for its academic activities. It has developed a good number of laboratories viz., Sedimentology laboratory, Geochemistry laboratory, Micro-Palaeontology laboratory, Petrology laboratory and a Geological Museum with the financial support from ONGC and Remote Sensing and GIS laboratory was established with the support of the University. The department has qualified faculty members having different specializations like Geophysics, Hydrogeology, Petrology, Remote Sensing etc. In addition university also invites several experts from other universities, industries and research organisations for delivering invited talks/ expert lectures to students. The department at present runs the student chapters of Society of Petroleum Geophysicists of India and Indian Geophysical Union.`,
    vision:
      "The department has qualified faculty members having different specializations like Geophysics, Hydrogeology, Petrology, Remote Sensing etc.",
    mission: [],
    gallary: [
      { src: img_gallary_Sedimentology_Lab, title: "Sedimentology Lab" },
      { src: img_gallary_Geological_Museum, title: "Geological Museum" },
      { src: img_gallary_Geo_Chemistry_Lab, title: "Geo Chemistry Lab" },
      {
        src: img_gallary_Remote_Sensing_and_GIS_Lab,
        title: "Remote Sensing and GIS lab",
      },
    ],
    awardees: [
      {
        title: "Dr. VINAYA SUNKARA MEMORIAL GOLD MEDAL in MSc Geology",
        description:
          "On the name of Late Dr. Vinaya Sunkara, a gold medal for MSc Geology Topper has been initiated funded by his father Dr. Sunkara Venkateswara Rao, a faculty in geology and a Founder of social organization: Vinaya Sunkara foundation.",
        eligibility: "Topper in MSc Geology, Department of Geosciences",
        list_of_awardees: [
          { year: 2015, name: "Korada Tulasi Rao" },
          { year: 2016, name: "Avugaddi Lakshmi Venkatesh" },
          { year: 2017, name: "Manallapalli Oniel" },
          { year: 2018, name: "Meleti Phaneendra Kumar" },
          { year: 2019, name: "Kantamreddy Swamy" },
        ],
      },
      {
        title: "Dr. DATLA SURYANARAYANA RAJU ENDOWMENT AWARD",
        description:
          "On the name of renowned micro-paleontologist and bio-stratigrapher Late. Dr. DSN Raju, Annual Endowment Award and merit certificate will be given to the first and second merit students in the subject of Stratigraphy and Paleontology in MSc Geology, Dept of Geosciences, UCST, AKNU",
        eligibility:
          "First and Second toppers in Stratigraphy and Paleontology subject in MSc Geology, Department of Geosciences",
        list_of_awardees: [
          { year: 2020, name: "First topper: Kunja Saritha (2082930007)" },
          { year: 2020, name: "Second topper: Eeti Kalyani (2082930001)" },
        ],
      },
      {
        title: "MASAA FELLOWSHIP",
        description:
          "On the name of founder member and geosciences promoter, Late Sri MVG Subramanyam, MASAA (Prof. C Mahadevan’s admirers and students association) Fellowship and merit certificate will be given to the class topper in 1st year MSc Geology.",
        eligibility:
          "Topper in 1st year MSc Geology, Department of Geosciences. Fellowship & Merit Certificate",
        list_of_awardees: [
          { year: 2020, name: "Vemana Chaitanya (2082930011)" },
        ],
      },
    ],
    programsOffered: [
      {
        sno: 1,
        name: "M.Sc Geology",
        syllabus: "https://www.aknu.edu.in/UCST/Syllabus/M.Sc.%20Geology.pdf",
        intake: 20,
      },
      {
        sno: 2,
        name: "M.Sc Geophysics",
        syllabus:
          "https://www.aknu.edu.in/UCST/Syllabus/M.%20Sc.%20Geophysics.pdf",
        intake: 30,
      },
      {
        sno: 3,
        name: "M. Sc. Geoinformatics",
        syllabus:
          "https://www.aknu.edu.in/UCST/Syllabus/Semester1%20Syllabus%20of%20M.%20Sc.%20Geoinformatics%20for%202024-25%20A.%20B..pdf",
        intake: "",
      },
      { sno: 4, name: "Ph.D in Geology", syllabus: "", intake: "" },
      { sno: 5, name: "Ph.D in Geophysics", syllabus: "", intake: "" },
      {
        sno: 6,
        name: "PG Diploma in Mud Logging",
        syllabus:
          "https://www.aknu.edu.in/UCST/Syllabus/PG%20Diploma%20Mud-Logging.pdf",
        intake: 15,
      },
    ],
    faculty: [
      {
        name: "Prof. Y Srinivasa Rao",
        designation: "Professor",
        email: "ysr.geo@aknu.edu.in",
        img: srinivasarao24, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
      {
        name: "Prof. K V Swamy",
        designation: "Professor",
        email: "kvs.geo@aknu.edu.in",
        img: vswamy23, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
      {
        name: "Dr. K Nooka Ratnam",
        designation: "Associate Professor",
        email: "knr.geo@aknu.edu.in",
        img: nookaratnam20, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
      // {
      //   name: "Dr. K Samule Peter",
      //   designation: "Assistant Professor (Ad-hoc)",
      //   email: "ksp.geo@aknu.edu.in",
      //   img: samulepeter21, // Replace with actual image path if available
      //   profileLink: "--", // Profile link not provided
      // },
      {
        name: "Dr. K Sudha Rani",
        designation: "Assistant Professor (Ad-hoc)",
        email: "ksr.geo@aknu.edu.in",
        img: sudharani22, // Replace with actual image path if available
        profileLink: "--", // Profile link not provided
      },
      {
        name: "Dr. G Appa Rao",
        designation: "Assistant Professor (Ad-hoc)",
        email: "gar.geo@aknu.edu.in",
        img: apparrao19, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
      {
        name: "Ms. D Venkata Teja",
        designation: "Assistant Professor (Ad-hoc)",
        email: "teja.geo@aknu.edu.in",
        img: venkatateja25, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
    ],
  },
  {
    name: "Zoology",
    profile: {
      img: kalyani3,
      name: "Prof. D Kalyani",
      designation: "Head of the Department",
      phone: "",
      email: "zoology.ucst@aknu.edu.in",
    },
    about: "",
    mission: [],
    programsOffered: [
      {
        sno: 1,
        name: "M.Sc Zoology",
        syllabus:
          "https://www.aknu.edu.in/UCST/Syllabus/M.%20Sc.%20Zoology-1.pdf",
        intake: 16,
      },
      { sno: 2, name: "Ph.D in Zoology", syllabus: "", intake: "" },
    ],
    faculty: [
      {
        name: "Dr. A Matta Reddy",
        designation: "Associate Professor",
        email: "amr.zoo@aknu.edu.in",
        img: mattareddy6, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
      {
        name: "Prof. K Ramaneswari",
        designation: "Professor",
        email: "ramaneswari.zoo@aknu.edu.in",
        img: K_Ramaneswari, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
      {
        name: "Dr. P Vijaya Nirmala",
        designation: "Associate Professor",
        email: "pvn.zoo@aknu.edu.in",
        img: vijayanirmala40, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
      {
        name: "Prof. D Kalyani",
        designation: "Professor",
        email: "dk.zoo@aknu.edu.in",
        img: kalyani3, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
      {
        name: "Dr. K Satish Kumar",
        designation: "Assistant Professor (Ad-hoc)",
        email: "ksk.zoo@aknu.edu.in",
        img: satishkumar39, // Replace with actual image path if available
        profileLink: "--", // Profile link not provided
      },
    ],
  },
  {
    name: "Mathematics",
    profile: {
      img: img_T_Hymavathi,
      name: "Dr. T Hymavathi",
      designation: "Course Coordinator",
      phone: "",
      email: "maths.ucst@aknu.edu.in",
    },
    about:
      " The Department of Mathematics was established in 2008 to train the young talents. It is situated in the University College of Science & Technology campus at Adikavi Nannaya University. Growing progressively, the department conducts its own Post-Graduate programs in Mathematics with moonshot ambitions of emerging it to a Centre of Excellence in the field of Mathematical sciences and its applications. In the recent years, faculty members of the department began pursuing research in many areas of pure and applied mathematics to achieve significant advances in the science and technology for the better society. The department draw attention on rigorous teaching and knowledge trainings for the students throughout the year to all the Post graduate programs. Over the years, the department of Mathematics has continued to inspire mathematical talents for stepping their careers in the prominent universities in India and all over the world. We are facilitated with well-equipped computing lab with all the latest infrastructural facilities. 5 students qualified in APSET exam who completed their PG course and so many students got jobs in reputed institutions. Also some students are pursuing their Ph.D in NITs and eminent Universities. Also the Department has one Alumni association formed by old students by name Srinivasa Ramanujan Alumni.",
    mission: [
      "To provide rigorous academic training in mathematics through innovative teaching and continuous skill development",
      "To foster research culture among faculty and students by encouraging exploration in diverse areas of pure and applied mathematics",
      "To create opportunities for academic and professional growth by equipping students with knowledge and competencies needed for global careers and higher research",
    ],
    vision: [
      "To evolve as a Centre of Excellence in Mathematical Sciences by nurturing analytical thinking, advancing research in pure and applied mathematics, and preparing students to contribute meaningfully to academia, industry, and society at large.",
    ],
    programsOffered: [
      {
        sno: 1,
        name: "M.Sc Applied Mathematics",
        syllabus:
          "https://www.aknu.edu.in/UCST/Syllabus/M.%20Sc.%20Applied%20Mathematics.pdf",
        intake: 45,
      },
      {
        sno: 2,
        name: "M.Sc Mathematics",
        syllabus: "https://www.aknu.edu.in/UCST/Syllabus/29-08-2023.pdf",
        intake: 45,
      },
      { sno: 3, name: "Ph.D in Mathematics", syllabus: "", intake: "" },
    ],
    faculty: [
      {
        name: "Dr. T Hymavathi",
        designation: "Associate Professor (on-lien)",
        email: "drhymavathi.math@aknu.edu.in", // Email not provided
        img: img_T_Hymavathi, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
      {
        name: "Dr. K Revathi",
        designation: "Assistant Professor (Ad-hoc)",
        email: "revathi.math@aknu.edu.in",
        img: revathi30, // Replace with actual image path if available
        profileLink: "#",
      },
      {
        name: "Mr. T Srinivasa Rao",
        designation: "Assistant Professor (Ad-hoc)",
        email: "tsr.math@aknu.edu.in",
        img: srinivasaraomath27, // Replace with actual image path if available
        profileLink: "#",
      },
      {
        name: "Dr. V Malli Priya",
        designation: "Assistant Professor (Ad-hoc)",
        email: "vm.math@aknu.edu.in",
        img: img_V_Mallipriya, // Replace with actual image path if available
        profileLink: "#",
      },
      {
        name: "Mr. K V M Vara Kumar",
        designation: "Assistant Professor (Ad-hoc)",
        email: "kumar.math@aknu.edu.in",
        img: varakumar29, // Replace with actual image path if available
        profileLink: "#",
      },
      {
        name: "Mr. G Ashok",
        designation: "Assistant Professor (Ad-hoc)",
        email: "ashok.math@aknu.edu.in",
        img: ashok28, // Replace with actual image path if available
        profileLink: "#",
      },
      {
        name: "Ms. K Geetha Lakshmi",
        designation: "Assistant Professor (Ad-hoc)",
        email: "geetha.math@aknu.edu.in",
        img: img_K_Geetha_Lakshmi, // Replace with actual image path if available
        profileLink: "#",
      },
      {
        name: "Dr. L Sujatha",
        designation: "Assistant Professor (Ad-hoc)",
        email: "sujatha.math@aknu.edu.in",
        img: sujatha26, // Replace with actual image path if available
        profileLink: "#",
      },
    ],
  },
  {
    name: "Physics",
    profile: {
      img: rajyalakshmi34,
      name: "Dr. S Rajya Lakshmi",
      designation: "Course Co-ordinator",
      phone: "9491721564",
      email: "srl.phy@aknu.edu.in",
    },
    about:
      " The Department of Physics started with M.Sc., Physics program in 2014. The department is successfully flourishing with 30 students every year. The Department has well-established and well-equipped laboratories to support the students in creative thinking, hands-on experiments, and activity-based learning. The Department has well-qualified faculty from pioneer institutions and the faculty are highly involved in various research disciplines such as Spectroscopic studies, Crystal Growth, and Nanoscience. Many seminars and special lectures by eminent scientists have been arranged for the students. The students are encouraged to present papers in National and International seminars and conferences. The department offers a special course for the PG students to facilitate them to competition in SET/NET/GATE/JEST examinations.",
    vision: [
      " To build a foundation for excellence and encourage the development of the institution as a premier institution through teaching, academic activities, and active research in physics.",
    ],
    mission: [
      "      To awaken the young minds through theory and practical in physics, as well as conduction of academic activities by the department which reflects the development of the institution",
    ],
    programsOffered: [
      {
        sno: 1,
        name: "M.Sc Physics",
        syllabus: "https://www.aknu.edu.in/UCST/Syllabus/M.Sc.%20Physics.pdf",
        intake: 30,
      },
    ],
    faculty: [
      {
        name: "Dr. S Rajya Lakshmi",
        designation: "Assistant Professor (Ad-hoc)",
        email: "srl.phy@aknu.edu.in",
        img: rajyalakshmi34, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
      {
        name: "Dr. Y Sushma Priya",
        designation: "Assistant Professor (Ad-hoc)",
        email: "ysp.phy@aknu.edu.in",
        img: sushmapriya33, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },

      {
        name: "Mr. V Rajasekhar",
        designation: "Assistant Professor (Ad-hoc)",
        email: "vrs.phy@aknu.edu.in",
        img: rajasekhar32, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
      {
        name: "Mr. B. Veera Vamsi Krishna",
        designation: "Assistant Professor (Ad-hoc)",
        email: "bvk.phy@aknu.edu.in",
        img: vamsikrishna31, // Replace with actual image path if available
        profileLink: "#", // Replace with actual profile link if available
      },
    ],
  },

  {
    name: "Physical Education",
    profile: {
      img: phanindra,
      name: "Dr. VVMU Phaneendra",
      designation: "Course Co-ordinator",
      phone: "8297936888",
      email: "phyedu.uced@aknu.edu.in",
      qualifications: "M.A., Ph.D., UGC-NET",
    },
    about: `M.P.Ed course was established in the year 2017 because of great support and interest on Physical Education course by the present Vice-Chancellor Prof. MurruMutyalu Naidugaru. Under the Leadership of Dr.K.Subbarao, Principal, University College of Education, experienced faculty members are working for the course.

M.P.Ed. course focuses on Physical Education discipline. The course deals with subjects such as – sports science, sports medicine, sports psychology, exercise physiology, communication skills and practical training etc.`,
    vision: `To explore the abilities and enhance the physical fitness components of the students for healthful living and sports performance.`,
    mission: [
      "  To offer courses in Physical Education so that it will enable the students to have a better understanding of their Health and Fitness. To safeguard and promote the physical fitness and traditional culture, values and professionalism. To develop state of the infrastructure to facilitate high quality student centric physical education.",
    ],
    programsOffered: [
      {
        sno: 1,
        name: "M.P.Ed",
        syllabus: "https://www.aknu.edu.in/UCEDU/Syllabus/M.P.Ed.pdf",
        intake: 40,
      },
    ],
    faculty: [
      {
        name: "Dr. VVMU Phaneendra",
        designation: "Assistant Professor (Ad-hoc)",
        email: "phaneendra.phyedu@aknu.edu.in",
        img: phanindra, // Replace with actual image path if available
        profileLink: "Profile", // Replace with actual profile link if available
      },
      {
        name: "Dr. K Bala Satyanarayana",
        designation: "Assistant Professor (Ad-hoc)",
        email: "kbs.phyedu@aknu.edu.in",
        img: kbsn,

        profileLink: "Profile",
      },
      {
        name: "Dr. B Rama Gopal",
        designation: "Assistant Director (Ad-hoc)",
        email: "brg.phyedu@aknu.edu.in",
        img: ramagopal,
        profileLink: "Profile",
      },
      {
        name: "Mr. V Soloman Devanand",
        designation: "Coach (Ad-hoc)",
        email: "vsd.phyedu@aknu.edu.in",
        img: solomandevanand,
        profileLink: "Profile",
      },
      {
        name: "Dr. MVSS Narayanamurthy",
        designation: "Coach (Ad-hoc)",
        email: "mvssnm.phyedu@aknu.edu.in",
        img: narayanamurthy,
        profileLink: "Profile",
      },
      {
        name: "Mr. Ch. V Subrahmanyam",
        designation: "Coach (Ad-hoc)",
        email: "chvs.phyedu@aknu.edu.in",
        img: subrahmanyam, // Corrected the image name (it was mistakenly a duplicate in your input)
        profileLink: "Profile",
      },
    ],
  },
  {
    name: "Psychology",
    profile: {
      img: bhavani37,
      name: "Dr. Ch. N K Bhavani",
      designation: "Assistant Professor(Ad-hoc) & Course Co-ordinator",
      phone: "8297936888",
      email: "psychology.ucst@aknu.edu.in",
      qualifications: "M.A., Ph.D., UGC-NET",
    },
    about: `The Department of Psychology was established in the year 2010 with two Assistant Professors. Currently, the Department is running with four highly qualified faculty. The Department was set up to develop an awareness of the importance of studying human behaviour and the societal relevance of psychology. The Department offers M.A. Psychology with an intake of 30 students, which is of four semesters and the curriculum is so designed as to provide strong theoretical, methodological and contemporary knowledge of various areas of Psychology to the students. The purpose is to equip the students with knowledge, skills and values to become an effective and competent professional psychologists. During the course, the students are taken for field visits at mental health centers and counselling cells besides interactive classroom teaching and laboratory training. From time to time, the Department organizes Conferences, Seminars, Workshops and extended lectures from experts in relevant fields are also conducted for the benefit of the faculty and students. This academic training enables the students to work in a broad range of settings such as medical, organizations, counselling centers, NGOs, educational institutions, government and semi-government organizations. The department was also planned to introduce a one-year post-graduation diploma in child & Adolescence guidance and counselling from 2021.`,
    vision: `To explore the abilities and enhance the physical fitness components of the students for healthful living and sports performance.`,
    mission: [
      "  To offer courses in Physical Education so that it will enable the students to have a better understanding of their Health and Fitness. To safeguard and promote the physical fitness and traditional culture, values and professionalism. To develop state of the infrastructure to facilitate high quality student centric physical education.",
    ],
    programsOffered: [
      {
        sno: 1,
        name: "M.Sc Psychology",
        syllabus:
          "https://aknu.edu.in/UCST/Syllabus/MSc%20Psychology%20Syllabus_2023.pdf",
        intake: 30,
      },
      {
        sno: 2,
        name: "POST GRADUATE DIPLOMA IN CHILD AND ADOLESCENT GUIDANCE AND COUNSELLING (PGDACGC)",
        syllabus:
          "https://aknu.edu.in/UCST/Syllabus/PGDCAGC_BOS%20Syllabus%202022%20(1).pdf",
        intake: 40,
      },
      {
        sno: 3,
        name: "Ph.D in Psychology",
        syllabus: "",
        intake: "-",
      },
      {
        sno: 4,
        name: `Certificate Course in "Counselling Skills"`,
        syllabus:
          "https://aknu.edu.in/UCST/Syllabus/Certificate%20Course%20on%20Counselling%20Skills.pdf",
        intake: 30,
      },
    ],
    faculty: [
      {
        name: "Dr. P Raja Sekhar",
        designation: "Assistant Professor (Ad-hoc)",
        email: "prs.psy@aknu.edu.in",
        img: rajasekharpsy36,
        profileLink: "Profile",
      },
      {
        name: "Ms. Ch. N K Bhavani",
        designation: "Assistant Professor (Ad-hoc) & Course Co-ordinator",
        email: "bhavani.psy@aknu.edu.in",
        img: bhavani37,

        profileLink: "Profile",
      },
      {
        name: "Dr. NVVS Narayana",
        designation: "Assistant Professor (Ad-hoc)",
        email: "narayana.psy@aknu.edu.in",
        img: narayana35,
        profileLink: "Profile",
      },
    ],
  },
];

const subDepartsWithFullDataEdu = [
  {
    name: "Aquaculture",
    profile: {
      img: "./images/ArtsImages/ramaneswari.jpg",
      name: "Prof. K Ramaneswari",
      designation: "Head",
      phone: "9491520547",
      email: "aqua.ucst@aknu.edu.in",
      qualifications: "M.A., Ph.D., UGC-NET",
    },
    about:
      "The aquaculture program is initiated in the university in 2016, with a vision of giving importance to the sustainable aquaculture practices, where the students are open to the innovations and developments related to aquaculture. To encourage the students in perception, thinking and knowledge, in view of research and development studies. It will make contributions to universal knowledge, to meet the requirements of the current aquaculture sector where regional needs have privilege. The curriculum is designed as per the requirements of global placements following current trends in scientific developments and research in the field of aquaculture.",
    vision: `Vision for Commerce & Management Studies...`,
    mission: [
      "Mission point 1 for Commerce & Management Studies...",
      "Mission point 2...",
      "Mission point 3...",
    ],
    faculty: [
      {
        name: "Prof. K Ramaneswari",
        designation: "Professor",
        email: "aqua.ucst@aknu.edu.in",
        img: "./images/ArtsImages/ramaneswari.jpg",
        profileLink: "#",
        qualifications: [
          { label: "Ph.D.", value: "Retail Service Quality" },
          { label: "M.Phil.", value: "Marketing Management" },
          { label: "M.B.A.", value: "Marketing Management" },
        ],
        experience: "3 years of Industrial and 23 years of Academic Experience",
        publications:
          "48 papers/articles in national and international journals and conference proceedings. Organized 5 National Workshops, 6 National Seminars, 1 International Seminar. Completed 3 research projects. Currently working on an ICSSR sponsored project.",
        brief: [
          "Senior Faculty Member, Head and Chairman, Board of Studies for the Department of Management Studies, Adikavi Nannaya University, Rajahmundry, India.",
          "Visited USA and Malaysia to present research findings. Research interests: service quality, customer satisfaction, customer loyalty, and retailing.",
          "BRITISHCOUNCIL certified Master Trainer in Communication Skills. Served as executive trainee for GATILTD at Hyderabad.",
          "Email: nudaybhaskar@gmail.com, nub.cms@aknu.edu.in | Ph NO: 9490450510, 9182301625.",
        ],
      },
      {
        name: "Dr. D Sridhar",
        designation: "Assistant Professor(Ad-hoc)",
        email: "sridhar.aqua@aknu.edu.in",
        img: "./images/ArtsImages/sridhar.jpg",
        profileLink: "#",
        qualifications: [
          { label: "MBA", value: "Business Administration" },
          { label: "M.Sc", value: "Statistics" },
          { label: "Ph.D.", value: "Commerce/Management" },
        ],
        experience:
          "Professional/Teaching: 17.9 Years. Administrative: Team Member in AQAR.",
        publications:
          "Journals: National - 3, International - 1. Conferences: National - 2. Books Authored: 1. Workshops/Conferences/Seminars Attended: 18. Invited Talks/Resource Person: 1.",
        brief: [
          "Department: Commerce & Management Studies, University College of Arts & Commerce.",
          "Date of Birth: 10-09-1982. Email: jrs.cms@aknu.edu.in. Phone: 7416151577.",
          "No. of PhDs Guided: Nil. No. of Patents: Nil. No. of Awards: Nil. Collaborations/Foreign Visits: Nil.",
          "Specializations: Business Administration, Statistics, Commerce.",
        ],
      },
    ],
  },

  {
    name: "Biochemistry",
    profile: {
      img: "./images/ArtsImages/Lavanya.jpg",
      name: "Dr. A Lavanya Kumari",
      designation: "Course Co-ordinator",
      phone: "9391773029",
      email: "economics.ucac@aknu.edu.in",
      qualifications: "M.A., Ph.D., UGC-NET",
    },
    about: `The Department of Economics has been commenced initially as five years integrated MS Economics in 2010. Later in 2013 the MS Economics programme has been transformed into two year MA economics course. In the beginning department was headed (I/c) by Prof.S.Teki, Principal, College of Arts and Commerce and at present Dr. T. Anitha Kumari serving as course coordinator. Currently, the department has four faculty members; all are with UGC-NET, AP- SET, and Ph.D. degrees, with different specializations to cater the educational needs of the students. The faculty members are highly competent, experienced and are having specialization in the areas including Agricultural Economics and Industrial Economics. The Department has been toiling to equip the students with emerging economic wisdom, which in turn make the students to face real life and career challenges effectively and efficiently. The department motivates the students towards preparing for the national and the state level competitive examinations and enables them for further educational pursuits. Our students were qualified in UGC- NET, JRF, AP SET and secured different government jobs in public sector and private sector as well. So far, the department organized number of National Seminars and Workshops. Research is taken up in various aspects related to economics besides theoretical and Empirical.`,
    vision: `The department is the desirable place for quality education in Economics; eventually emerge as centre of excellence with excellent faculty, facilities, qualitative research and to serve the community with competitive spirit.`,
    mission: [
      "To provide with a set of quantitative skills and knowledge that will permit the students to succeed as economists",
      "Inculcate healthy competitive spirit towards the successful career in the field of economics to serve the nation.",
      "To improve the professional potentiality of students and staff through education programmes.",
    ],
    programsOffered: [
      {
        sno: 1,
        name: "M.A Economics",
        syllabus: "",
        intake: 30,
      },
    ],
    faculty: [
      {
        name: "Dr. A Lavanya Kumari",
        designation: "Assistant Professor(Ad-hoc)",
        email: "alk.eco@aknu.edu.in",
        img: "./images/ArtsImages/Lavanya.jpg",
        profileLink: "#",
      },
      {
        name: "Dr. P Lakshmi Narayana",
        designation: "Assistant Professor(Ad-hoc)",
        email: "pln.eco@aknu.edu.in",
        img: "././images/ArtsImages/Narayana.jpg",
        profileLink: "#",
      },
      {
        name: "Dr. T Anitha Kumari",
        designation: "Assistant Professor(Ad-hoc)",
        email: "anitha.eco@aknu.edu.in",
        img: "./images/ArtsImages/Anitha.jpg",
        profileLink: "#",
      },
    ],
  },
];

export { departments, subDepartsWithFullData, subDepartsWithFullDataEdu };
