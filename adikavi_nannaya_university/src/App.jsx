import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
import Carousel from "./components/home/Carousel";
import CardSlider from "./components/home/CardSlider";
import CourseFinder from "./components/home/CourseFinder";
import Glance from "./components/home/Glance";
import VibrantCampuses from "./components/home/VibrantCampuses";
import PrestigiousPartnerships from "./components/home/PrestigiousPartnerships";
import StudentsSay from "./components/home/StudentsSay";
import HumansAknu from "./components/home/HumansAknu";
import UpcomingEvents from "./components/home/UpcomingEvents";
import Footer from "./components/Footer";
import AknuAlumni from "./components/AknuAlumni";

import "./styles.css";
import AboutVC from "./pages/home/AboutVC";
import AboutAKNU from "./pages/home/AboutAKNU";
import Home from "./pages/Home";
// import About from "./pages/AboutUs";

import Contact from "./pages/Contact";
import CACDepartment from "./Departments/CACDepartment";
import AdmissionPage from "./components/AdmissionPage";
import AknuKkd from "./components/AknuKkd";
import AknuTpg from "./components/AknuTpg";
import AknuMain from "./components/AknuMain";
import STDepartment from "./Departments/STDepartment";
import EDepartment from "./Departments/EDepartment";
import EduDepartment from "./Departments/EduDepartment";
import Section_LatestNews from "./sections/page_home/Section_LatestNews";
import Section_Announcements from "./sections/page_home/Section_Announcements";
import Section_Information from "./sections/page_home/Section_Information";
import Courses from "./pages/home/Courses";
import ChatWithUs from "./pages/chat";
import ChatWithUsPage from "./pages/chat_with_us/ChatWithUs";
import Page_CentralLibrary from "./pages/facilities/Page_CentralLibrary";
import Page_GirlsHostel from "./pages/facilities/Page_GirlsHostel";
import Page_SportsBoard from "./pages/facilities/Page_SportsBoard";
import Page_MensHostel from "./pages/facilities/Page_MensHostel";
import NotificationBar from "./components/NotificationBar";
import ProgramFinder from "./components/ProgramFinder";
import CampusLife from "./pages/campusLife";
import LatestNews from "./components/home/LatestNews";
import LanguageCard from "./components/home/LanguageCard";
import PlacementDashboard from "./pages/PlacementDashboard";
import AcademicCV from "./pages/KnowMoreVc";
import AcadamicAffairs from "./pages/AcademicAffairs";
import AdmissionPageLogin from "./components/AdmissionPageLogin";

import Admission from "./pages/Admission";
import WhyChooseUs from "./components/home/WhyChooseUs";
import AknuFaculty from "./components/AknuFaculty";
import BoardResearchStudies from "./components/r&dcell/BoardResearchStudies";
import RecognizedResearchGuides from "./components/r&dcell/RecognizedResearchGuides";
import ROI from "./components/r&dcell/ROI";
import ThesisSection from "./components/r&dcell/ThesisSection";
import PhdAwardees from "./components/r&dcell/PhdAwardees";
import ResearchProjects from "./components/r&dcell/ResearchProjects";
import ResearchAwards from "./components/r&dcell/ResearchAwards";
import Mou from "./components/r&dcell/Mou";
import Patents from "./components/r&dcell/Patents";
import Collaborations from "./components/r&dcell/Collaborations";
import SustainableDevelopment from "./pages/SustainableDevelopment";
import WomenCell from "./pages/WomenCell";
import FeedbackForm from "./pages/FeedbackForm";
import AffiliatedColleges from "./pages/AffiliatedColleges";
import SportsBoard from "./pages/facilities/SportsBoard";
import AboutNss from "./pages/facilities/NSS/AboutNss";
import MajorActivities from "./pages/facilities/NSS/MajorActivities";

import SpecialCamp from "./pages/facilities/NSS/SpecialCamp";
import RegularActivities from "./pages/facilities/NSS/RegularActivities";
import ExecutiveCouncil from "./components/ExecutiveCoucil";
import AdministrativeRoles from "./components/AdministrativeRoles";
import Page_FeeStructrure from "./pages/fee/Page_FeeStructure";
import Page_ExamFee from "./pages/fee/Page_ExamFee";
import Page_CertificateFee from "./pages/fee/Page_CertificateFee";
import Page_FeeStatus from "./pages/fee/Page_FeeStatus";
import FormUpload from "./pages/FormData";
import MultiPageForm from "./pages/formdata/MultiPageForm";
import AdminDashboard from "./pages/FormUploadAdmin";
import DynamicSection from "./components/home/dynamicSection";
import NotFound from "./components/NotFound";
import Studentaffairs from "./components/home/Studentaffairs";
import Spruha from "./components/home/Spruha";
import VideoGallery from "./components/home/InternationalStudents";
import STCell from "./components/home/STCell";
import EqualOpportunityCell from "./components/home/EqualOpportunityCell";
import Iqac from "./components/home/Iqac";

import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import StudentResultViewer from "./pages/results/results";
import EduPharmacy from "./Departments/pharmacyDepartment";
import NannayaVani from "./components/home/nannayaVani/NannayaVani";
import PgSyllabus from "./pages/syllabus/PgSyllabus";
import UgSyllabus from "./pages/syllabus/UgSyllabus";
import RTIPage from "./pages/RTIPage";
import FinancePage from "./pages/Financepage";
import ReviewPage from "./pages/fee/CertPreview";
import PaymentSuccess from "./pages/fee/PaymentSuccess";
import ExamFeeForm from "./pages/fee/ExamFee";
import AffiliationFeeForm from "./pages/fee/AfffilitiedForm";
import SportsFeeForm from "./pages/fee/SportsFee";
import HostelFeeForm from "./pages/fee/HostelFee";
import AdmissionFeeForm from "./pages/fee/AdmissionFee";
import UnderDevelopment from "./components/underDevelopment/UnderDevelopment";
import AKNULMS from "./components/home/quickLinks/AknuLms";
import UGCCell from "./pages/committe/UgcCell";
import CommitteeCell from "./pages/committe";
import ChatBot_Thinkstack from "./components/Chatbot";
import Admission_ApplyNowForm from "./forms/Admission_ApplyNowForm";
import AlumniProfilePage from "./pages/AlumniProfilePage";
// import NavBar from "./components/navbars";
import MainNavBar from "./components/navbars";
import AdmissionModule from "./pages/admission/Admission";

const ScrollToHashElement = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);

  return null;
};

function App() {
  useEffect(() => {
    const now = Date.now();
    const lastReset = localStorage.getItem("lastReset");
    const oneDay = 24 * 60 * 60 * 1000;

    if (!lastReset || now - parseInt(lastReset, 10) > oneDay) {
      localStorage.clear();
      localStorage.setItem("lastReset", now);
      console.log("All localStorage keys cleared after 24h");
    }
  }, []);

  return (
    <Router>
      {/* <Navbar /> */}
      <MainNavBar />
      <Routes>
        {/* Home route */}
        <Route
          path="/"
          element={
            <>
              <ScrollToHashElement />
              <NotificationBar />
              <Carousel />
              <AboutAKNU />
              <AboutVC />
              <CardSlider />
              <WhyChooseUs />
              <Glance />
              <VibrantCampuses />
              <HumansAknu />
              <LatestNews />
              <Section_Information />
              <StudentsSay />
              <PrestigiousPartnerships />
              <DynamicSection />
              {/* <VideoGallery/> */}
            </>
          }
        />

        <Route path="/courses" element={<Courses />} />
        <Route path="/alumni" element={<AknuAlumni />} />
        <Route path="/alumni/profile" element={<AlumniProfilePage />} />
        <Route path="/chatWithUs" element={<ChatWithUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/AdmissionPage" element={<AdmissionPage />} />
        <Route path="/formupload" element={<MultiPageForm />} />

        <Route path="/admissionPageAuth" element={<AdmissionPageLogin />} />

        <Route path="/kakinada/campus-life" element={<AknuKkd />} />
        <Route path="/tadepalligudem/campus-life" element={<AknuTpg />} />
        <Route path="/CACdepartment" element={<CACDepartment />} />
        <Route path="/STdepartment" element={<STDepartment />} />
        <Route path="/Engdepartment" element={<EDepartment />} />
        <Route path="/EduPharmacy" element={<EduPharmacy />} />
        <Route path="/Edudepartment" element={<EduDepartment />} />
        <Route path="/chat-with-us" element={<ChatWithUsPage />} />
        {/* FACILITIES */}
        <Route path="/facilities/library" element={<Page_CentralLibrary />} />
        <Route path="/facilities/hostel/boys" element={<Page_MensHostel />} />
        <Route path="/facilities/hostel/girls" element={<Page_GirlsHostel />} />
        <Route path="/facilities/sports" element={<Page_SportsBoard />} />

        {/* Affiliated Colleges */}
        <Route path="/affiliatedColleges" element={<AffiliatedColleges />} />

        <Route path="/ProgramFinder" element={<ProgramFinder />} />
        <Route path="/CampusLife" element={<CampusLife />} />
        <Route path="/AboutVC" element={<AcademicCV />} />
        <Route path="/Placement" element={<PlacementDashboard />} />
        <Route path="/academic_calendar" element={<AcadamicAffairs />} />
        {/* Anku Faculty */}
        <Route path="/faculty-section" element={<AknuFaculty />} />
        <Route path="/executive-council" element={<ExecutiveCouncil />} />
        <Route path="/administrative-roles" element={<AdministrativeRoles />} />

        <Route path="/review" element={<ReviewPage />} />
        <Route path="/application-status" element={<PaymentSuccess />} />
        <Route path="/exam-fee" element={<ExamFeeForm />} />
        <Route path="/affiliation-fee" element={<AffiliationFeeForm />} />
        <Route path="/sports-fee" element={<SportsFeeForm />} />
        <Route path="/hostel-fee" element={<HostelFeeForm />} />
        <Route path="/admission-fee" element={<AdmissionFeeForm />} />

        {/* AdministrativeRoles */}
        <Route
          path="/sustainabledevelopment"
          element={<SustainableDevelopment />}
        />

        <Route path="/womencell" element={<WomenCell />} />
        <Route path="/results" element={<StudentResultViewer />} />
        <Route path="/feedback" element={<FeedbackForm />} />

        <Route
          path="/sustainabledevelopment"
          element={<SustainableDevelopment />}
        />

        <Route path="/womencell" element={<WomenCell />} />
        <Route path="/feedback" element={<FeedbackForm />} />

        {/* R&D Cell */}
        <Route
          path="/board-research-studies"
          element={<BoardResearchStudies />}
        />
        <Route
          path="/recognized-research-guides"
          element={<RecognizedResearchGuides />}
        />
        <Route path="/roi" element={<ROI />} />
        <Route path="/thesis-section" element={<ThesisSection />} />
        <Route path="/phd-awardees" element={<PhdAwardees />} />
        <Route path="/research-projects" element={<ResearchProjects />} />
        <Route path="/research-projects" element={<ResearchProjects />} />
        <Route path="/research-awards" element={<ResearchAwards />} />
        <Route path="/mou" element={<Mou />} />
        <Route path="/patents" element={<Patents />} />
        <Route path="/collaborations" element={<Collaborations />} />
        {/* CampusLife */}
        {/* <ProgramFinder/> */}
        <Route path="/sportboard" element={<SportsBoard />} />

        {/* nss router */}
        <Route path="/AboutNss" element={<AboutNss />} />
        <Route path="/MajorActivitiesNss" element={<MajorActivities />} />
        <Route path="/RegularActivitiesNss" element={<RegularActivities />} />

        <Route path="/SpecialCampNss" element={<SpecialCamp />} />
        <Route path="/fee-pay" element={<Page_CertificateFee />} />
        <Route path="/redirection" element={<UnderDevelopment />} />
        <Route path="/fee-pay/exam" element={<Page_ExamFee />} />
        <Route path="/fee-pay/status" element={<Page_FeeStatus />} />
        <Route path="/fee-structure" element={<Page_FeeStructrure />} />
        <Route path="/student-affairs" element={<Studentaffairs />} />
        <Route path="/spruha" element={<Spruha />} />
        <Route path="/international-student" element={<VideoGallery />} />

        <Route path="/SC-ST-CELL" element={<STCell />} />
        <Route path="/NannayaVani" element={<NannayaVani />} />
        <Route path="/pg-syllabus" element={<PgSyllabus />} />
        <Route path="/ug-syllabus" element={<UgSyllabus />} />
        <Route path="/RTIPage" element={<RTIPage />} />
        <Route path="/FinancePage" element={<FinancePage />} />
        <Route path="/lms" element={<AKNULMS />} />
        <Route path="/committee_cells" element={<CommitteeCell />} />
        <Route path="/admission" element={<AdmissionModule />} />

        <Route
          path="/equal-opportunity-cell"
          element={<EqualOpportunityCell />}
        />
        <Route path="/iqac" element={<Iqac />} />
        {/* <Route path="/admin" element={<AdminDashboard />} /> */}

        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      {/* <ChatBot_Thinkstack /> */}
      {/* Modal Forms */}
      <Admission_ApplyNowForm />
    </Router>
  );
}

export default App;
