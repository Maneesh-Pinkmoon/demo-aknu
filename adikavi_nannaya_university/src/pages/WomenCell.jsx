import React, { useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { BackButton } from "../components/BackButton";

const WomenCell = () => {
  const recaptchaRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    const form = e.target;
    const newErrors = {};

    // Extract fields
    const formData = {
      name: form.name.value.trim(),
      department: form.department.value.trim(),
      rollNo: form.rollNo.value.trim(),
      phone: form.phone.value.trim(),
      email: form.email.value.trim(),
      address: form.address.value.trim(),
      complaintTypes: Array.from(form.complaintType)
        .filter((el) => el.checked)
        .map((el) => el.value),
      otherComplaint: form.otherComplaint.value.trim(),
      incidentDate: form.incidentDate.value,
      incidentTime: form.incidentTime.value,
      incidentPlace: form.incidentPlace.value.trim(),
      involvedPerson: form.involvedPerson.value.trim(),
      involvedDesignation: form.involvedDesignation.value.trim(),
      witnessName: form.witnessName.value.trim(),
      witnessContact: form.witnessContact.value.trim(),
      resolution: form.resolution.value,
      otherResolution: form.otherResolution.value.trim(),
      files: form.supportingFiles.files,
      token: recaptchaRef.current?.getValue(),
    };

    // Validations
    if (!/^[A-Za-z\s]{2,50}$/.test(formData.name)) {
      newErrors.name = "Name must be 2-50 alphabets and spaces";
    }

    if (formData.department.length < 2) {
      newErrors.department = "Department/Course/Designation is required";
    }

    if (formData.rollNo.length < 2) {
      newErrors.rollNo = "Roll No/Employee ID is required";
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone must be exactly 10 digits";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }

    if (formData.address.length < 5) {
      newErrors.address = "Residential address is required";
    }

    if (formData.complaintTypes.length === 0) {
      newErrors.complaintType = "Select at least one complaint type";
    }

    if (!formData.incidentDate) {
      newErrors.incidentDate = "Incident date is required";
    }

    if (!formData.incidentTime) {
      newErrors.incidentTime = "Incident time is required";
    }

    if (formData.incidentPlace.length < 3) {
      newErrors.incidentPlace = "Place of incident is required";
    }

    if (!formData.token) {
      newErrors.recaptcha = "Please verify you're not a robot";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsSubmitting(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    // Prepare FormData for submission
    const submissionData = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (key === "complaintTypes") {
        value.forEach((type) =>
          submissionData.append("complaintTypes[]", type)
        );
      } else if (key === "files") {
        for (let i = 0; i < value.length; i++) {
          submissionData.append("supportingFiles", value[i]);
        }
      } else if (key !== "token") {
        submissionData.append(key, value);
      }
    });

    try {
      const axios = (await import("axios")).default;
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}api/women-cell`,
        submissionData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (res.data.success) {
        alert("Complaint submitted successfully.");
        form.reset();
        recaptchaRef.current.reset();
      } else {
        alert("Submission failed: " + (res.data.message || "Please try again"));
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Server error. Try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Section */}
      <div className="relative bg-teal-800 py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Women's Cell Complaint Form
          </h1>
          <p className="text-xl text-teal-100 max-w-3xl mx-auto">
            Your safety and comfort matter to us. Please fill this form to
            report any incidents.
          </p>
        </div>
      </div>
      <div className="max-w-4xl mx-auto pt-7 px-4 sm:px-6 lg:px-8">
        <BackButton />
      </div>

      {/* Form Section */}
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
          {/* Form Header */}
          <div className="bg-teal-700 px-6 py-4">
            <h2 className="text-2xl font-bold text-white">Complaint Details</h2>
            <p className="text-teal-100">
              All fields are required unless marked optional
            </p>
          </div>

          {/* Form Content */}
          <div className="p-6 md:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Personal Information Section */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">
                  Personal Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your full name"
                      className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${errors.name ? "border-red-500" : "border-gray-300"}`}
                      onInput={(e) => {
                        e.target.value = e.target.value.replace(
                          /[^a-zA-Z' ]/g,
                          ""
                        );
                      }}
                      required
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Department/Course/Designation{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="department"
                      placeholder="E.g. Computer Science, B.Tech"
                      className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${errors.department ? "border-red-500" : "border-gray-300"}`}
                      onInput={(e) => {
                        e.target.value = e.target.value.replace(
                          /[^a-zA-Z' ]/g,
                          ""
                        );
                      }}
                      required
                    />
                    {errors.department && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.department}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Roll No/Employee ID{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="rollNo"
                      placeholder="Your identification number"
                      className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${errors.rollNo ? "border-red-500" : "border-gray-300"}`}
                      onInput={(e) => {
                        e.target.value = e.target.value.replace(/[^0-9]/g, "");
                      }}
                      required
                    />
                    {errors.rollNo && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.rollNo}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="10-digit mobile number"
                      className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${errors.phone ? "border-red-500" : "border-gray-300"}`}
                      onInput={(e) => {
                        e.target.value = e.target.value.replace(/[^0-9]/g, "");
                      }}
                     maxLength={10}
                      required
                    />
                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="your.email@example.com"
                      className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${errors.email ? "border-red-500" : "border-gray-300"}`}
                      required
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Residential Address{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="address"
                      rows={2}
                      placeholder="Your complete address"
                      className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${errors.address ? "border-red-500" : "border-gray-300"}`}
                      required
                    ></textarea>
                    {errors.address && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.address}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Complaint Details Section */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">
                  Complaint Details
                </h3>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type of Complaint (Select all that apply){" "}
                    <span className="text-red-500">*</span>
                  </label>
                  {errors.complaintType && (
                    <p className="mb-2 text-sm text-red-600">
                      {errors.complaintType}
                    </p>
                  )}
                  <div className="space-y-3">
                    {[
                      "Harassment (verbal/physical/sexual)",
                      "Gender Discrimination",
                      "Safety Concern",
                      "Misconduct / Abuse",
                      "Other",
                    ].map((item, index) => (
                      <div key={index} className="flex items-start">
                        <div className="flex items-center h-5">
                          <input
                            type="checkbox"
                            name="complaintType"
                            value={item}
                            className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
                          />
                        </div>
                        <label className="ml-3 text-sm text-gray-700">
                          {item}
                        </label>
                      </div>
                    ))}
                    <div className="mt-2">
                      <input
                        type="text"
                        name="otherComplaint"
                        placeholder="If other, please specify"
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Date of Incident <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      name="incidentDate"
                      className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${errors.incidentDate ? "border-red-500" : "border-gray-300"}`}
                      required
                    />
                    {errors.incidentDate && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.incidentDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Time of Incident <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="time"
                      name="incidentTime"
                      className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${errors.incidentTime ? "border-red-500" : "border-gray-300"}`}
                      required
                    />
                    {errors.incidentTime && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.incidentTime}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Place of Incident <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="incidentPlace"
                      placeholder="Location where it happened"
                      className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 ${errors.incidentPlace ? "border-red-500" : "border-gray-300"}`}
                      required
                    />
                    {errors.incidentPlace && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.incidentPlace}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Involved Parties Section */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">
                  Involved Parties (if applicable)
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Person(s) Involved
                    </label>
                    <input
                      type="text"
                      name="involvedPerson"
                      placeholder="Name(s) of involved person(s)"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Their Designation/Course
                    </label>
                    <input
                      type="text"
                      name="involvedDesignation"
                      placeholder="Their position or course details"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Witness Name(s) (if any)
                    </label>
                    <input
                      type="text"
                      name="witnessName"
                      placeholder="Name(s) of witness(es)"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Witness Contact (if any)
                    </label>
                    <input
                      type="text"
                      name="witnessContact"
                      placeholder="Contact information of witness(es)"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    />
                  </div>
                </div>
              </div>

              {/* Supporting Documents */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">
                  Supporting Evidence
                </h3>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Supporting Documents/Evidence (Optional)
                  </label>
                  <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                    <div className="space-y-1 text-center">
                      <svg
                        className="mx-auto h-12 w-12 text-gray-400"
                        stroke="currentColor"
                        fill="none"
                        viewBox="0 0 48 48"
                        aria-hidden="true"
                      >
                        <path
                          d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <div className="flex text-sm text-gray-600">
                        <label
                          htmlFor="supportingFiles"
                          className="relative cursor-pointer bg-white rounded-md font-medium text-teal-600 hover:text-teal-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-teal-500"
                        >
                          <span>Upload files</span>
                          <input
                            id="supportingFiles"
                            name="supportingFiles"
                            type="file"
                            multiple
                            className="sr-only"
                          />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                      </div>
                      <p className="text-xs text-gray-500">
                        PDF, JPG, PNG up to 10MB
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Resolution Preferences */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">
                  Resolution Preferences (Optional)
                </h3>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    How would you like this matter to be addressed?
                  </label>
                  <div className="space-y-3">
                    {[
                      "Just want to report",
                      "Require counselling",
                      "Request formal inquiry",
                      "Other",
                    ].map((item, index) => (
                      <div key={index} className="flex items-start">
                        <div className="flex items-center h-5">
                          <input
                            type="radio"
                            name="resolution"
                            value={item}
                            className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300"
                          />
                        </div>
                        <label className="ml-3 text-sm text-gray-700">
                          {item}
                        </label>
                      </div>
                    ))}
                    <div className="mt-2">
                      <input
                        type="text"
                        name="otherResolution"
                        placeholder="If other, please specify"
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* ReCAPTCHA */}
              <div className="mt-6">
                <ReCAPTCHA
                  sitekey="6Lfba08rAAAAAB0Da_06llux8k6EOOtHizO7Z_GZ"
                  ref={recaptchaRef}
                />
                {errors.recaptcha && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.recaptcha}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <div className="mt-8">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-colors ${isSubmitting ? "opacity-70 cursor-not-allowed" : ""}`}
                >
                  {isSubmitting ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Submitting...
                    </>
                  ) : (
                    "Submit Complaint"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      {/* <div className="bg-teal-800 text-white py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm">
            All complaints are treated with strict confidentiality. For
            immediate assistance, please contact the Women's Cell directly at
            +91-XXXXXXXXXX.
          </p>
        </div>
      </div> */}
    </div>
  );
};

export default WomenCell;
