import React, { useState, useRef, useEffect } from "react";
import { FaCalendarAlt, FaCalendarWeek, FaEvernote } from "react-icons/fa";

// 🎉 Full Indian Events List (2025)
const indianEvents = [
  { date: "2025-01-26", name: "Republic Day" },
  { date: "2025-02-26", name: "Maha Shivaratri" },
  { date: "2025-03-14", name: "Holi" },
  { date: "2025-03-31", name: "Eid-ul-Fitr (Ramzan Eid)" },
  { date: "2025-04-06", name: "Ram Navami" },
  { date: "2025-04-10", name: "Mahavir Jayanti" },
  { date: "2025-04-18", name: "Good Friday" },
  { date: "2025-05-12", name: "Buddha Purnima" },
  { date: "2025-06-07", name: "Bakrid (Eid al-Adha)" },
  { date: "2025-07-06", name: "Muharram" },
  { date: "2025-08-09", name: "Raksha Bandhan" },
  { date: "2025-08-15", name: "Independence Day" },
  { date: "2025-08-16", name: "Janmashtami" },
  { date: "2025-08-27", name: "Ganesh Chaturthi" },
  { date: "2025-09-05", name: "Milad-un-Nabi" },
  { date: "2025-10-02", name: "Gandhi Jayanti" },
  { date: "2025-10-02", name: "Dussehra (Vijayadashami)" },
  { date: "2025-10-20", name: "Diwali (Deepavali)" },
  { date: "2025-10-21", name: "Govardhan Puja" }, // day after Diwali
  { date: "2025-10-23", name: "Bhai Dooj" },     // two days after Diwali
  { date: "2025-11-05", name: "Guru Nanak Jayanti" },
  { date: "2025-12-25", name: "Christmas" }
];

const Event = () => {
  const [open, setOpen] = useState(false);
  const popupRef = useRef(null);

  // Today's Date
  const today = new Date();

  // Filter & Sort Upcoming Events
  const upcomingEvents = indianEvents
    .filter((event) => new Date(event.date) >= today)
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  // Close popup if clicked outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (popupRef.current && !popupRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={popupRef} className="relative inline-block">
      {/* Trigger button */}
      <div
        className="flex items-center gap-2 text-white font-semibold text-lg tracking-wide hover:text-teal-300 transition cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <i class="fa fa-calendar-check-o"></i>
        
      </div>

      {/* Popup Event List */}
      {open && (
        <div
          className="absolute right-0 mt-3 w-80 bg-gradient-to-r from-indigo-100 via-white to-indigo-50 shadow-2xl rounded-2xl z-50 border border-indigo-200 p-4 animate-fadeIn"
        >
          <h3 className="font-bold text-indigo-800 mb-3 flex items-center gap-2">
            <FaCalendarAlt className="text-indigo-600" /> Upcoming Events
          </h3>
          {upcomingEvents.length > 0 ? (
            <ul className="space-y-3 max-h-72 overflow-y-auto pr-2">
              {upcomingEvents.map((event, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-3 bg-white p-3 rounded-xl shadow hover:shadow-lg transition border-l-4 border-indigo-400"
                >
                  <div className="text-center">
                    <div className="text-indigo-600 font-bold text-sm">
                      {new Date(event.date).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                      })}
                    </div>
                    <div className="text-gray-400 text-xs">
                      {new Date(event.date).getFullYear()}
                    </div>
                  </div>
                  <span className="text-gray-800 font-medium">{event.name}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 text-sm">No upcoming events 🎉</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Event;
