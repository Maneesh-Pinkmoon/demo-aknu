// ...other imports
import React, { useRef, useEffect, useState } from "react";
import latestNewsData from "../../siteData/latestNewsData";
import axios from "axios";
import ReCAPTCHA from "react-google-recaptcha";
import { useNavigate } from "react-router-dom";
import { loadRazorpayScript, openRazorpay } from "../payments/Razorpay";


const EventRegistrationModal = ({ isOpen, onClose, eventTitle, event }) => {
  const [formData, setFormData] = useState({
    eventTitle: eventTitle,
    name: "",
    location: "",
    occupation: "",
    phone: "",
    description: "",
    captcha: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  // Update eventTitle if prop changes
  useEffect(() => {
    setFormData((prev) => ({ ...prev, eventTitle }));
  }, [eventTitle]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    if (name === "name") {
      newValue = newValue.replace(/[^a-zA-Z\s]/g, "");
    }
    if (name === "phone") {
      newValue = newValue.replace(/\D/g, "").slice(0, 10);
    }
    if (name === "description") {
      newValue = newValue.slice(0, 200);
    }

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleCaptchaChange = (value) => {
    setFormData((prev) => ({ ...prev, captcha: value }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    else if (!/^[a-zA-Z\s]+$/.test(formData.name.trim()))
      newErrors.name = "Name must contain only alphabets";

    if (!formData.location.trim()) newErrors.location = "Location is required";
    if (!formData.occupation.trim()) newErrors.occupation = "Occupation is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(formData.phone)) newErrors.phone = "Phone number must be exactly 10 digits";

    if (!formData.description.trim()) newErrors.description = "Description is required";
    else if (formData.description.length > 200)
      newErrors.description = "Description must be 200 characters or less";

    if (!formData.captcha) newErrors.captcha = "Please complete the captcha";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;``

    setIsSubmitting(true);

    try {
      // 1️⃣ Submit registration to backend
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}api/form-upload/create-new-form/`,
        {
          eventId: event.fullObj._id, // pass eventId to backend
          eventTitle: eventTitle,
          name: formData.name,
          occupation: formData.occupation,
          location: formData.location,
          phoneNumber: formData.phone,
          description: formData.description,
        }
      );
      

      if (response.data.success && response.data.razorpayOrder) {
        // 2️⃣ Paid Event → Open Razorpay Checkout
        // await openRazorpay({
        //   amountPaisa: response.data.razorpayOrder.amount,
        //   currency: response.data.razorpayOrder.currency,
        //   name: formData.name,
        //   email: formData.email, // TODO: collect email in form if needed
        //   contact: formData.phone,
        //   cid: response.data.form._id, // student registration id
        //   crn: response.data.razorpayOrder.receipt,
        //   remarks: "Event Registration Payment",
        // });
        await loadRazorpayScript();
        console.log(response)
        const response_HH = response
        const options = {
          key: "rzp_test_CIu8x9gDcAj3xf", // Your Razorpay key ID
          amount: response.data.razorpayOrder.amount,
          currency: "INR",
          name: "AKNU Certificates",
          description: "Registration Payment",
          order_id: response.data.razorpayOrder.id,
          handler: async function (response) {
            alert("Payment Successful!");
            console.log("Razorpay Success Response:", {...response, docId: response_HH});
            // Optional: Send success response to backend to verify and update status
            await axios.post(`${import.meta.env.VITE_API_URL}api/form-upload/confirm-payment`,
              {...response, docId: response_HH.data.form._id},
            )
          },
          prefill: {
            name: response.data.form.name,
            // email: response.data.form.email,
            contact: formData.phone,
          },
          theme: {
            color: "#3399cc",
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      } else {
        // 3️⃣ Free Event → Success directly
        alert("Registration Successful");
        onClose();
        navigate("/");
      }

      // Reset form
      setFormData({
        eventTitle: eventTitle,
        name: "",
        location: "",
        occupation: "",
        phone: "",
        description: "",
        captcha: "",
      });
    } catch (error) {
      console.error("Error submitting form:", error.message);
      alert("Something went wrong! Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-transparent bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden">
        <div className="bg-[#007367] text-white p-4">
          <h2 className="text-xl font-bold">Register For Event</h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 max-h-[70vh] overflow-y-auto">
          <div className="space-y-4">
            {event.fullObj.eventType === "paid" && (
              <div>
                <b>Amount:</b> Rs. {event.fullObj.amount}
              </div>
            )}

            {/* name */}
            <div>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name"
                className={`mt-1 block w-full rounded-md border ${
                  errors.name ? "border-red-500" : "border-gray-300"
                } shadow-sm p-2`}
                autoComplete="off"
              />
              {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
            </div>

            {/* occupation */}
            <div>
              <select
                className={`mt-1 block w-full rounded-md border ${
                  errors.occupation ? "border-red-500" : "border-gray-300"
                } shadow-sm p-2`}
                name="occupation"
                id="occupation"
                value={formData.occupation}
                onChange={handleChange}
              >
                <option value="">Select Occupation</option>
                <option value="student">Student</option>
                <option value="faculty">Faculty</option>
                <option value="others">Others</option>
              </select>
              {errors.occupation && <p className="mt-1 text-sm text-red-600">{errors.occupation}</p>}
            </div>

            {/* phone */}
            <div>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                maxLength={10}
                className={`mt-1 block w-full rounded-md border ${
                  errors.phone ? "border-red-500" : "border-gray-300"
                } shadow-sm p-2`}
                autoComplete="off"
              />
              {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
            </div>

            {/* location */}
            <div>
              <input
                type="text"
                id="location"
                name="location"
                placeholder="Location"
                value={formData.location}
                onChange={handleChange}
                className={`mt-1 block w-full rounded-md border ${
                  errors.location ? "border-red-500" : "border-gray-300"
                } shadow-sm p-2`}
                autoComplete="off"
              />
              {errors.location && <p className="mt-1 text-sm text-red-600">{errors.location}</p>}
            </div>

            {/* description */}
            <div>
              <textarea
                id="description"
                name="description"
                placeholder="Description (max 200 characters)"
                value={formData.description}
                onChange={handleChange}
                maxLength={200}
                className={`mt-1 block w-full rounded-md border ${
                  errors.description ? "border-red-500" : "border-gray-300"
                } shadow-sm p-2`}
                rows={3}
              />
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500">{formData.description.length}/200</span>
                {errors.description && <span className="text-xs text-red-600">{errors.description}</span>}
              </div>
            </div>

            {/* captcha */}
            <div>
              <ReCAPTCHA
                sitekey="6Lfba08rAAAAAB0Da_06llux8k6EOOtHizO7Z_GZ"
                onChange={handleCaptchaChange}
              />
              {errors.captcha && <p className="mt-1 text-sm text-red-600">{errors.captcha}</p>}
            </div>
          </div>

          <div className="mt-6 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 bg-[#007367] text-white rounded-md hover:bg-[#005a4f] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Submitting..." : "Register"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// export default EventRegistrationModal;

export default function LatestNews() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedEventFull, setSelectedEventFull] = useState(null)
  const [data, setDate] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  useEffect(() => {
    if (isModalOpen) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }

    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [isModalOpen]);
  const handleRegisterClick = (eventTitle, event) => {
    setSelectedEvent(eventTitle);
    if(event) setSelectedEventFull(event);
    setIsModalOpen(true);
  };
  const newsScrollRef = useRef(null);
  const eventsScrollRef = useRef(null);
  const [hoveringNews, setHoveringNews] = useState(false);
  const [hoveringEvents, setHoveringEvents] = useState(false);
  const [news, setNews] = useState([]);
  const [events, setEvents] = useState([]);

  const [loadingNews, setLoadingNews] = useState(true);
  const [loadingEvents, setLoadingEvents] = useState(true);
  
  const fetchEvents = async (force = false) => {
    try {
      // 1. If not force & localStorage has data → use it
      if (!force) {
        const cached = localStorage.getItem("events");
        if (cached) {
          setEvents(JSON.parse(cached).map(ele => ({...ele, dateRaw: new Date(ele.dateRaw),})));
          setLoadingEvents(false);
          return;
        }
      }

      const today = new Date();

      const response_2_alumni_events = await axios.get(
        `${import.meta.env.VITE_API_URL}api/alumni/get-approved-events`
      );
      console.log("ADMIN_APPROVED",response_2_alumni_events.data)
      const formatedEvents_2 = response_2_alumni_events?.data?.filter((event) => {
          const sevenDaysAgo = new Date();
          sevenDaysAgo.setDate(today.getDate() - 30); // last 30 days

          const eventDate = new Date(event.date);
          return eventDate >= sevenDaysAgo;
        })
        .map((event, index) => {
          const eventDate = new Date(event.date);
          const day = eventDate.getDate();
          const month = eventDate.toLocaleString("default", { month: "long" });
          const year = eventDate.getFullYear();

          return {
            id: index + 1,
            date: `${day}${getDaySuffix(day)} ${month}`,
            year: `${year}`,
            organizer: "AKNU",
            title: event.title,
            description: event.description,
            location: event.venue,
            detailsLink: `#`,
            registerLink: "#upcoming-events",
            // isImportant: event.isImportant,
            dateRaw: eventDate,
            createdBy: "ALUMNI",
            fullObj: event
          };
        }) || []

      // 2. Otherwise fetch fresh data
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}api/event/`
      );

      const formattedEvents = response?.data?.data
        .filter((event) => {
          const sevenDaysAgo = new Date();
          sevenDaysAgo.setDate(today.getDate() - 30); // last 30 days

          const eventDate = new Date(event.date);
          return eventDate >= sevenDaysAgo;
        })
        .map((event, index) => {
          const eventDate = new Date(event.date);
          const day = eventDate.getDate();
          const month = eventDate.toLocaleString("default", { month: "long" });
          const year = eventDate.getFullYear();

          return {
            id: index + 1,
            date: `${day}${getDaySuffix(day)} ${month}`,
            year: `${year}`,
            organizer: "AKNU",
            title: event.title,
            description: event.description,
            location: event.location,
            detailsLink: `/event/${event._id}`,
            registerLink: "#upcoming-events",
            isImportant: event.isImportant,
            dateRaw: eventDate,
          };
        }) || [];

      setEvents([...formattedEvents, ...formatedEvents_2]);

      // Save to localStorage
      localStorage.setItem("events", JSON.stringify([...formattedEvents, ...formatedEvents_2]));

      setLoadingEvents(false);
    } catch (error) {
      console.error("Error fetching events:", error);
      setLoadingEvents(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchNews = async (force = false) => {
    try {
      // 1. If not force & localStorage has data → use it
      if (!force) {
        const cached = localStorage.getItem("news");
        if (cached) {
          setNews(JSON.parse(cached));
          setLoadingNews(false);
          return;
        }
      }

      // 2. Otherwise fetch fresh data
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}api/news/`
      );

      // Transform the API data into the format you need
      const formattedNews = response.data.data.map((e) => ({
        img: `${import.meta.env.VITE_API_URL}api/news/file/${e._id}`,
        date: new Date(e.date).toLocaleDateString("en-GB"), // Format date as DD/MM/YYYY
        title: e.title,
        isImportant: e.isImportant,
      }));

      setNews(formattedNews);

      // Save to localStorage
      localStorage.setItem("news", JSON.stringify(formattedNews));

      setLoadingNews(false);
    } catch (error) {
      console.error("Error fetching news:", error);
      setLoadingNews(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  // Helper function to get the date suffix (st, nd, rd, th)
  const getDaySuffix = (day) => {
    if (day > 3 && day < 21) return "th"; // Covers 11th to 20th
    switch (day % 10) {
      case 1:
        return "st";
      case 2:
        return "nd";
      case 3:
        return "rd";
      default:
        return "th";
    }
  };

  useEffect(() => {
    console.log("ABCD 1");
    fetchEvents();
    fetchNews();
  }, []);

  const cards = [...news, ...news];

  const cardsEvents = events.length < 4 ? events : [...events, ...events];

  useEffect(() => {
    const container = newsScrollRef.current;
    if (!container) return;

    const speed = 1;
    const intervalDelay = 50;

    let interval;

    if (!hoveringNews) {
      interval = setInterval(() => {
        container.scrollTop += speed;
        if (container.scrollTop >= container.scrollHeight / 2) {
          container.scrollTop = 0;
        }
      }, intervalDelay);
    }

    return () => clearInterval(interval);
  }, [hoveringNews]);

  useEffect(() => {
    const container = eventsScrollRef.current;
    if (!container) return;

    const speed = 1;
    const intervalDelay = 50;

    container.scrollTop = container.scrollHeight;

    let interval;

    if (!hoveringEvents) {
      interval = setInterval(() => {
        container.scrollTop -= speed;

        if (container.scrollTop <= 0) {
          container.scrollTop = container.scrollHeight;
        }
      }, intervalDelay);
    }

    return () => clearInterval(interval);
  }, [hoveringEvents]);

  return (
    <div className="w-full flex flex-col items-center" id="latest-news">
      <div className="w-full">
        {/* Headings */}
        {/* <div className="flex flex-col lg:flex-row justify-between px-4 sm:px-16">
          <h2 className="text-3xl w-full lg:w-[50vw] font-bold text-left text-teal-800 mb-4 mt-16">
            Latest News
          </h2>
          <h2 className="hidden lg:block text-3xl font-bold text-left text-teal-800 mb-4 mt-16">
            Latest Events
          </h2>
        </div> */}

        <div className="flex row px-4 sm:px-16">
          <h2 className="text-3xl w-[50vw] font-bold text-left text-teal-800 mb-4 mt-16">
            Latest News
          </h2>
          <h2 className="hidden lg:block text-3xl font-bold text-left text-teal-800 mb-4 mt-16">
            Latest Events
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row px-4 sm:px-16 gap-6">
          {/* NEWS Section */}
          <div className="relative h-[500px] w-full lg:w-[48vw] overflow-hidden">
            <div
              ref={newsScrollRef}
              className="flex flex-col gap-6 overflow-y-auto h-full  pr-2 scrollbar-hide"
              onMouseEnter={() => setHoveringNews(true)}
              onMouseLeave={() => setHoveringNews(false)}
            >
              {cards.map((news, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${news.isImportant ? "bg-gradient-to-br from-[#FFF4E0] to-[#F4E4C9] shadow-lg" : "bg-white"}  rounded-xl  shadow p-3 w-[70%]  mx-auto`}
                >
                  <div className="text-xs flex gap-5 text-teal-700 font-semibold mb-1 underline decoration-[#f57c00] underline-offset-4">
                    <div className="flex items-center gap-2">
                      <p>{news.date}</p>

                      {news.isImportant && (
                        <span className="relative inline-flex items-center">
                          {/* Elegant floating badge with animation */}
                          <span className="absolute inset-0 bg-gradient-to-r from-red-500 to-amber-500 rounded-full blur-sm opacity-75 animate-pulse"></span>
                          <span className="relative px-3 py-1 text-xs font-bold text-white bg-gradient-to-r from-red-600 to-amber-600 rounded-full shadow-lg border border-amber-200 flex items-center justify-center">
                            <span className="absolute -inset-1 bg-red-400 rounded-full mix-blend-multiply filter blur-xs opacity-30"></span>
                            <span className="relative z-10 flex items-center">
                              <svg
                                className="w-4 h-4 mr-1 animate-pulse"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fillRule="evenodd"
                                  d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z"
                                  clipRule="evenodd"
                                />
                                <animate
                                  attributeName="opacity"
                                  values="0.7;1;0.7"
                                  dur="1s"
                                  repeatCount="indefinite"
                                />
                                <animateTransform
                                  attributeName="transform"
                                  type="scale"
                                  values="1;1.1;1"
                                  dur="1s"
                                  repeatCount="indefinite"
                                />
                              </svg>
                              IMP
                            </span>
                          </span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="w-full aspect-[4/3] rounded-xl overflow-hidden mb-2 cursor-pointer">
                    {/* Added Anchor tag By MM*/}
                    <a href={news.img} target="_blank">
                      <img
                      src={news.img}
                      alt={news.title}
                      className="w-full h-full object-cover"
                    />
                      </a>
                  </div>
                  <div className="text-base font-bold text-[#003736] mb-2 text-center">
                    {news.title}
                  </div>

                  <div className=" flex justify-center align-center">
                    {news.description}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <h2 className="block sm:hidden text-3xl font-bold text-left text-teal-800 mb-4 mt-16">
            Latest Events
          </h2>

          <div className="relative h-[500px] w-full lg:w-[48vw] overflow-hidden">
            <div
              ref={eventsScrollRef}
              className="flex w-full flex-col gap-6 p-6 overflow-y-auto h-full pr-2 scrollbar-hide"
              onMouseEnter={() => setHoveringEvents(true)}
              onMouseLeave={() => setHoveringEvents(false)}
            >
              {cardsEvents.map((news, idx) => (
                <div
                  key={idx}
                  className={`relative flex flex-col transition-all duration-300 ${news.isImportant ? "bg-gradient-to-br from-[#FFF4E0] to-[#F4E4C9] shadow-lg" : "bg-white shadow-md"}  rounded-lg w-full mx-auto transform hover:scale-[1.01]`}
                >
                  <div className="flex gap-3 w-full relative z-10">
                    {/* Date section with elegant styling */}
                    <div
                      className={`border-r flex flex-col w-[100px] justify-center items-center p-4 ${news.isImportant ? "text-gray-200" : "border-gray-200"}`}
                    >
                      <div className="flex items-center gap-1">
                        <p
                          className={`w-32 m-3 flex justify-center items-center text-[14px] font-medium ${news.isImportant ? "text-gray-700" : "text-gray-700"}`}
                        >
                          {news.date}
                        </p>
                      </div>
                      <p
                        className={`text-sm ${news.isImportant ? "text-gray-500" : "text-gray-500"}`}
                      >
                        {news.year}
                      </p>
                    </div>

                    {/* Content section */}
                    <div className="p-4 w-full flex justify-between gap-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <h3
                            className={`text-lg font-semibold ${news.isImportant ? "text-gray-900" : "text-gray-800"}`}
                          >
                            {news.title}
                          </h3>
                          {news.isImportant && (
                            <span className="relative inline-flex items-center">
                              {/* Elegant floating badge with animation */}
                              <span className="absolute inset-0 bg-gradient-to-r from-red-500 to-amber-500 rounded-full blur-sm opacity-75 animate-pulse"></span>
                              <span className="relative px-3 py-1 text-xs font-bold text-white bg-gradient-to-r from-red-600 to-amber-600 rounded-full shadow-lg border border-amber-200 flex items-center justify-center">
                                <span className="absolute -inset-1 bg-red-400 rounded-full mix-blend-multiply filter blur-xs opacity-30"></span>
                                <span className="relative z-10 flex items-center">
                                  <svg
                                    className="w-4 h-4 mr-1 animate-pulse"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                  >
                                    <path
                                      fillRule="evenodd"
                                      d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z"
                                      clipRule="evenodd"
                                    />
                                    <animate
                                      attributeName="opacity"
                                      values="0.7;1;0.7"
                                      dur="1s"
                                      repeatCount="indefinite"
                                    />
                                    <animateTransform
                                      attributeName="transform"
                                      type="scale"
                                      values="1;1.1;1"
                                      dur="1s"
                                      repeatCount="indefinite"
                                    />
                                  </svg>
                                  IMP
                                </span>
                              </span>
                            </span>
                          )}
                        </div>
                        <p
                          className={`mt-1 ${news.isImportant ? "text-gray-700" : "text-gray-600"}`}
                        >
                          {news.location}
                        </p>
                        {news.dateRaw >= new Date() ? (
                          <button
                            onClick={() => handleRegisterClick(news.title, news)}
                            className={`block sm:hidden px-5 h-10 text-white font-medium rounded-md transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                              news.isImportant
                              ? "bg-[#007367] hover:bg-[#005a4f] focus:ring-emerald-300 shadow-md"
                              : "bg-[#007367] hover:bg-[#005a4f] focus:ring-emerald-300 shadow-md"
                            }`}
                          >
                            Register
                          </button>
                        ) : null}
                        {/* Optional description for important news */}
                      </div>
                        {news.dateRaw >= new Date() ? (
                            <button
                              onClick={() => handleRegisterClick(news.title, news)}
                              className={`hidden sm:block px-5 h-10 text-white font-medium rounded-md transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 ${news.isImportant ? "bg-[#007367] hover:bg-[#005a4f] focus:ring-emerald-300 shadow-md" : "bg-[#007367] hover:bg-[#005a4f] focus:ring-emerald-300 shadow-md"}`}
                            >
                              Register
                            </button>
                        ) : null}

                      {/* Enhanced button with hover effects */}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <EventRegistrationModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            eventTitle={selectedEvent}
            event={selectedEventFull}
          />
        </div>
      </div>
    </div>
  );
}
