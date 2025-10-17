import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

const NotificationBar = () => {
  const [notifications, setNotifications] = useState([]);
  const scrollRef = useRef(null);
  const speedFactor = 100; // pixels per second

  // Fetch notifications
  const fetchNotifications = async () => {
    try {
      const cached = localStorage.getItem("notifications");
      if (cached) {
        setNotifications(JSON.parse(cached));
        return;
      }

      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}api/notifications/`
      );

      const formatted = response.data.data.map((event) => ({
        text: `${new Date(event.date).toLocaleDateString(
          "en-GB"
        )} :: ${event.title}`,
        link: `${import.meta.env.VITE_API_URL}api/notifications/file/${event._id}`,
      }));

      setNotifications(formatted);
      localStorage.setItem("notifications", JSON.stringify(formatted));
    } catch (err) {
      console.error("Error fetching notifications:", err);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  // Dynamic animation duration based on scroll width
  const [duration, setDuration] = useState(20);

  useEffect(() => {
    if (scrollRef.current) {
      const scrollWidth = scrollRef.current.scrollWidth / 2; // only the original list width
      const containerWidth = scrollRef.current.offsetWidth;
      const distance = scrollWidth + containerWidth;
      const durationSeconds = distance / speedFactor;
      setDuration(durationSeconds);
    }
  }, [notifications]);

  return (
    <div className="bg-gray-600 text-white flex items-center overflow-hidden shadow-md">
      {/* Notifications Label */}
      <div
        className="relative flex items-center px-8 py-3 text-white font-bold text-base"
        style={{
          backgroundColor: "#fcc203",
          clipPath:
            "polygon(0 0, calc(100% - 20px) 0, 100% 50%, calc(100% - 20px) 100%, 0 100%, 20px 50%)",
          width: "180px",
          marginLeft: "10px",
          marginRight: "10px",
        }}
      >
        Notifications
      </div>

      {/* Scrolling Notifications */}
      <div className="relative flex overflow-hidden w-full">
        <div
          ref={scrollRef}
          className="flex whitespace-nowrap animate-scroll"
          style={{
            animationDuration: `${duration}s`,
          }}
        >
          {/* Duplicate notifications for seamless loop */}
          {[...notifications, ...notifications].map((note, idx) => (
            <a
              href={note.link}
              key={idx}
              className="flex items-center px-4 py-2 text-sm font-medium hover:underline"
            >
              <span className="mr-2 text-yellow-300">•</span>
              <span>{note.text}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Tailwind CSS Styles */}
      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); } /* move half of total width (original list) */
          }
          .animate-scroll {
            animation-name: scroll;
            animation-timing-function: linear;
            animation-iteration-count: infinite;
          }
        `}
      </style>
    </div>
  );
};

export default NotificationBar;
