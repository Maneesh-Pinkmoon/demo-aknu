import { useState, useRef } from "react";
import axios from "axios";
import { useReactToPrint } from "react-to-print";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { aknuAdikavi, aknuLogo } from "../../assets";

const StudentResultViewer = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [foundStudent, setFoundStudent] = useState(null);
  const [previousResults, setPreviousResults] = useState([]);
  const [showPreviousResults, setShowPreviousResults] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [prevResultsLoading, setPrevResultsLoading] = useState(false);
  const resultRef = useRef();

  const params = new URLSearchParams(window.location.search);
  const level = params.get("level") || "";
  const semester = params.get("semester") || "";
  const title = params.get("title") || "";
  const date = params.get("date") || "";

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      setError("Please enter a registration number");
      return;
    }

    setLoading(true);
    setError("");
    setShowPreviousResults(false);

    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}api/results/latest-result`,
        {
          params: {
            RegisterNumber: searchTerm,
          },
        }
      );

      console.log("_______response", response);
      if (response.data.success && !!response.data.data) {
        setFoundStudent(response.data.data);
      } else {
        setFoundStudent(null);
        setError("No results found for the provided details.");
      }
    } catch (err) {
      console.error("Error fetching results:", err);
      setError("Server error. Please try again later.");
      setFoundStudent(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchPreviousResults = async () => {
    if (!searchTerm.trim() || !foundStudent) return;

    setPrevResultsLoading(true);
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}api/results/previous-results`,
        {
          params: {
            RegisterNumber: searchTerm,
          },
        }
      );
      console.log("____response.data.data", response.data.data);
      if (response.data.success) {
        setPreviousResults(response.data.data || []);
        setShowPreviousResults(true);
      }
    } catch (err) {
      console.error("Error fetching previous results:", err);
      setError("Failed to load previous results.");
    } finally {
      setPrevResultsLoading(false);
    }
  };
  console.log("_____found result date:", foundStudent?.batchId?.resultDate);

  const togglePreviousResults = () => {
    if (showPreviousResults) {
      setShowPreviousResults(false);
    } else {
      if (previousResults.length === 0) {
        fetchPreviousResults();
      } else {
        setShowPreviousResults(true);
      }
    }
  };

  const handlePrint = useReactToPrint({
    content: () => resultRef.current,
    pageStyle: `
      @page { size: A4; margin: 20mm; }
      @media print {
        body { -webkit-print-color-adjust: exact; }
        .no-print { display: none !important; }
        .print-header { display: block !important; }
        .previous-results { page-break-before: always; margin-top: 20px; }
      }
    `,
  });

  const capitalize = (str) => {
    if (typeof str !== "string" || !str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const options = { day: "2-digit", month: "long", year: "numeric" };
    return new Date(dateString).toLocaleDateString("en-GB", options);
  };

  const handleDownloadPDF = () => {
    if (!foundStudent) return;

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    // Set university colors
    const primaryColor = [43, 120, 112]; // #2B7870
    const secondaryColor = [33, 96, 90]; // #21605A
    const accentColor = [240, 245, 244]; // Light background

    // --- HEADER WITH LOGOS ---
    const marginX = 15;
    const pageWidth = pdf.internal.pageSize.getWidth();

    // Left Logo
    const leftLogo = aknuLogo;
    pdf.addImage(leftLogo, "PNG", marginX, 10, 20, 20);

    // Right Logo
    const rightLogo = aknuAdikavi;
    pdf.addImage(rightLogo, "PNG", pageWidth - marginX - 20, 10, 20, 20);

    // Centered Text
    pdf.setFontSize(16);
    pdf.setFont("helvetica", "bold");
    pdf.setTextColor(...primaryColor);
    pdf.text("ADIKAVI NANNAYA UNIVERSITY", pageWidth / 2, 20, {
      align: "center",
    });

    pdf.setFontSize(10);
    pdf.setFont("helvetica", "normal");
    pdf.setTextColor(0, 0, 0);
    pdf.text("RAJAMAHENDRAVARAM, ANDHRA PRADESH - 533296", 105, 26, {
      align: "center",
    });

    // Decorative line
    pdf.setDrawColor(...primaryColor);
    pdf.setLineWidth(0.5);
    pdf.line(marginX, 32, pageWidth - marginX, 32);

    // Add result title with fixed width and wrapping
    pdf.setFontSize(16);
    pdf.setTextColor(0, 0, 0);
    pdf.setFont("helvetica", "bold");

    const titleWidth = 150; // fixed width for the title
    const title = foundStudent.batch?.title || "Semester Results";

    // Split title into lines if it exceeds the fixed width
    const lines = pdf.splitTextToSize(title, titleWidth);
    let y = 42; // starting Y position

    lines.forEach((line) => {
      pdf.text(line, pageWidth / 2, y, { align: "center" });
      y += 8; // adjust line height if needed
    });

    // Add result date just below semester
    const resultDate = foundStudent.batch?.resultDate
      ? formatDate(foundStudent.batch?.resultDate)
      : "Not Available";
    // Now y is after the title
    // --- SEMESTER + RESULT DATE (styled differently) ---

    const semester =
      foundStudent.type === "rv"
        ? (foundStudent.rvResults?.[0]?.Semester ?? "N/A")
        : foundStudent.type === "regularAndBacklog"
          ? (foundStudent.regularAndBacklogResults?.[0]?.Semester ?? "N/A")
          : (foundStudent.regularResults?.[0]?.Semester ?? "N/A");

    // const resultDate = foundStudent.batch?.resultDate
    //   ? formatDate(foundStudent.batch?.resultDate)
    //   : "Not Available";

    // Main semester text
    pdf.setFontSize(12);
    pdf.setFont("helvetica", "bold");
    pdf.setTextColor(0, 0, 0);
    const semesterText = `${level.toUpperCase()} SEMESTER - ${semester}`;
    pdf.text(semesterText, pageWidth / 2, y, { align: "center" });

    // Now measure width to place "Result Published on" right after
    const semesterWidth = pdf.getTextWidth(semesterText);

    // "Result Published on" smaller + gray
    pdf.setFontSize(9);
    pdf.setFont("helvetica", "normal");
    pdf.setTextColor(120, 120, 120);
    pdf.text(
      `   (Result Published on: ${resultDate})`,
      pageWidth / 2 + semesterWidth / 2,
      y, // same line
      { align: "left" } // attach right after semester
    );

    y += 12; // spacing before next section

    // Helper function to safely get student data
    const getStudentData = (result) => {
      let data = {
        RegisterNumber: "N/A",
        StudentName: "N/A",
        CourseName: "N/A",
        Semester: "N/A",
        Subjects: [], // array of subjects
      };

      if (!result) return data;

      // Current semester structure
      if (result.type === "rv" && result.rvResults?.length) {
        data = {
          ...data,
          RegisterNumber: result.rvResults[0].RegisterNumber || "N/A",
          StudentName: result.rvResults[0].StudentName || "N/A",
          CourseName: result.rvResults[0].CourseName || "N/A",
          Semester: result.rvResults[0].Semester || "N/A",
          Subjects: result.rvResults.map((s) => ({
            SubjectName: s.SubjectName,
            Grade: s.Grade,
          })),
        };
      } else if (
        result.type === "regularAndBacklog" &&
        result.regularAndBacklogResults?.length
      ) {
        data = {
          ...data,
          RegisterNumber:
            result.regularAndBacklogResults[0].RegisterNumber || "N/A",
          StudentName: result.regularAndBacklogResults[0].StudentName || "N/A",
          CourseName: result.regularAndBacklogResults[0].CourseName || "N/A",
          Semester: result.regularAndBacklogResults[0].Semester || "N/A",
          Subjects: result.regularAndBacklogResults.map((s) => ({
            SubjectName: s.SubjectName,
            Grade: s.Grade,
          })),
        };
      } else if (result.regularResults?.length) {
        data = {
          ...data,
          RegisterNumber: result.regularResults[0].RegisterNumber || "N/A",
          StudentName: result.regularResults[0].StudentName || "N/A",
          CourseName: result.regularResults[0].CourseName || "N/A",
          Semester: result.regularResults[0].Semester || "N/A",
          Subjects: result.regularResults.map((s) => ({
            SubjectName: s.SubjectName,
            Grade: s.Grade,
          })),
        };
      } else if (result.Subjects?.length) {
        // Handles previous results that may have a different structure
        data = {
          ...data,
          RegisterNumber: result.RegisterNumber || "N/A",
          StudentName: result.StudentName || "N/A",
          CourseName: result.CourseName || "N/A",
          Semester: result.Semester || "N/A",
          Subjects: result.Subjects.map((s) => ({
            SubjectName: s.SubjectName,
            Grade: s.Grade,
          })),
        };
      }

      return data;
    };

    // Get current student data
    const currentStudentData = getStudentData(foundStudent);

    // --- IMPROVED STUDENT INFORMATION SECTION ---
    const infoStartY = 60;

    // Section Header with background
    pdf.setFillColor(...accentColor);
    pdf.rect(marginX, infoStartY, pageWidth - marginX * 2, 8, "F");

    pdf.setFontSize(12);
    pdf.setFont("helvetica", "bold");
    pdf.setTextColor(...primaryColor);
    pdf.text("STUDENT INFORMATION", marginX + 5, infoStartY + 6);

    // Student Information in a clean, aligned layout
    const infoContentStartY = infoStartY + 15;
    let currentY = infoContentStartY;

    // Helper function to add labeled information
    const addInfoLine = (label, value, yPosition) => {
      pdf.setFontSize(10);
      pdf.setFont("helvetica", "bold");
      pdf.setTextColor(60, 60, 60);
      pdf.text(`${label}:`, marginX, yPosition);

      pdf.setFont("helvetica", "normal");
      pdf.setTextColor(0, 0, 0);
      pdf.text(value, marginX + 45, yPosition);

      return yPosition + 6;
    };

    // Add student information lines
    currentY = addInfoLine(
      "Registration Number",
      currentStudentData.RegisterNumber,
      currentY
    );
    currentY = addInfoLine(
      "Student Name",
      capitalize(currentStudentData.StudentName),
      currentY
    );

    const courseName =
      typeof currentStudentData.CourseName === "object"
        ? capitalize(currentStudentData.CourseName?.name || "N/A")
        : capitalize(currentStudentData.CourseName);
    currentY = addInfoLine("Course", courseName, currentY);

    currentY = addInfoLine("Semester", currentStudentData.Semester, currentY);

    const resultType =
      foundStudent.type === "rv"
        ? "Revaluation"
        : foundStudent.type === "regularAndBacklog"
          ? "Regular and Backlog"
          : "Regular";
    currentY = addInfoLine("Result Type", resultType, currentY);

    // Add a subtle separator line
    pdf.setDrawColor(200, 200, 200);
    pdf.setLineWidth(0.2);
    pdf.line(marginX, currentY + 3, pageWidth - marginX, currentY + 3);

    // --- ACADEMIC PERFORMANCE SECTION ---
    const performanceStartY = currentY + 10;

    // Section Header with background
    pdf.setFillColor(...accentColor);
    pdf.rect(marginX, performanceStartY, pageWidth - marginX * 2, 8, "F");

    pdf.setFontSize(12);
    pdf.setFont("helvetica", "bold");
    pdf.setTextColor(...primaryColor);
    pdf.text("ACADEMIC PERFORMANCE", marginX + 5, performanceStartY + 6);

    // Current Results Table
    const currentResults = [];

    const addSubjectToResults = (subject, type) => {
      if (!subject) return;

      currentResults.push([
        capitalize(subject.SubjectName) || "N/A",
        subject.Grade || "N/A",
      ]);
    };

    if (
      foundStudent.type === "regularAndBacklog" &&
      foundStudent.regularAndBacklogResults
    ) {
      foundStudent.regularAndBacklogResults.forEach((subject) => {
        addSubjectToResults(subject, "Regular & Backlog");
      });
    } else if (foundStudent.type === "rv" && foundStudent.rvResults) {
      foundStudent.rvResults.forEach((subject) => {
        addSubjectToResults(subject, "Revaluation");
      });
    } else if (foundStudent.regularResults) {
      foundStudent.regularResults.forEach((subject) => {
        addSubjectToResults(subject, "Regular");
      });
    }

    // Improved table styling
    autoTable(pdf, {
      startY: performanceStartY + 15,
      head: [["Subject Name", "Grade"]],
      body: currentResults.map(([subject, grade]) => [
        subject,
        grade.toUpperCase(),
      ]),
      margin: { left: marginX, right: marginX },
      styles: {
        fontSize: 10,
        cellPadding: 4,
        valign: "middle",
        textColor: [40, 40, 40],
        lineColor: [220, 220, 220],
        lineWidth: 0.3,
      },
      headStyles: {
        fillColor: primaryColor,
        textColor: 255,
        fontStyle: "bold",
        halign: "center",
        fontSize: 11,
      },
      columnStyles: {
        0: {
          cellWidth: 140,
          fontStyle: "bold",
          halign: "left",
        },
        1: {
          cellWidth: 30,
          halign: "center",
          fontStyle: "bold",
        },
      },
      bodyStyles: {
        fillColor: [255, 255, 255],
      },
      alternateRowStyles: {
        fillColor: [248, 250, 249],
      },
      theme: "grid",
    });

    // Add grade summary if needed
    const finalY = pdf.lastAutoTable.finalY + 8;

    // You can add a summary section here if needed
    // pdf.setFontSize(10);
    // pdf.setFont("helvetica", "bold");
    // pdf.text("Overall Performance: Good", marginX, finalY);

    // Previous Results Section if available
    if (previousResults.length > 0) {
      pdf.addPage();

      const historyStartY = 25;

      // Section Header
      pdf.setFillColor(...accentColor);
      pdf.rect(marginX, historyStartY, pageWidth - marginX * 2, 8, "F");

      pdf.setFontSize(12);
      pdf.setFont("helvetica", "bold");
      pdf.setTextColor(...primaryColor);
      pdf.text("ACADEMIC HISTORY", marginX + 5, historyStartY + 6);

      previousResults.forEach((result, index) => {
        const studentData = getStudentData(result);
        const batchTitle = result.batch?.title
          ? result.batch.title.charAt(0).toUpperCase() +
            result.batch.title.slice(1)
          : "Previous Result";

        const semester = studentData.Semester;
        const resultDate = result.batch?.resultDate
          ? formatDate(result.batch.resultDate)
          : "Date not available";

        // Only add header if we have valid data
        if (batchTitle && semester) {
          const sectionStartY = pdf.lastAutoTable
            ? pdf.lastAutoTable.finalY + 15
            : historyStartY + 20;

          // Batch header with subtle background
          pdf.setFillColor(245, 245, 245);
          pdf.rect(marginX, sectionStartY, pageWidth - marginX * 2, 6, "F");

          pdf.setFontSize(11);
          pdf.setFont("helvetica", "bold");
          pdf.setTextColor(...secondaryColor);
          pdf.text(
            `${batchTitle} - Semester ${semester}`,
            marginX + 5,
            sectionStartY + 4.5
          );

          // Result date
          pdf.setFontSize(9);
          pdf.setFont("helvetica", "normal");
          pdf.setTextColor(100, 100, 100);
          pdf.text(
            `Published: ${resultDate}`,
            pageWidth - marginX - 5,
            sectionStartY + 4.5,
            { align: "right" }
          );

          // Student info in a compact format
          const infoY = sectionStartY + 10;
          pdf.setFontSize(9);
          pdf.setTextColor(80, 80, 80);
          pdf.text(
            `Name: ${capitalize(studentData.StudentName)}`,
            marginX,
            infoY
          );
          pdf.text(
            `Reg No: ${studentData.RegisterNumber}`,
            marginX + 80,
            infoY
          );
        }

        // Subjects table
        const subjects = [];

        const addSubject = (subject, type) => {
          if (!subject) return;

          subjects.push([
            capitalize(subject.SubjectName) || "N/A",
            subject.Grade || "N/A",
          ]);
        };

        if (result.type === "rv" && result.rvResults) {
          result.rvResults.forEach((subject) => {
            addSubject(subject, "Revaluation");
          });
        } else if (
          result.type === "regularAndBacklog" &&
          result.regularAndBacklogResults
        ) {
          result.regularAndBacklogResults.forEach((subject) => {
            addSubject(subject, "Regular & Backlog");
          });
        } else if (result.regularResults) {
          result.regularResults.forEach((subject) => {
            addSubject(subject, "Regular");
          });
        }

        if (subjects.length > 0) {
          autoTable(pdf, {
            startY:
              (pdf.lastAutoTable
                ? pdf.lastAutoTable.finalY
                : historyStartY + 25) + 5,
            head: [["Subject", "Grade"]],
            body: subjects,
            margin: { left: marginX, right: marginX },
            styles: {
              fontSize: 9,
              cellPadding: 4,
              valign: "middle",
              textColor: [40, 40, 40],
            },
            headStyles: {
              fillColor: secondaryColor,
              textColor: 255,
              fontStyle: "bold",
              halign: "center",
            },
            columnStyles: {
              0: { cellWidth: 120, halign: "left" },
              1: { cellWidth: 30, halign: "center" },
            },
            bodyStyles: {
              fillColor: [255, 255, 255],
            },
            theme: "grid",
          });
        }

        // Add subtle separator between result blocks
        if (index < previousResults.length - 1) {
          pdf.setDrawColor(230, 230, 230);
          pdf.setLineWidth(0.5);
          pdf.line(
            marginX,
            pdf.lastAutoTable.finalY + 5,
            pageWidth - marginX,
            pdf.lastAutoTable.finalY + 5
          );
        }
      });
    }

    // Footer Section
    const footerY = pdf.lastAutoTable ? pdf.lastAutoTable.finalY + 15 : 270;

    pdf.setDrawColor(...primaryColor);
    pdf.setLineWidth(0.3);
    pdf.line(marginX, footerY, pageWidth - marginX, footerY);

    // pdf.setFontSize(8);
    // pdf.setTextColor(100, 100, 100);
    // pdf.text(
    //   `Document generated on ${new Date().toLocaleDateString()}`,
    //   pageWidth / 2,
    //   footerY + 8,
    //   { align: "center" }
    // );

    // Save the PDF
    pdf.save(
      `${currentStudentData.RegisterNumber}_Result_${new Date().toISOString().slice(0, 10)}.pdf`
    );
  };

  const toTitleCase = (str) => {
    if (!str) return "N/A";
    return str
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Check Your Results
        </h2>
        <p className="text-gray-600 mb-4">
          Enter your registration number to view your result
        </p>

        <div className="flex gap-2 mb-4 no-print">
          <input
            type="text"
            placeholder="Enter registration number..."
            className="flex-1 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#21605A] focus:outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSearch()}
          />
          <button
            onClick={handleSearch}
            disabled={loading}
            className="px-6 py-3 bg-[#21605A] text-white rounded-md hover:bg-[#1a4a45] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
                Searching...
              </span>
            ) : (
              "Search"
            )}
          </button>
        </div>

        {error && (
          <p className="mt-2 text-red-500 no-print flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-2"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            {error}
          </p>
        )}
      </div>

      {foundStudent && (
        <div className="space-y-6">
          <h1
            className="text-2xl md:text-3xl text-center font-bold text-gray-900 mb-2"
            aria-label="Batch title"
          >
            {foundStudent.batch?.title || "Untitled Batch"}
          </h1>

          <div className="flex flex-wrap gap-2 no-print">
            {/* <button
              onClick={handlePrint}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors flex items-center"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 mr-2"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5 4v3H4a2 2 0 00-2 2v3a2 2 0 002 2h1v2a2 2 0 002 2h6a2 2 0 002-2v-2h1a2 2 0 002-2V9a2 2 0 00-2-2h-1V4a2 2 0 00-2-2H7a2 2 0 00-2 2zm8 0H7v3h6V4zm0 8H7v4h6v-4z"
                  clipRule="evenodd"
                />
              </svg>
              Print Result
            </button> */}
            <button
              onClick={handleDownloadPDF}
              className="px-4 py-2 bg-[#21605A] text-white rounded-md hover:bg-[#1a4a45] transition-colors flex items-center"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 mr-2"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
              Download PDF
            </button>
            <button
              onClick={togglePreviousResults}
              disabled={prevResultsLoading}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center disabled:opacity-50"
            >
              {prevResultsLoading ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
                  Loading...
                </>
              ) : (
                <>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 mr-2"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {showPreviousResults
                    ? "Hide Previous Results"
                    : "Show Previous Results"}
                </>
              )}
            </button>
          </div>

          <div
            ref={resultRef}
            className="border border-gray-200 rounded-lg p-6 bg-white"
          >
            <div className="hidden print-header mb-6 text-center border-b pb-4">
              <h1 className="text-2xl font-bold text-gray-800">
                {title || "Academic Results"}
              </h1>
              <p className="text-gray-600">
                {level} Semester {semester} - {date}
              </p>
              <p className="text-gray-600 mt-2">
                Official Result Document - {new Date().toLocaleDateString()}
              </p>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b">
                Student Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-gray-50 p-3 rounded">
                  <p className="text-sm text-gray-500">Register Number</p>
                  <p className="font-medium text-lg">
                    {foundStudent.type === "rv"
                      ? foundStudent.rvResults?.[0]?.RegisterNumber
                      : foundStudent.type === "regularAndBacklog"
                        ? foundStudent.regularAndBacklogResults?.[0]
                            ?.RegisterNumber
                        : foundStudent.regularResults?.[0]?.RegisterNumber}
                  </p>
                </div>
                {foundStudent.type != "rv" && (
                  <div className="bg-gray-50 p-3 rounded">
                    <p className="text-sm text-gray-500">Name</p>
                    <p className="font-medium text-lg">
                      {capitalize(
                        foundStudent.type === "rv"
                          ? foundStudent.rvResults?.[0]?.StudentName
                          : foundStudent.type === "regularAndBacklog"
                            ? foundStudent.regularAndBacklogResults?.[0]
                                ?.StudentName
                            : foundStudent.regularResults?.[0]?.StudentName
                      )}
                    </p>
                  </div>
                )}

                <div className="bg-gray-50 p-3 rounded">
                  <p className="text-sm text-gray-500">Course</p>
                  <p className="font-medium text-lg">
                    {(() => {
                      const course =
                        foundStudent.type === "rv"
                          ? foundStudent.rvResults?.[0]?.CourseName
                          : foundStudent.type === "regularAndBacklog"
                            ? foundStudent.regularAndBacklogResults?.[0]
                                ?.CourseName
                            : foundStudent.regularResults?.[0]?.CourseName;

                      return typeof course === "object"
                        ? capitalize(course?.name) || "N/A"
                        : capitalize(course) || "N/A";
                    })()}
                  </p>
                </div>

                <div className="bg-gray-50 p-3 rounded">
                  <p className="text-sm text-gray-500">Semester</p>
                  <p className="font-medium text-lg">
                    {foundStudent.type === "rv"
                      ? (foundStudent.rvResults?.[0]?.Semester ?? "N/A")
                      : foundStudent.type === "regularAndBacklog"
                        ? (foundStudent.regularAndBacklogResults?.[0]
                            ?.Semester ?? "N/A")
                        : (foundStudent.regularResults?.[0]?.Semester ?? "N/A")}
                  </p>
                </div>

                {foundStudent.type != "rv" && (
                  <div className="bg-gray-50 p-3 rounded">
                    <p className="text-sm text-gray-500">Result Type</p>
                    <p
                      className={`font-medium text-lg ${
                        foundStudent.type === "rv"
                          ? "text-purple-600"
                          : foundStudent.type === "regularAndBacklog"
                            ? "text-orange-600"
                            : "text-blue-600"
                      }`}
                    >
                      {foundStudent.type === "rv"
                        ? "Revaluation"
                        : foundStudent.type === "regularAndBacklog"
                          ? "Regular and Backlog"
                          : "Regular"}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 pb-2 border-b">
                Current Semester Results
              </h3>
              <div className="overflow-x-auto">
                {/* Add result date header above the table */}
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {foundStudent.batch?.title || "Semester Results"}
                  </h3>
                  <p className="text-sm text-gray-500 bg-gray-50 px-3 py-1 rounded-md">
                    Result Date:{" "}
                    {formatDate(foundStudent.batch?.resultDate) ||
                      "Not available"}
                  </p>
                </div>

                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-[#21605A]">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                        Subject
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-white uppercase tracking-wider">
                        Grade
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {(() => {
                      let results = [];

                      if (
                        foundStudent.type === "regularAndBacklog" &&
                        foundStudent.regularAndBacklogResults
                      ) {
                        results = foundStudent.regularAndBacklogResults;
                      } else if (
                        foundStudent.type === "regular" &&
                        foundStudent.regularResults
                      ) {
                        results = foundStudent.regularResults;
                      } else if (
                        foundStudent.type === "rv" &&
                        foundStudent.rvResults
                      ) {
                        results = foundStudent.rvResults;
                      }

                      // Handle if results is a single object instead of an array
                      if (!Array.isArray(results)) {
                        results = results ? [results] : [];
                      }

                      // ✅ Sort by SubjectOrder if available
                      results.sort((a, b) => {
                        if (a.SubjectOrder != null && b.SubjectOrder != null) {
                          return a.SubjectOrder - b.SubjectOrder;
                        }
                        return 0; // leave unsorted if no order
                      });

                      return results.length > 0 ? (
                        results.map((subject, index) => (
                          <tr key={index}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="font-medium text-gray-900">
                                {capitalize(subject.SubjectName) || "N/A"}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                    subject.Grade?.toUpperCase() === "A+"
                                      ? "bg-green-100 text-green-800"
                                      : subject.Grade?.toUpperCase() === "F"
                                        ? "bg-red-100 text-red-800"
                                        : "bg-blue-100 text-blue-800"
                                  }`}
                                >
                                  {toTitleCase(subject.Grade) || "N/A"}
                                </span>
                                {subject.Marks && (
                                  <span className="text-xs text-gray-500">
                                    ({subject.Marks} marks)
                                  </span>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td
                            colSpan="2"
                            className="px-6 py-4 text-center text-gray-500"
                          >
                            No results found
                          </td>
                        </tr>
                      );
                    })()}
                  </tbody>
                </table>
              </div>
            </div>

            {showPreviousResults && previousResults.length > 0 && (
              <div className="previous-results mt-10">
                <h3 className="text-xl font-semibold text-gray-800 mb-6 pb-2 border-b">
                  Previous Results
                </h3>
                <div className="space-y-6">
                  {previousResults.map((result, index) => (
                    <div
                      key={index}
                      className="border border-gray-200 rounded-lg p-6 bg-gray-50"
                    >
                      {/* Batch Info */}
                      <div className="mb-4 pb-2 border-b border-gray-200">
                        {console.log("____result", result)}
                        <h4 className="text-lg font-semibold text-gray-700">
                          {result.batch?.title?.charAt(0).toUpperCase() +
                            result.batch?.title?.slice(1) || "N/A"}{" "}
                          - Semester{" "}
                          {result.batch?.type === "rv"
                            ? result.rvResults?.[0]?.Semester || "N/A"
                            : result.type === "regularAndBacklog"
                              ? result.regularAndBacklogResults?.[0]
                                  ?.Semester || "N/A"
                              : result.results?.[0]?.Semester || "N/A"}
                        </h4>
                        <p className="text-sm text-gray-500">
                          Result Date: {formatDate(result.batch?.resultDate)}
                        </p>
                      </div>

                      {/* Student Info */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <p className="text-sm text-gray-500">Student Name</p>

                          <p className="font-medium">
                            {capitalize(
                              result.batch.type === "rv"
                                ? result.rvResults?.[0]?.StudentName
                                : result.batch.type === "regularAndBacklog"
                                  ? result.regularAndBacklogResults?.[0]
                                      ?.StudentName
                                  : result.results?.[0]?.StudentName
                            )}
                          </p>
                        </div>

                        <div>
                          <p className="text-sm text-gray-500">
                            Registration Number
                          </p>
                          <p className="font-medium">
                            {result.batch.type === "rv"
                              ? result.rvResults?.[0]?.RegisterNumber
                              : result.batch.type === "regularAndBacklog"
                                ? result.regularAndBacklogResults?.[0]
                                    ?.RegisterNumber
                                : result.results?.[0]?.RegisterNumber}
                          </p>
                        </div>
                      </div>

                      {/* Subjects */}
                      <div className="space-y-3">
                        <h5 className="text-md font-medium text-gray-700">
                          Subjects
                        </h5>
                        {(() => {
                          const subjects =
                            result.batch.type === "rv"
                              ? result.rvResults
                              : result.batch.type === "regularAndBacklog"
                                ? result.regularAndBacklogResults
                                : result.results;

                          return subjects?.map((subject, subIndex) => (
                            <div
                              key={subIndex}
                              className="flex justify-between items-center p-3 bg-white rounded border border-gray-100"
                            >
                              <div>
                                <p className="font-medium">
                                  {capitalize(subject.SubjectName) || "N/A"}
                                </p>
                              </div>
                              <div className="flex items-center space-x-4">
                                <div>
                                  <p className="text-sm text-gray-500">Grade</p>
                                  <span
                                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                      subject.Grade === "A+"
                                        ? "bg-green-100 text-green-800"
                                        : subject.Grade === "F"
                                          ? "bg-red-100 text-red-800"
                                          : "bg-blue-100 text-blue-800"
                                    }`}
                                  >
                                    {toTitleCase(subject.Grade) || "N/A"}
                                  </span>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-500">Type</p>
                                  <span
                                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                      result.batch.type === "rv"
                                        ? "bg-purple-100 text-purple-800"
                                        : result.batch.type ===
                                            "regularAndBacklog"
                                          ? "bg-yellow-100 text-yellow-800"
                                          : "bg-gray-100 text-gray-800"
                                    }`}
                                  >
                                    {result.batch.type === "rv"
                                      ? "Revaluation"
                                      : result.batch.type ===
                                          "regularAndBacklog"
                                        ? "Regular & Backlog"
                                        : "Regular"}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ));
                        })()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 pt-4 border-t text-sm text-gray-500 print-only">
              <p>This is an official document issued by the institution.</p>
              <p className="mt-2">
                Generated on: {new Date().toLocaleDateString()} at{" "}
                {new Date().toLocaleTimeString()}
              </p>
            </div>
          </div>
        </div>
      )}

      {!foundStudent && !loading && (
        <div className="mt-8 text-center text-gray-500 no-print">
          <div className="bg-gray-50 p-8 rounded-lg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-16 w-16 mx-auto text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <p className="mt-4 text-lg">
              Please enter your registration number to search your results.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentResultViewer;
