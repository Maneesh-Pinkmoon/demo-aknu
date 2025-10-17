import React, { useEffect, useState } from "react";
import { Handshake } from "lucide-react";
import { Users, Globe, Award } from "lucide-react";
import { aknuNewLogo, allumni1 } from "../assets";
import ReCAPTCHA from "react-google-recaptcha";
import { BackButton } from "./BackButton";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import AlumniDonationForm from "../forms/AlumniDonationForm";
import AlumniLoginForm from "../forms/AlumniLoginForm";
import HashModal from "./HashModal";
import axios from "axios";
import { ChevronLeft } from "lucide-react";
import AlumniTextSphere from "../sections/page_alumni_profile/AlumniTextSphere";
import KnowYourAlmamater from "../sections/page_alumni_profile/KnowYourAlumni";
import AlumniAmbassadors from "../sections/page_alumni_profile/AlumniAmbassadors";
import ParticipationSection from "../sections/page_alumni_profile/ParticipationSection";
import CelebrateAlumni from "../sections/page_alumni_profile/CelebrateALumni";
import TimelineSection from "../sections/page_alumni_profile/TimeLineSection";
import VolunteerSection from "../sections/page_alumni_profile/VolunteerSection";
import ConnectWithUs from "../sections/page_alumni_profile/ConnectWithUs";
import HostEventSection from "../sections/page_alumni_profile/HostEvent";

const AknuAlumni = () => {
  const [showForm, setShowForm] = useState(false);
  const currentYear = new Date().getFullYear();
  const [recaptchaValue, setRecaptchaValue] = useState(null);
  const navigate = useNavigate();
  const [isRegNoExists, setIsRegNoExists] = useState("NONE");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Read the token from cookie
    const token = Cookies.get("alumni_token");
    setIsLoggedIn(!!token);
  }, []);

  useEffect(() => {
    if (showForm) {
      // Store the current scroll position
      const scrollY = window.scrollY;

      // Lock the scroll
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";

      // Cleanup function to restore scroll
      return () => {
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.width = "";
        document.body.style.overflow = "";
        window.scrollTo(0, scrollY);
      };
    }
  }, [showForm]);

  // Only show pass out years from 2006 to current year
  const passOutYears = Array.from(
    { length: currentYear - 2006 + 1 },
    (_, i) => 2006 + i
  );

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    passOutYear: currentYear,
    branch: "",
    email: "",
    currentOccupation: "",
    // New fields
    college: "",
    phone: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    country: "",
    photo: null,
    photoPreview: "",
    description: "",
    currentDesignation: "",
    currentCompany: "",
    highestQualification: "",
    terms: false,
    // NEW FIELDS
    reg_no: "",
    username: "",
    password: "",
    password_confirm: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    let { name, value, type, checked } = e.target;
    if (name === "reg_no") {
      value = value.replace(/\D/g, "");
    }
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    // Validate file type
    if (!file.type.match("image.*")) {
      setError("Please select an image file (JPEG/PNG)");
      return;
    }

    // Validate file size (2MB max)
    if (file.size > 2 * 1024 * 1024) {
      setError("File size too large (max 2MB)");
      return;
    }

    // Create preview URL
    const previewUrl = URL.createObjectURL(file);

    setFormData((prev) => ({
      ...prev,
      photo: file,
      photoPreview: previewUrl,
    }));
  };

  const handleRecaptchaChange = (value) => {
    setRecaptchaValue(value);
  };

  // Clean up object URL
  useEffect(() => {
    return () => {
      if (formData.photoPreview) {
        URL.revokeObjectURL(formData.photoPreview);
      }
    };
  }, [formData.photoPreview]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    if (!recaptchaValue) {
      setError("Please complete the captcha.");
      setIsSubmitting(false);
      return;
    }

    if (formData.password !== formData.password_confirm) {
      setError("Password didnt match");
      setIsSubmitting(false);
      return;
    }

    if (!formData.terms) {
      setError("Please accept the terms and conditions");
      setIsSubmitting(false);
      return;
    }

    try {
      // Create FormData for file upload
      const formDataToSend = new FormData();

      // Append all fields except photoPreview
      Object.keys(formData).forEach((key) => {
        if (key !== "photoPreview") {
          formDataToSend.append(key, formData[key]);
        }
      });

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}api/alumni-form/alumni-registration`,
        {
          method: "POST",
          body: formDataToSend,
        }
      );

      if (!response.ok) {
        throw new Error("Registration failed. Please try again.");
      }

      const data = await response.json();

      setSubmitSuccess(true);
      // Reset form after successful submission
      setFormData({
        firstName: "",
        lastName: "",
        passOutYear: currentYear,
        branch: "",
        email: "",
        currentOccupation: "",
        college: "",
        phone: "",
        address1: "",
        address2: "",
        city: "",
        state: "",
        country: "",
        photo: null,
        photoPreview: "",
        description: "",
        currentDesignation: "",
        currentCompany: "",
        highestQualification: "",
        terms: false,
        // NEW FIELDS
        reg_no: "",
        username: "",
        password: "",
        password_confirm: "",
      });
      setRecaptchaValue(null);
      // Redirect to Home Page
      navigate("/");
    } catch (err) {
      console.error("Error submitting form:", err);
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleForm = () => {
    setShowForm(!showForm);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <img
          src="https://old.aknu.edu.in/images/Gallery/11-03-2025%20(3).jpeg"
          alt="aknu alumni"
          className="w-full h-96 object-cover flex"
        />
        <div className="absolute inset-0 pb-5 flex items-end justify-center">
          <div className="text-center px-4">
            <h1 className="text-5xl font-bold text-white mb-4 font-serif tracking-wide">
              AKNU Alumni Network
            </h1>
            <p className="text-xl text-white max-w-2xl mx-auto">
              Connecting generations of excellence. Stay connected, stay
              involved.
            </p>

            <button
              onClick={toggleForm}
              className="bg-[#00786F] text-white font-semibold px-8 py-4  shadow-lg hover:bg-teal-900 transition-all duration-300 inline-block text-center hover:shadow-xl transform hover:-translate-y-1 mt-2"
            >
              Join Our Network
            </button>
            <a
              href="#alumni/login"
              className="bg-[#00786F] text-white font-semibold px-8 py-4  shadow-lg hover:bg-teal-900 transition-all duration-300 inline-block text-center hover:shadow-xl transform hover:-translate-y-1 ml-2"
            >
              Login
            </a>

            <a
              href="#alumni/donation"
              className="bg-[#00786F] text-white font-semibold px-8 py-4  shadow-lg hover:bg-teal-900 transition-all duration-300 inline-block text-center hover:shadow-xl transform hover:-translate-y-1 ml-2"
            >
              Donate
            </a>
          </div>
        </div>
        {/* <div>
          <AlumniTextSphere
            className="flex-1"
            items={[
              "Entrepreneurship", "Leadership", "Nostalgia", "Reconnect",
              "Heritage", "Futuristic", "Giving Back", "Networking"
            ]}
          />
        </div> */}
      </div>
      {/* Stats Section */}
      <div className="py-10 bg-white pt-7">
        <button
          onClick={() => navigate("/")}
          className={`flex items-center ml-6 text-teal-700 text-[14px] hover:text-[#005f53] font-semibold text-base mb-2 `}
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          Back to main site
        </button>
        <KnowYourAlmamater />
        <div className="relative pt-16">
          {/* Gradient background */}
          <div className="absolute inset-0 bg-gradient-to-b from-teal-50 to-white z-0"></div>

          <div className="relative z-10 mx-auto px-4 sm:px-16" id="association">
            <div className="mt-5 grid grid-cols-1 gap-8 sm:grid-cols-3">
              {[
                {
                  number: "12K+",
                  label: "Alumni Members",
                  color: "text-yellow-500",
                  icon: Users,
                },
                {
                  number: "15",
                  label: "Countries Represented",
                  color: "text-red-500",
                  icon: Globe,
                },
                {
                  number: "18+",
                  label: "Years of Legacy",
                  color: "text-blue-500",
                  icon: Award,
                },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 border border-gray-100 hover:shadow-xl"
                >
                  <div className="relative p-8 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#00786F]/10 text-white transition-transform duration-300">
                      <stat.icon
                        size={28}
                        className="w-10 h-10 text-[#00786F]"
                      />
                    </div>

                    <h3
                      className={`mt-6 text-4xl sm:text-5xl font-extrabold tracking-tight text-[#00786F]`}
                    >
                      {stat.number}
                    </h3>

                    <p className="mt-2 text-lg font-medium text-gray-600 group-hover:text-gray-800">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Registration Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div
            className="
        bg-white rounded-xl shadow-2xl w-full max-w-4xl relative
        transform transition-all duration-300 ease-out
        animate-slide-up
      "
          >
            <style jsx>{`
              @keyframes slideUp {
                0% {
                  transform: translateY(50px);
                  opacity: 0;
                }
                100% {
                  transform: translateY(0);
                  opacity: 1;
                }
              }
              .animate-slide-up {
                animation: slideUp 0.3s ease-out forwards;
              }
            `}</style>

            {/* Success/Error Modal Overlay */}
            {(submitSuccess || error) && (
              <div className="fixed inset-0 z-50 flex items-center justify-center">
                <div className="absolute inset-0 bg-black/40" />
                <div
                  className={`relative bg-white rounded-lg shadow-xl px-8 py-6 min-w-[280px] max-w-xs mx-auto text-center flex flex-col items-center ${
                    submitSuccess
                      ? "border border-green-400"
                      : "border border-red-400"
                  }`}
                  style={{ zIndex: 100 }}
                >
                  <button
                    onClick={() => {
                      setSubmitSuccess(false);
                      setError(null);
                    }}
                    className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 p-1 rounded-full focus:outline-none"
                    aria-label="Close"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                  <div
                    className={`mb-2 text-lg font-semibold ${
                      submitSuccess ? "text-green-700" : "text-red-700"
                    }`}
                  >
                    {submitSuccess ? "Registered!" : "Error"}
                  </div>
                  {error && <div className="text-red-600 text-sm">{error}</div>}
                </div>
              </div>
            )}

            {/* Main Modal Layout */}
            <div className="relative flex flex-col h-[90vh]">
              {/* Close Button */}
              <button
                onClick={toggleForm}
                className="absolute top-4 right-4 text-white hover:text-gray-400 transition"
              >
                ✕
              </button>

              {/* Header */}
              <div className="p-4 bg-teal-800 text-white shadow-md flex-shrink-0">
                <h2 className="text-2xl font-bold">Alumni Registration</h2>
              </div>

              {/* Scrollable Content */}
              <div className="flex flex-col flex-1 min-h-0">
                {/* Main Form Container */}
                <div id="alumniFormScroll" className="flex-1 overflow-y-auto">
                  <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 lg:grid-cols-2 max-w-7xl mx-auto"
                  >
                    {/* Left Column - Personal & Academic Info */}
                    <div className="p-4 md:p-6 lg:p-8 h-full overflow-y-auto">
                      <div className="space-y-5">
                        <div className="bg-white p-4 rounded-lg shadow-sm">
                          <div
                            className={`flex gap-3 ${isRegNoExists === "CHECKING" ? "text-gray-400 cursor-wait" : ""}`}
                          >
                            <div className="flex-1">
                              <label
                                htmlFor="reg_no"
                                className="block text-sm font-medium text-gray-700 mb-1"
                              >
                                Registration No*
                              </label>
                              <input
                                disabled={isRegNoExists === "CHECKING"}
                                type="text"
                                id="reg_no"
                                name="reg_no"
                                value={formData.reg_no}
                                maxLength={30}
                                onChange={handleChange}
                                // onInput={(e) => {
                                //   e.target.value = e.target.value.replace(
                                //     /[^a-zA-Z' ]/g,
                                //     ""
                                //   );
                                // }}
                                // required
                                className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${isRegNoExists === "CHECKING" ? "text-gray-400 cursor-wait" : ""}`}
                              />
                            </div>
                            <div className="flex flex-col flex-0">
                              <label className="block text-sm font-medium text-gray-700 mb-1 opacity-0 select-none">
                                .
                              </label>
                              <button
                                disabled={isRegNoExists === "CHECKING"}
                                onClick={async (e) => {
                                  e.preventDefault();
                                  setIsRegNoExists("CHECKING");
                                  const res = await axios.get(
                                    `${import.meta.env.VITE_API_URL}api/alumni/alumni-reg-check/${formData.reg_no}`
                                  );
                                  if (res.data.exists) {
                                    setIsRegNoExists("EXISTS");
                                  } else {
                                    setIsRegNoExists("NOT_EXISTS");
                                  }
                                  setTimeout(() => {
                                    setIsRegNoExists("NONE");
                                  }, 5000);
                                }}
                                className={`bg-[#00786F] flex-1 text-white w-full px-4 rounded ${isRegNoExists === "CHECKING" ? "text-gray-400 cursor-wait opacity-75" : ""}`}
                              >
                                Search
                              </button>
                            </div>
                          </div>
                          {isRegNoExists === "CHECKING" ? (
                            <div className="text-gray-400">Checking . . .</div>
                          ) : null}
                          {isRegNoExists === "EXISTS" ? (
                            <div className="text-green-600">
                              Registration Number exists
                            </div>
                          ) : null}
                          {isRegNoExists === "NOT_EXISTS" ? (
                            <div className="text-red-500">
                              Registration Number not exists
                            </div>
                          ) : null}
                        </div>

                        {/* Personal Information Section */}
                        <div className="bg-white p-4 rounded-lg shadow-sm">
                          <h3 className="text-lg font-semibold text-teal-700 mb-4">
                            Personal Information
                          </h3>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label
                                htmlFor="firstName"
                                className="block text-sm font-medium text-gray-700 mb-1"
                              >
                                First Name*
                              </label>
                              <input
                                type="text"
                                id="firstName"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
                                onInput={(e) => {
                                  e.target.value = e.target.value.replace(
                                    /[^a-zA-Z' ]/g,
                                    ""
                                  );
                                }}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                              />
                            </div>

                            <div>
                              <label
                                htmlFor="lastName"
                                className="block text-sm font-medium text-gray-700 mb-1"
                              >
                                Last Name*
                              </label>
                              <input
                                type="text"
                                id="lastName"
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleChange}
                                onInput={(e) => {
                                  e.target.value = e.target.value.replace(
                                    /[^a-zA-Z' ]/g,
                                    ""
                                  );
                                }}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                              />
                            </div>
                          </div>

                          <div className="mt-4">
                            <label
                              htmlFor="photo"
                              className="block text-sm font-medium text-gray-700 mb-1"
                            >
                              Profile Photo
                            </label>
                            <input
                              type="file"
                              id="photo"
                              name="photo"
                              accept="image/*"
                              onChange={handleFileChange}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                            />
                            <p className="text-xs text-gray-500 mt-1">
                              Maximum file size: 100kb (JPEG/PNG)
                            </p>
                            {formData.photoPreview && (
                              <div className="mt-2">
                                <img
                                  src={formData.photoPreview}
                                  alt="Profile preview"
                                  className="h-20 w-20 rounded-full object-cover"
                                />
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Academic Information Section */}
                        <div className="bg-white p-4 rounded-lg shadow-sm">
                          <h3 className="text-lg font-semibold text-teal-700 mb-4">
                            Academic Information
                          </h3>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label
                                htmlFor="college"
                                className="block text-sm font-medium text-gray-700 mb-1"
                              >
                                College/University*
                              </label>
                              <input
                                type="text"
                                id="college"
                                name="college"
                                value={formData.college}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                              />
                            </div>

                            <div>
                              <label
                                htmlFor="passOutYear"
                                className="block text-sm font-medium text-gray-700 mb-1"
                              >
                                Pass Out Year*
                              </label>
                              <select
                                id="passOutYear"
                                name="passOutYear"
                                value={formData.passOutYear}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                                required
                              >
                                <option value="" disabled>
                                  Select Year
                                </option>
                                {Array.from(
                                  { length: 50 },
                                  (_, i) => new Date().getFullYear() - i
                                ).map((year) => (
                                  <option key={year} value={year}>
                                    {year}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div>
                              <label
                                htmlFor="branch"
                                className="block text-sm font-medium text-gray-700 mb-1"
                              >
                                Branch/Department*
                              </label>
                              <select
                                id="branch"
                                name="branch"
                                value={formData.branch}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                                required
                              >
                                <option value="">Select Branch</option>
                                <option value="B.A">B.A</option>
                                <option value="B.Com">B.Com</option>
                                <option value="B.Sc">B.Sc</option>
                                <option value="B.Ed">B.Ed</option>
                                <option value="B.Tech">B.Tech</option>
                                <option value="B.P.Ed">B.P.Ed</option>
                                <option value="BBA">BBA</option>
                                <option value="BCA">BCA</option>
                                <option value="BFA">BFA</option>
                                <option value="BHM">BHM</option>
                                <option value="B.Li.Sc">B.Li.Sc</option>
                                <option value="B.Pharma">B.Pharma</option>
                                <option value="B.S.W">B.S.W</option>
                                <option value="B.Voc">B.Voc</option>
                                <option value="M.A">M.A</option>
                                <option value="M.Com">M.Com</option>
                                <option value="M.Sc">M.Sc</option>
                                <option value="M.Ed">M.Ed</option>
                                <option value="M.Tech">M.Tech</option>
                                <option value="M.P.Ed">M.P.Ed</option>
                                <option value="MBA">MBA</option>
                                <option value="MCA">MCA</option>
                                <option value="MFA">MFA</option>
                                <option value="MHM">MHM</option>
                                <option value="M.Li.Sc">M.Li.Sc</option>
                                <option value="M.Pharma">M.Pharma</option>
                                <option value="M.S.W">M.S.W</option>
                                <option value="M.Voc">M.Voc</option>
                                <option value="PG Diploma">PG Diploma</option>
                                <option value="Ph.D">Ph.D</option>
                              </select>
                            </div>

                            <div>
                              <label
                                htmlFor="highestQualification"
                                className="block text-sm font-medium text-gray-700 mb-1"
                              >
                                Highest Qualification*
                              </label>
                              <select
                                id="highestQualification"
                                name="highestQualification"
                                value={formData.highestQualification}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                                required
                              >
                                <option value="">Select Qualification</option>
                                <option value="High School">High School</option>
                                <option value="Diploma">Diploma</option>
                                <option value="Bachelor's Degree">
                                  Bachelor's Degree
                                </option>
                                <option value="Master's Degree">
                                  Master's Degree
                                </option>
                                <option value="Doctorate">Doctorate</option>
                                <option value="Post Doctorate">
                                  Post Doctorate
                                </option>
                                <option value="Professional Certification">
                                  Professional Certification
                                </option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Column - Contact & Professional Info */}
                    <div className="p-4 md:p-6 lg:p-8 bg-gray-50 h-full overflow-y-auto">
                      <div className="space-y-5">
                        {/* Contact Information Section */}
                        <div className="bg-white p-4 rounded-lg shadow-sm">
                          <h3 className="text-lg font-semibold text-teal-700 mb-4">
                            Contact Information
                          </h3>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label
                                htmlFor="email"
                                className="block text-sm font-medium text-gray-700 mb-1"
                              >
                                Email Address*
                              </label>
                              <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                              />
                            </div>

                            <div>
                              <label
                                htmlFor="phone"
                                className="block text-sm font-medium text-gray-700 mb-1"
                              >
                                Phone Number*
                              </label>
                              <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                pattern="[0-9]{10}"
                                maxLength="10"
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                                placeholder="10-digit number"
                              />
                            </div>
                          </div>

                          <div className="mt-4">
                            <label
                              htmlFor="address1"
                              className="block text-sm font-medium text-gray-700 mb-1"
                            >
                              Address Line 1*
                            </label>
                            <input
                              type="text"
                              id="address1"
                              name="address1"
                              value={formData.address1}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                              placeholder="Street address, P.O. box, company name"
                            />
                          </div>

                          <div className="mt-4">
                            <label
                              htmlFor="address2"
                              className="block text-sm font-medium text-gray-700 mb-1"
                            >
                              Address Line 2
                            </label>
                            <input
                              type="text"
                              id="address2"
                              name="address2"
                              value={formData.address2}
                              onChange={handleChange}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                              placeholder="Apartment, suite, unit, building, floor, etc."
                            />
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                            <div>
                              <label
                                htmlFor="city"
                                className="block text-sm font-medium text-gray-700 mb-1"
                              >
                                City*
                              </label>
                              <input
                                type="text"
                                id="city"
                                name="city"
                                value={formData.city}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                              />
                            </div>

                            <div>
                              <label
                                htmlFor="state"
                                className="block text-sm font-medium text-gray-700 mb-1"
                              >
                                State/Province*
                              </label>
                              <input
                                type="text"
                                id="state"
                                name="state"
                                value={formData.state}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                              />
                            </div>

                            <div>
                              <label
                                htmlFor="country"
                                className="block text-sm font-medium text-gray-700 mb-1"
                              >
                                Country*
                              </label>
                              <select
                                id="country"
                                name="country"
                                value={formData.country}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                                required
                              >
                                <option value="">Select Country</option>
                                <option value="India">India</option>
                                <option value="United States">
                                  United States
                                </option>
                                <option value="United Kingdom">
                                  United Kingdom
                                </option>
                                <option value="Canada">Canada</option>
                                <option value="Australia">Australia</option>
                                <option value="Other">Other</option>
                              </select>
                            </div>
                          </div>
                        </div>

                        {/* Professional Information Section */}
                        <div className="bg-white p-4 rounded-lg shadow-sm">
                          <h3 className="text-lg font-semibold text-teal-700 mb-4">
                            Professional Information
                          </h3>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label
                                htmlFor="currentOccupation"
                                className="block text-sm font-medium text-gray-700 mb-1"
                              >
                                Current Occupation*
                              </label>
                              <input
                                type="text"
                                id="currentOccupation"
                                name="currentOccupation"
                                value={formData.currentOccupation}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                                placeholder="e.g., Software Engineer, Teacher, etc."
                              />
                            </div>

                            <div>
                              <label
                                htmlFor="currentDesignation"
                                className="block text-sm font-medium text-gray-700 mb-1"
                              >
                                Current Designation*
                              </label>
                              <input
                                type="text"
                                id="currentDesignation"
                                name="currentDesignation"
                                value={formData.currentDesignation}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                                placeholder="e.g., Senior Developer, Manager, etc."
                              />
                            </div>

                            <div>
                              <label
                                htmlFor="currentCompany"
                                className="block text-sm font-medium text-gray-700 mb-1"
                              >
                                Current Company
                              </label>
                              <input
                                type="text"
                                id="currentCompany"
                                name="currentCompany"
                                value={formData.currentCompany}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                              />
                            </div>
                          </div>

                          <div className="mt-4">
                            <label
                              htmlFor="description"
                              className="block text-sm font-medium text-gray-700 mb-1"
                            >
                              Profile Description* (Max 500 characters)
                            </label>
                            <textarea
                              id="description"
                              name="description"
                              value={formData.description}
                              onChange={handleChange}
                              maxLength="500"
                              rows="4"
                              required
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                              placeholder="Tell us about your professional journey, achievements, and interests..."
                            ></textarea>
                            <p className="text-xs text-gray-500 mt-1">
                              {formData.description.length}/500 characters
                            </p>
                          </div>
                        </div>

                        {/* USERNAME PASSWORD */}
                        <div className="bg-white p-4 rounded-lg shadow-sm">
                          <div>
                            <label
                              htmlFor="username"
                              className="block text-sm font-medium text-gray-700 mb-1"
                            >
                              Username*
                            </label>
                            <input
                              type="text"
                              id="username"
                              name="username"
                              value={formData.username}
                              onChange={handleChange}
                              // onInput={(e) => {
                              //   e.target.value = e.target.value.replace(
                              //     /[^a-zA-Z' ]/g,
                              //     ""
                              //   );
                              // }}
                              required
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                            />
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                            <div>
                              <label
                                htmlFor="password"
                                className="block text-sm font-medium text-gray-700 mb-1"
                              >
                                Password*
                              </label>
                              <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                // onInput={(e) => {
                                //   e.target.value = e.target.value.replace(
                                //     /[^a-zA-Z' ]/g,
                                //     ""
                                //   );
                                // }}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                              />
                            </div>

                            <div>
                              <label
                                htmlFor="password_confirm"
                                className="block text-sm font-medium text-gray-700 mb-1"
                              >
                                Confirm Password*
                              </label>
                              <input
                                type="password"
                                id="password_confirm"
                                name="password_confirm"
                                value={formData.password_confirm}
                                onChange={handleChange}
                                // onInput={(e) => {
                                //   e.target.value = e.target.value.replace(
                                //     /[^a-zA-Z' ]/g,
                                //     ""
                                //   );
                                // }}
                                required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                              />
                            </div>
                          </div>
                          {formData.password_confirm &&
                          formData.password_confirm !== formData.password ? (
                            <div className="text-red-500 py-1 text-sm">
                              Password didnt match
                            </div>
                          ) : null}
                        </div>

                        {/* Terms and Submission */}
                        <div className="bg-white p-4 rounded-lg shadow-sm">
                          <div className="flex items-start">
                            <div className="flex items-center h-5">
                              <input
                                id="terms"
                                name="terms"
                                type="checkbox"
                                checked={formData.terms}
                                onChange={handleChange}
                                required
                                className="focus:ring-teal-500 h-4 w-4 text-teal-600 border-gray-300 rounded"
                              />
                            </div>
                            <div className="ml-3 text-sm">
                              <label
                                htmlFor="terms"
                                className="font-medium text-gray-700"
                              >
                                I agree to the terms and conditions and privacy
                                policy*
                              </label>
                            </div>
                          </div>

                          {/* reCAPTCHA */}
                          <div className="mt-4">
                            <ReCAPTCHA
                              sitekey="6Lfba08rAAAAAB0Da_06llux8k6EOOtHizO7Z_GZ"
                              onChange={handleRecaptchaChange}
                            />
                          </div>

                          <button
                            type="submit"
                            disabled={isSubmitting || !recaptchaValue}
                            className={`w-full mt-6 bg-teal-600 hover:bg-teal-700 text-white font-medium py-3 px-4 rounded-lg transition duration-300 ${
                              isSubmitting || !recaptchaValue
                                ? "opacity-70 cursor-not-allowed"
                                : ""
                            }`}
                          >
                            {isSubmitting
                              ? "Submitting..."
                              : "Complete Registration"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <AlumniAmbassadors />
      <ParticipationSection />
      {/* <CelebrateAlumni /> */}
      <TimelineSection />
      <VolunteerSection />
      <HostEventSection />
      {/* Gallery Section */}
      <div className="py-10" id="memories">
        <div className="mx-auto px-4 sm:px-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-teal-900 sm:text-4xl font-serif">
              Memories & Moments
            </h2>

            <p className="text-gray-600 mb-8 text-[16px] leading-relaxed">
              Relive the cherished moments from our alumni community
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "https://old.aknu.edu.in/images/Gallery/11-03-2025%20(14).jpeg",
              "https://old.aknu.edu.in/images/Gallery/11-03-2025%20(8).jpeg",
              "https://old.aknu.edu.in/images/Gallery/11-03-2025%20(13).jpeg",
              "https://old.aknu.edu.in/images/Gallery/11-03-2025%20(12).jpeg",
              "https://old.aknu.edu.in/images/Gallery/11-03-2025%20(31).jpeg",
              "https://old.aknu.edu.in/images/Gallery/TG%20Governor%20.jpeg",
              "https://old.aknu.edu.in/images/Gallery/27-03-2025%20(6).jpeg",
              "https://old.aknu.edu.in/images/Gallery/27-03-2025%20(7).jpeg",
            ].map((src, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition duration-300"
              >
                <img
                  src={src}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-64 object-cover transform group-hover:scale-105 transition duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <ConnectWithUs />

      {/* Latest Members */}
      {/* <div className="py-16 bg-teal-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold sm:text-4xl font-serif">
              Welcome Our Newest Members
            </h2>
            <p className="mt-4 text-xl text-teal-200 max-w-2xl mx-auto">
              Recent alumni who have joined our growing network
            </p>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-12 gap-4">
            {[
              {
                name: "Sai Ram Kishore Durbhs",
                src: "https://vaave.s3.amazonaws.com/album_photos/851f5ac9941d720844d143ed9cfcf60a_4959fe3be4d6a447d69d99f82293d624_thumb.jpeg",
              },
              {
                name: "Nitisha Pinninti",
                src: "https://vaave.s3.amazonaws.com/album_photos/851f5ac9941d720844d143ed9cfcf60a_0774d85043e86b9ac2738e0697c9f12b_thumb.jpg",
              },
              {
                name: "Mohan Sai Kumar Reddy Nakka",
                src: "https://vaave.s3.amazonaws.com/album_photos/851f5ac9941d720844d143ed9cfcf60a_4959fe3be4d6a447d69d99f82293d624_thumb.jpeg",
              },
              {
                name: "Akella Karthik",
                src: "https://vaave.s3.amazonaws.com/album_photos/851f5ac9941d720844d143ed9cfcf60a_106c9ff4e00af537215de4a971f40746_thumb.jpg",
              },
              {
                name: "Sai Ram Kishore Durbhs",
                src: "https://vaave.s3.amazonaws.com/album_photos/851f5ac9941d720844d143ed9cfcf60a_0a2740b5f001736acc5ce243aa683300_thumb.jpg",
              },
              {
                name: "Nitisha Pinninti",
                src: "https://vaave.s3.amazonaws.com/album_photos/851f5ac9941d720844d143ed9cfcf60a_0774d85043e86b9ac2738e0697c9f12b_thumb.jpg",
              },
              {
                name: "Mohan Sai Kumar Reddy Nakka",
                src: "https://vaave.s3.amazonaws.com/album_photos/851f5ac9941d720844d143ed9cfcf60a_4959fe3be4d6a447d69d99f82293d624_thumb.jpeg",
              },
              {
                name: "Akella Karthik",
                src: "https://vaave.s3.amazonaws.com/album_photos/851f5ac9941d720844d143ed9cfcf60a_106c9ff4e00af537215de4a971f40746_thumb.jpg",
              },
              {
                name: "Sai Ram Kishore Durbhs",
                src: "https://vaave.s3.amazonaws.com/album_photos/851f5ac9941d720844d143ed9cfcf60a_0a2740b5f001736acc5ce243aa683300_thumb.jpg",
              },
              {
                name: "Nitisha Pinninti",
                src: "https://vaave.s3.amazonaws.com/album_photos/851f5ac9941d720844d143ed9cfcf60a_0774d85043e86b9ac2738e0697c9f12b_thumb.jpg",
              },
              {
                name: "Mohan Sai Kumar Reddy Nakka",
                src: "https://vaave.s3.amazonaws.com/album_photos/851f5ac9941d720844d143ed9cfcf60a_4959fe3be4d6a447d69d99f82293d624_thumb.jpeg",
              },
              {
                name: "Akella Karthik",
                src: "https://vaave.s3.amazonaws.com/album_photos/851f5ac9941d720844d143ed9cfcf60a_106c9ff4e00af537215de4a971f40746_thumb.jpg",
              },
            ].map((member, index) => (
              <div key={index} className="relative group">
                <img
                  src={member.src}
                  alt={member.name}
                  className="w-full h-24 object-cover rounded-lg shadow-md group-hover:shadow-lg transition duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                  <span className="text-white text-xs font-medium text-center px-1">
                    {member.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div> */}

      {/* CTA Section */}
      {/* <div className="py-16  bg-[#f4e4c9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl  text-teal-700 sm:text-4xl font-bolder">
            Ready to Reconnect?
          </h2>
          <p className="mt-4 text-xl text-teal-700 max-w-3xl mx-auto">
            Join thousands of alumni who are networking, mentoring, and giving
            back to the AKNU community.
          </p>
          <div className=" flex justify-center space-x-4">
            {isLoggedIn ? (
              <a
                href="/alumni/profile"
                className="mt-8 px-8 py-3 bg-teal-700 hover:bg-teal-700 text-white font-semibold  transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Profile
              </a>
            ) : (
              <a
                href="#alumni/login"
                className="mt-8 px-8 py-3 bg-teal-700 hover:bg-teal-700 text-white font-semibold  transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Login
              </a>
            )}
            <button
              onClick={toggleForm}
              className="mt-8 px-8 py-3 bg-teal-700 hover:bg-teal-700 text-white font-semibold  transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Register Now
            </button>
            <a
              href="#alumni/donation"
              className="mt-8 px-8 py-3 bg-teal-700 hover:bg-teal-700 text-white font-semibold  transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Donate
            </a>
          </div>
        </div>
      </div> */}
      <HashModal hash="#alumni/donation">
        <AlumniDonationForm />
      </HashModal>
      <HashModal hash="#alumni/login">
        <AlumniLoginForm />
      </HashModal>
    </div>
  );
};

export default AknuAlumni;
