import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { FaCalendarAlt, FaTimes } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const indianEvents = [
  { date: "2025-01-26", name: "Republic Day" },
  { date: "2025-03-14", name: "Holi" },
  { date: "2025-04-06", name: "Ram Navami" },
  { date: "2025-04-18", name: "Good Friday" },
  { date: "2025-08-15", name: "Independence Day" },
  { date: "2025-10-02", name: "Gandhi Jayanti" },
  { date: "2025-10-21", name: "Diwali" },
  { date: "2025-12-25", name: "Christmas" },
];

const Calendarbutton = () => {
  const [value, setValue] = useState(new Date());
  const [open, setOpen] = useState(false);

  const getEventForDate = (date) => {
    const dateString = date.toLocaleDateString("en-CA");
    return indianEvents.find((event) => event.date === dateString);
  };

  return (
    <div className="flex justify-center items-center ">
      {/* Open Button */}
      <button
        onClick={() => setOpen(true)}
        className="text-white font-semibold text-lg tracking-wide hover:text-teal-300 transition"
      >
        <FaCalendarAlt />
      </button>

      {/* Popup Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white p-6 rounded-2xl shadow-2xl border border-gray-200 relative"
              style={{
                width: "500px",
                maxWidth: "95vw",
                minHeight: "540px",
              }}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Close Button */}
              <button
                onClick={() => setOpen(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-800"
              >
                <FaTimes size={20} />
              </button>

              <h2 className="text-2xl font-bold flex items-center gap-2 text-indigo-700 mb-4">
                <FaCalendarAlt className="text-indigo-500" /> Calendar
              </h2>

              {/* Calendar */}
              <Calendar
                onChange={setValue}
                value={value}
                className="custom-calendar w-full"
                prev2Label="«"
                next2Label="»"
                prevLabel="‹"
                nextLabel="›"
                locale="en-US"
                tileClassName={({ date }) => {
                  const event = getEventForDate(date);
                  const today = new Date().toDateString();
                  const isToday = date.toDateString() === today;

                  return [
                    event ? "event-day" : "",
                    isToday ? "today-highlight" : "",
                  ].join(" ");
                }}
              />

              {/* Selected Date Info */}
              <div className="mt-5 text-lg font-semibold text-gray-700">
                Selected Date:{" "}
                <span className="text-indigo-600">{value.toDateString()}</span>
              </div>

              {getEventForDate(value) && (
                <div className="mt-3 p-3 bg-indigo-50 border border-indigo-200 rounded-lg text-indigo-700 font-medium shadow-sm">
                  🎉 {getEventForDate(value).name}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Calendar Styling */}
      <style>{`
        .custom-calendar {
          border: none;
          font-family: 'Inter', sans-serif;
          width: 100%;
        }

        /* Navigation Buttons */
        .custom-calendar .react-calendar__navigation {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
        }
        .custom-calendar .react-calendar__navigation button {
          background: none;
          border: none;
          font-size: 16px;
          font-weight: 600;
          color: #4f46e5;
          cursor: pointer;
          padding: 6px 10px;
          border-radius: 6px;
          transition: all 0.2s;
        }
        .custom-calendar .react-calendar__navigation button:hover {
          background: #eef2ff;
        }

        /* Weekday Header Row */
        .custom-calendar .react-calendar__month-view__weekdays {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          text-align: center;
          text-transform: uppercase;
          font-size: 14px;
          font-weight: 700;
          color: #4b5563;
          background: #f9fafb;
          border-radius: 10px;
          margin-bottom: 8px;
          padding: 6px 0;
        }

        /* Each Weekday Name */
        .custom-calendar .react-calendar__month-view__weekdays__weekday {
          padding: 8px 0;
          color: #1f2937;
          font-weight: 600;
          letter-spacing: 0.5px;
        }

        /* Weekend (Sat, Sun) in header */
        .custom-calendar .react-calendar__month-view__weekdays__weekday:nth-child(1),
        .custom-calendar .react-calendar__month-view__weekdays__weekday:nth-child(7) {
          color: #dc2626;
        }

        /* Calendar Dates (Tiles) */
        .custom-calendar .react-calendar__tile {
          padding: 12px 6px;
          border-radius: 8px;
          transition: all 0.2s ease-in-out;
          font-weight: 500;
          color: #111827;
        }
        .custom-calendar .react-calendar__tile:hover {
          background: #e0e7ff;
          color: #1e3a8a;
          font-weight: 600;
        }
        .custom-calendar .react-calendar__tile--active {
          background: #4f46e5 !important;
          color: #ffffff !important;
          border-radius: 10px;
          font-weight: 700;
        }

        /* Today Highlight */
        .today-highlight {
          border: 2px solid #2563eb !important; 
          background-color: #eff6ff !important; 
          color: #1e3a8a !important;
          font-weight: bold;
        }

        /* Event Day Highlight */
        .event-day {
          background: #fef2f2 !important;
          color: #b91c1c !important;
          font-weight: 600;
          border-radius: 8px;
        }

        /* Remove underline from numbers */
        .custom-calendar .react-calendar__tile abbr {
          text-decoration: none;
          font-size: 14px;
        }
      `}</style>
    </div>
  );
};

export default Calendarbutton;
