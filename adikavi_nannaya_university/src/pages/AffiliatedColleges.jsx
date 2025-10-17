import React from "react";
import { ArrowUpRight } from "lucide-react";
import CollegeNavigator, {
  LinkNavigator,
} from "../components/CollegeNavigator";
import AknuCdcResources from "../components/AknuResources";

const AffiliatedColleges = () => {
  return (
    <div className="px-6 py-16 md:p-16">
      <h2 className="text-3xl font-bold text-teal-800 mb-4">
        About College Development Council
      </h2>
      <div className="flex flex-col md:flex-row w-full min-h-[260px] overflow-x-hidden">
        <div className="bg-teal-700 md:w-1/4 flex flex-col items-center justify-start pt-10 pb-2">
          <img
            src="./dean.jpg"
            alt="Dr. A Matta Reddy"
            className="w-[210px] h-[240px] object-cover bg-white border-4 border-white mb-4 shadow-md"
          />
          <p className="text-white font-bold text-base mt-4 mb-1 text-left w-[90%]">
            Dr. A Matta Reddy
          </p>
          <p className="text-white text-sm text-left w-[90%] ">Dean</p>
          <p className="text-white text-sm  text-left w-[90%]">
            +91 70930 08474
          </p>
          <p className="text-white text-sm text-left w-[90%]">
            dean.cdc@aknu.edu.in
          </p>
        </div>

        <div className="bg-[#f4e4c9] md:w-5/6 px-10 flex flex-col justify-center">
          <p className="text-gray-700 mb-3 text-[16px]">
            College Development Council, CDC is a concept introduced by UGC in
            Universities with a vision to set up an effective interface between
            the UGC/APSCHE/NCTE/AICTE/BCI/PCI and the colleges affiliated to the
            respective University under it. CDC is one of the pillars of a
            University which brings all affiliated colleges under one roof in a
            formatted way and clear the ambiguities in a transparent way. CDC
            strengthens colleges in all aspects by enforcing to implement the
            norms and regulations prescribed by the UGC and other regulatory
            bodies.
          </p>
          <p className="text-gray-700 mb-3 text-[16px]">
            CDC at Adikavi Nannaya University(AKNU) was established in 2012 with
            a vision to ensure proper planning and integrated development of
            affiliated colleges by providing necessary help and guidance. CDC
            tries to impart quality education to younger generations through
            educational institutions that are spread in East and West Godavari
            districts and is instrumental in promoting the quality of higher
            education. One of the objectives of CDC is to ensure standards of
            infrastructure of all Institutions with respect to the courses they
            run.
          </p>
        </div>
      </div>
<AknuCdcResources/>
      <CollegeNavigator />

      <LinkNavigator />
    </div>
  );
};

export default AffiliatedColleges;
