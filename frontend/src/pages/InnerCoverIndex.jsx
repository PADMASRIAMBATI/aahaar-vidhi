// import { useState, useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../api/axios";
// import AahaarVidhiLogo from "../components/AahaarVidhiLogo";

// export default function InnerCoverIndex() {
//   const navigate = useNavigate();
//   const pageTopRef = useRef(null);
//   const user = JSON.parse(localStorage.getItem("av_user") || "{}");
//   const [notice, setNotice] = useState("");
//   const [downloadingDay, setDownloadingDay] = useState(null);

//   useEffect(() => {
//     window.scrollTo({ top: 0, left: 0, behavior: "instant" });
//     pageTopRef.current?.scrollIntoView({ behavior: "instant", block: "start" });
//   }, []);

//   const days = [
//     {
//       day: 1,
//       title: "Concept of Aahaar & Agni Awareness",
//       subtitle: "Daily Reflection & Self-Observation",
//       ready: true,
//     },
//     {
//       day: 2,
//       title: "Understanding Individual Nature & Food Response",
//       subtitle: "Natural tendencies, signals & adaptation",
//       ready: true,
//     },
//     {
//       day: 3,
//       title: "Shad Rasa (Six Tastes)",
//       subtitle: "The Language of Rasa – Understanding Taste & Creating Balance",
//       ready: true,
//     },
//     {
//       day: 4,
//       title: "Building Intelligent Meals",
//       subtitle: "Meal balance, habits, combinations & personal philosophy",
//       ready: true,
//     },
//     {
//       day: 5,
//       title: "Integration, Rituals & Sustainable Living",
//       subtitle: "Key takeaways, personal Aahaar Vidhi & gratitude",
//       ready: true,
//     },
//   ];

//   const handleDayClick = (item) => {
//     if (item.ready) {
//       navigate(`/day/${item.day}`);
//     } else {
//       setNotice(`Day ${item.day} (${item.title}) will unlock once its spread is added.`);
//     }
//   };

//   const handleDownloadDaySheet = async (e, dayNum) => {
//     e.stopPropagation();
//     setDownloadingDay(dayNum);
//     setNotice("");
//     try {
//       const res = await api.get(`/workbook/day/${dayNum}/sheet-download`, {
//         params: { format: "txt" },
//         responseType: "blob",
//       });
//       const url = window.URL.createObjectURL(new Blob([res.data]));
//       const link = document.createElement("a");
//       link.href = url;
//       link.setAttribute("download", `aahaar_vidhi_day_${dayNum}_questions.txt`);
//       document.body.appendChild(link);
//       link.click();
//       link.remove();
//       window.URL.revokeObjectURL(url);
//     } catch (err) {
//       setNotice(err.response?.data?.detail || "Unable to download day sheet right now.");
//     } finally {
//       setDownloadingDay(null);
//     }
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("av_token");
//     localStorage.removeItem("av_user");
//     localStorage.removeItem("av_show_cover");
//     navigate("/login", { replace: true });
//   };

//   return (
//     <section
//       ref={pageTopRef}
//       className="min-h-screen w-full bg-[#191A12] flex items-center justify-center p-2 sm:p-5"
//     >
//       <div className="relative w-full max-w-6xl rounded-md shadow-2xl border border-[#4E4535]/70 overflow-hidden grid grid-cols-1 lg:grid-cols-2">
//         {/* LEFT PANEL: Dark Olive Botanical Canvas with 5-Day Journey Index */}
//         <div className="relative flex flex-col justify-between px-6 py-9 sm:px-11 sm:py-11 bg-[radial-gradient(ellipse_at_60%_24%,#333725_0%,#232618_54%,#161810_100%)] text-[#E8DEC8] overflow-hidden">
//           <div className="pointer-events-none select-none absolute inset-0 bg-[radial-gradient(circle_at_22%_82%,rgba(195,154,98,0.08),transparent_48%),radial-gradient(circle_at_80%_78%,rgba(93,140,72,0.09),transparent_45%)] z-0" />

//           <svg
//             className="pointer-events-none select-none hidden sm:block absolute top-4 left-2 w-40 h-80 text-[#B79862]/30 z-0"
//             viewBox="0 0 160 340"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="1.05"
//           >
//             <path d="M54 330 C58 245, 42 150, 48 24" />
//             <path d="M48 272 C25 267, 15 248, 30 239 C41 244, 45 258, 48 272 Z" />
//             <path d="M50 252 C74 247, 85 228, 70 219 C57 224, 53 238, 50 252 Z" />
//             <path d="M46 198 C23 193, 14 174, 28 165 C40 170, 44 184, 46 198 Z" />
//             <path d="M47 178 C71 173, 82 154, 67 145 C54 150, 50 164, 47 178 Z" />
//             <path d="M46 122 C25 117, 17 100, 30 92 C41 96, 45 109, 46 122 Z" />
//             <path d="M47 102 C67 97, 77 80, 64 72 C53 76, 49 89, 47 102 Z" />
//           </svg>

//           <div className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-9 bg-gradient-to-l from-black/50 via-black/15 to-transparent z-10" />

//           <div className="relative z-20">
//             <div className="flex items-center justify-between text-[11px] text-[#C7BC9E] mb-4">
//               <span>{user.full_name || "Participant"}</span>
//               <div className="flex items-center gap-3">
//                 <button
//                   type="button"
//                   onClick={() => navigate("/how-to-use")}
//                   className="underline hover:text-[#EFE6D2] cursor-pointer"
//                 >
//                   ← Guide
//                 </button>
//                 <button
//                   type="button"
//                   onClick={handleLogout}
//                   className="underline hover:text-[#EFE6D2] cursor-pointer"
//                 >
//                   Logout
//                 </button>
//               </div>
//             </div>

//             <div className="text-center mb-5">
//               <p className="text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#B99C68] font-medium">
//                 WORKBOOK VOLUME 01
//               </p>
//               <h1 className="font-serif text-2xl sm:text-3xl tracking-[0.12em] text-[#EFE6D2] font-normal mt-1">
//                 5-DAY JOURNEY INDEX
//               </h1>
//               <div className="flex items-center justify-center gap-3 my-3">
//                 <span className="h-px w-14 sm:w-20 bg-[#9C8254]/55" />
//                 <svg className="w-4 h-4 text-[#B99C68]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35">
//                   <path d="M12 4c-2.5 3.5-2.5 7 0 10 2.5-3 2.5-6.5 0-10z" />
//                   <path d="M12 14c-4-1.5-7-0.5-8 2 3 1.5 6 1 8-2zM12 14c4-1.5 7-0.5 8 2-3 1.5-6 1-8-2z" />
//                 </svg>
//                 <span className="h-px w-14 sm:w-20 bg-[#9C8254]/55" />
//               </div>
//             </div>

//             {notice && (
//               <div className="mb-4 p-3 rounded-lg bg-[#2E3421]/90 border border-[#B99C68]/50 text-xs text-[#EFE6D2] text-center">
//                 {notice}
//               </div>
//             )}

//             <div className="space-y-2.5">
//               {days.map((item) => (
//                 <div
//                   key={item.day}
//                   className="w-full px-4 py-3 rounded-lg bg-[#2A2E1E]/75 hover:bg-[#353B26]/90 border border-[#9C8254]/35 hover:border-[#C39A62] transition flex items-center justify-between gap-2 group"
//                 >
//                   <button
//                     type="button"
//                     onClick={() => handleDayClick(item)}
//                     className="flex-1 text-left flex items-center gap-3.5 cursor-pointer"
//                   >
//                     <span className="px-2.5 py-1.5 rounded-md bg-[#3F5635] group-hover:bg-[#B87A4B] text-[#FAF6EE] text-xs font-serif font-semibold tracking-wider shrink-0 transition">
//                       Day {item.day}
//                     </span>
//                     <div>
//                       <h2 className="font-serif text-sm sm:text-base text-[#EFE6D2] font-medium">
//                         {item.title}
//                       </h2>
//                       <p className="text-[11px] sm:text-xs text-[#C7BC9E]">
//                         {item.subtitle}
//                       </p>
//                     </div>
//                   </button>

//                   <div className="flex items-center gap-2 shrink-0">
//                     <div className="relative group/dl">
//                       <button
//                         type="button"
//                         onClick={(e) => handleDownloadDaySheet(e, item.day)}
//                         disabled={downloadingDay === item.day}
//                         aria-label={`Download Day ${item.day} questions for printing`}
//                         className="px-2.5 py-1.5 rounded-md bg-[#F6EFE2]/95 hover:bg-[#DFD1B7] text-[#232618] border border-[#9C8254]/60 text-[11px] font-semibold flex items-center gap-1 transition cursor-pointer disabled:opacity-60"
//                       >
//                         <svg
//                           className="w-3.5 h-3.5"
//                           viewBox="0 0 24 24"
//                           fill="none"
//                           stroke="currentColor"
//                           strokeWidth="2"
//                         >
//                           <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
//                         </svg>
//                         <span>{downloadingDay === item.day ? "..." : "Download"}</span>
//                       </button>

//                       <div className="pointer-events-none opacity-0 group-hover/dl:opacity-100 transition-opacity duration-150 absolute right-0 bottom-full mb-2 w-60 p-2.5 rounded-lg bg-[#161810] text-[#F6EFE2] border border-[#C39A62]/70 shadow-xl text-[11px] leading-snug z-30">
//                         If you want to write on paper, download and print this day&apos;s questions.
//                       </div>
//                     </div>

//                     <button
//                       type="button"
//                       onClick={() => handleDayClick(item)}
//                       className="text-[#C39A62] text-sm font-medium group-hover:translate-x-1 transition cursor-pointer"
//                     >
//                       →
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="relative z-20 mt-6 flex justify-center">
//             <svg className="w-8 h-6 text-[#B88452]" viewBox="0 0 48 34" fill="none" stroke="currentColor" strokeWidth="1.3">
//               <path d="M24 4C20 11 20 19 24 26C28 19 28 11 24 4Z" />
//               <path d="M24 26C17 21 13 14 14 8C19 11 22 17 24 26Z" />
//               <path d="M24 26C31 21 35 14 34 8C29 11 26 17 24 26Z" />
//               <path d="M24 26C14 25 8 21 6 16C12 16 18 20 24 26Z" />
//               <path d="M24 26C34 25 40 21 42 16C36 16 30 20 24 26Z" />
//             </svg>
//           </div>
//         </div>

//         {/* RIGHT PANEL: Warm Cream Parchment Spread */}
//         <div className="relative flex flex-col justify-between px-6 py-10 sm:px-12 sm:py-12 text-center bg-[radial-gradient(circle_at_top_left,#F6EFE2_0%,#EDE3D0_58%,#DFD1B7_100%)] text-[#4A4133] overflow-hidden">
//           <div className="pointer-events-none select-none absolute inset-0 bg-[radial-gradient(circle_at_24%_22%,rgba(139,123,97,0.12),transparent_42%),radial-gradient(circle_at_85%_18%,rgba(182,136,88,0.08),transparent_42%)] z-0" />
//           <div className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#6B5B45]/25 to-transparent z-10" />

//           <svg
//             className="pointer-events-none select-none hidden sm:block absolute bottom-2 right-2 w-32 h-64 text-[#8B7B61]/45 z-0"
//             viewBox="0 0 130 260"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="1.05"
//           >
//             <path d="M104 254 C88 188, 70 116, 36 28" />
//             <path d="M80 180 C60 176, 50 163, 61 156 C71 160, 76 170, 80 180 Z" />
//             <path d="M84 164 C104 160, 113 146, 102 139 C92 143, 88 153, 84 164 Z" />
//             <path d="M60 116 C40 112, 31 99, 42 92 C52 96, 56 106, 60 116 Z" />
//             <path d="M64 100 C84 96, 93 82, 82 75 C72 79, 68 89, 64 100 Z" />
//             <path d="M44 56 C28 53, 21 42, 30 36 C38 40, 41 48, 44 56 Z" />
//           </svg>

//           <div className="relative z-20 pt-2">
//             <div className="flex justify-center">
//               <AahaarVidhiLogo className="h-8 sm:h-10 w-auto" />
//             </div>

//             <p className="mt-1.5 text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-[#5C5343] font-medium">
//               FOOD. WISDOM. TRANSFORMATION.
//             </p>

//             <div className="flex items-center justify-center gap-3 my-4">
//               <span className="h-px w-16 sm:w-24 bg-[#A7967A]/60" />
//               <svg className="w-4 h-4 text-[#B68858]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35">
//                 <path d="M12 5c-2.2 3.2-2.2 6.8 0 10 2.2-3.2 2.2-6.8 0-10z" />
//                 <path d="M12 15c-3.8-1.4-6.6-.4-7.6 1.8 2.8 1.4 5.6.9 7.6-1.8zM12 15c3.8-1.4 6.6-.4 7.6 1.8-2.8 1.4-5.6.9-7.6-1.8z" />
//               </svg>
//               <span className="h-px w-16 sm:w-24 bg-[#A7967A]/60" />
//             </div>
//           </div>

//           <div className="relative z-20 my-auto space-y-6">
//             <div className="font-serif italic text-base sm:text-lg leading-relaxed text-[#4C4234]">
//               <p>This program is experiential.</p>
//               <p className="mt-1">Write honestly.</p>
//               <p>Observe carefully.</p>
//               <p>Think deeply.</p>
//             </div>

//             <div className="flex items-center justify-center gap-2">
//               <span className="h-px w-14 sm:w-20 bg-[#A7967A]/60" />
//               <span className="w-1.5 h-1.5 rounded-full bg-[#B68858]" />
//               <span className="h-px w-14 sm:w-20 bg-[#A7967A]/60" />
//             </div>

//             <div className="max-w-sm mx-auto">
//               <p className="font-serif text-xl text-[#B68858] leading-none mb-2">“</p>
//               <p className="font-serif italic text-base sm:text-lg leading-relaxed text-[#4C4234]">
//                 Good cooking satisfies hunger.
//                 <br />
//                 Intelligent cooking supports life.
//               </p>
//               <p className="font-serif text-xl text-[#B68858] leading-none mt-2">”</p>
//               <p className="font-serif italic text-xs sm:text-sm text-[#5E5242] mt-2">
//                 — Dr. Sandeep Shah
//               </p>
//             </div>
//           </div>

//           <div className="relative z-20 pt-6 flex justify-center">
//             <svg className="w-8 h-6 text-[#B88452]" viewBox="0 0 48 34" fill="none" stroke="currentColor" strokeWidth="1.3">
//               <path d="M24 4C20 11 20 19 24 26C28 19 28 11 24 4Z" />
//               <path d="M24 26C17 21 13 14 14 8C19 11 22 17 24 26Z" />
//               <path d="M24 26C31 21 35 14 34 8C29 11 26 17 24 26Z" />
//               <path d="M24 26C14 25 8 21 6 16C12 16 18 20 24 26Z" />
//               <path d="M24 26C34 25 40 21 42 16C36 16 30 20 24 26Z" />
//             </svg>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



















import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import AahaarVidhiLogo from "../components/AahaarVidhiLogo";

const DAY_SCHEDULE = [
  {
    day: 1,
    badge: "Day 1",
    unlockDate: "2026-12-08",
    unlockLabel: "8/12/26",
    title: "Concept of Aahaar & Agni Awareness",
    subtitle: "Daily Reflection & Self-Observation",
    ready: true,
  },
  {
    day: 2,
    badge: "Day 2",
    unlockDate: "2026-12-09",
    unlockLabel: "9/12/26",
    title: "Understanding Individual Nature & Food Response",
    subtitle: "Natural tendencies, signals & adaptation",
    ready: true,
  },
  {
    day: 3,
    badge: "Day 3",
    unlockDate: "2026-12-10",
    unlockLabel: "10/12/26",
    title: "Shad Rasa (Six Tastes)",
    subtitle: "The Language of Rasa – Understanding Taste & Creating Balance",
    ready: true,
  },
  {
    day: 4,
    badge: "Day 4",
    unlockDate: "2026-12-11",
    unlockLabel: "11/12/26",
    title: "Building Intelligent Meals",
    subtitle: "Meal balance, habits, combinations & personal philosophy",
    ready: true,
  },
  {
    day: 5,
    badge: "Day 5&6",
    unlockDate: "2026-12-12",
    unlockLabel: "12/12/26",
    title: "Integration, Rituals & Sustainable Living",
    subtitle: "Key takeaways, personal Aahaar Vidhi & gratitude",
    ready: true,
  },
];

function getTodayIstIso() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export default function InnerCoverIndex() {
  const navigate = useNavigate();
  const pageTopRef = useRef(null);
  const user = JSON.parse(localStorage.getItem("av_user") || "{}");
  const [notice, setNotice] = useState("");
  const [downloadingDay, setDownloadingDay] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    pageTopRef.current?.scrollIntoView({ behavior: "instant", block: "start" });
  }, []);

  const todayIst = getTodayIstIso();
  const isUnlocked = (item) => todayIst >= item.unlockDate;

  const handleDayClick = (item) => {
    setNotice("");
    if (!isUnlocked(item)) {
      setNotice(`${item.badge} opens on ${item.unlockLabel}.`);
      return;
    }
    if (item.ready) {
      navigate(`/day/${item.day}`);
    } else {
      setNotice(`${item.badge} (${item.title}) will unlock once its spread is added.`);
    }
  };

  const handleDownloadDaySheet = async (e, item) => {
    e.stopPropagation();
    setNotice("");
    if (!isUnlocked(item)) {
      setNotice(`${item.badge} download opens on ${item.unlockLabel}.`);
      return;
    }

    setDownloadingDay(item.day);
    try {
      const res = await api.get(`/workbook/day/${item.day}/sheet-download`, {
        params: { format: "txt" },
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `aahaar_vidhi_day_${item.day}_questions.txt`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setNotice(err.response?.data?.detail || "Unable to download day sheet right now.");
    } finally {
      setDownloadingDay(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("av_token");
    localStorage.removeItem("av_user");
    localStorage.removeItem("av_show_cover");
    navigate("/login", { replace: true });
  };

  return (
    <section
      ref={pageTopRef}
      className="min-h-screen w-full bg-[#191A12] flex items-center justify-center p-2 sm:p-5"
    >
      <div className="relative w-full max-w-6xl rounded-md shadow-2xl border border-[#4E4535]/70 overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        {/* LEFT PANEL: Dark Olive Botanical Canvas with Journey Index */}
        <div className="relative flex flex-col justify-between px-4 py-8 sm:px-11 sm:py-11 bg-[radial-gradient(ellipse_at_60%_24%,#333725_0%,#232618_54%,#161810_100%)] text-[#E8DEC8] overflow-hidden">
          <div className="pointer-events-none select-none absolute inset-0 bg-[radial-gradient(circle_at_22%_82%,rgba(195,154,98,0.08),transparent_48%),radial-gradient(circle_at_80%_78%,rgba(93,140,72,0.09),transparent_45%)] z-0" />

          <svg
            className="pointer-events-none select-none hidden sm:block absolute top-4 left-2 w-40 h-80 text-[#B79862]/30 z-0"
            viewBox="0 0 160 340"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.05"
          >
            <path d="M54 330 C58 245, 42 150, 48 24" />
            <path d="M48 272 C25 267, 15 248, 30 239 C41 244, 45 258, 48 272 Z" />
            <path d="M50 252 C74 247, 85 228, 70 219 C57 224, 53 238, 50 252 Z" />
            <path d="M46 198 C23 193, 14 174, 28 165 C40 170, 44 184, 46 198 Z" />
            <path d="M47 178 C71 173, 82 154, 67 145 C54 150, 50 164, 47 178 Z" />
            <path d="M46 122 C25 117, 17 100, 30 92 C41 96, 45 109, 46 122 Z" />
            <path d="M47 102 C67 97, 77 80, 64 72 C53 76, 49 89, 47 102 Z" />
          </svg>

          <div className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-9 bg-gradient-to-l from-black/50 via-black/15 to-transparent z-10" />

          <div className="relative z-20">
            <div className="flex items-center justify-between text-[11px] text-[#C7BC9E] mb-4">
              <span>{user.full_name || "Participant"}</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate("/how-to-use")}
                  className="underline hover:text-[#EFE6D2] cursor-pointer"
                >
                  ← Guide
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="underline hover:text-[#EFE6D2] cursor-pointer"
                >
                  Logout
                </button>
              </div>
            </div>

            <div className="text-center mb-5">
              <p className="text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#B99C68] font-medium">
                WORKBOOK VOLUME 01
              </p>
              <h1 className="font-serif text-2xl sm:text-3xl tracking-[0.12em] text-[#EFE6D2] font-normal mt-1">
                JOURNEY INDEX
              </h1>
              <div className="flex items-center justify-center gap-3 my-3">
                <span className="h-px w-14 sm:w-20 bg-[#9C8254]/55" />
                <svg className="w-4 h-4 text-[#B99C68]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35">
                  <path d="M12 4c-2.5 3.5-2.5 7 0 10 2.5-3 2.5-6.5 0-10z" />
                  <path d="M12 14c-4-1.5-7-0.5-8 2 3 1.5 6 1 8-2zM12 14c4-1.5 7-0.5 8 2-3 1.5-6 1-8-2z" />
                </svg>
                <span className="h-px w-14 sm:w-20 bg-[#9C8254]/55" />
              </div>
            </div>

            {notice && (
              <div className="mb-4 p-3 rounded-lg bg-[#2E3421]/90 border border-[#B99C68]/50 text-xs text-[#EFE6D2] text-center">
                {notice}
              </div>
            )}

            <div className="space-y-2.5">
              {DAY_SCHEDULE.map((item) => {
                const unlocked = isUnlocked(item);
                return (
                  <div
                    key={item.day}
                    className={`w-full px-3.5 py-3 sm:px-4 rounded-lg border transition flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 group ${
                      unlocked
                        ? "bg-[#2A2E1E]/75 hover:bg-[#353B26]/90 border-[#9C8254]/35 hover:border-[#C39A62]"
                        : "bg-[#222518]/65 border-[#9C8254]/20 opacity-75"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleDayClick(item)}
                      className="flex-1 text-left flex items-start sm:items-center gap-3 cursor-pointer min-w-0"
                    >
                      <span
                        className={`px-2.5 py-1.5 rounded-md text-xs font-serif font-semibold tracking-wider whitespace-nowrap shrink-0 transition ${
                          unlocked
                            ? "bg-[#3F5635] group-hover:bg-[#B87A4B] text-[#FAF6EE]"
                            : "bg-[#333725] text-[#C7BC9E]"
                        }`}
                      >
                        {item.badge}
                      </span>
                      <div className="min-w-0">
                        <h2 className="font-serif text-sm sm:text-base text-[#EFE6D2] font-medium leading-snug">
                          {item.title}
                        </h2>
                        <p className="text-[11px] sm:text-xs text-[#C7BC9E] mt-0.5">
                          {unlocked
                            ? item.subtitle
                            : `${item.subtitle} • Starts ${item.unlockLabel}`}
                        </p>
                      </div>
                    </button>

                    <div className="flex items-center justify-end gap-1.5 shrink-0 pl-0 sm:pl-1">
                      <button
                        type="button"
                        onClick={() => handleDayClick(item)}
                        disabled={!unlocked}
                        aria-label={`Open ${item.badge} sections`}
                        className={`px-2.5 py-1.5 rounded-md border text-[11px] font-semibold whitespace-nowrap transition ${
                          unlocked
                            ? "bg-[#3F5635] hover:bg-[#B87A4B] text-[#FAF6EE] border-[#9C8254]/60 cursor-pointer"
                            : "bg-[#2A2E1E]/70 text-[#9E947A] border-[#9C8254]/25 cursor-not-allowed"
                        }`}
                      >
                        {unlocked ? "Open →" : "🔒"}
                      </button>

                      <div className="relative group/dl">
                        <button
                          type="button"
                          onClick={(e) => handleDownloadDaySheet(e, item)}
                          disabled={!unlocked || downloadingDay === item.day}
                          aria-label={`Download ${item.badge} questions for printing`}
                          className={`px-2.5 py-1.5 rounded-md border text-[11px] font-semibold whitespace-nowrap flex items-center gap-1 transition ${
                            unlocked
                              ? "bg-[#F6EFE2]/95 hover:bg-[#DFD1B7] text-[#232618] border-[#9C8254]/60 cursor-pointer disabled:opacity-60"
                              : "bg-[#2A2E1E]/70 text-[#9E947A] border-[#9C8254]/25 cursor-not-allowed"
                          }`}
                        >
                          <svg
                            className="w-3.5 h-3.5 shrink-0"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
                          </svg>
                          <span>
                            {!unlocked
                              ? item.unlockLabel
                              : downloadingDay === item.day
                              ? "..."
                              : "Download"}
                          </span>
                        </button>

                        <div className="pointer-events-none opacity-0 group-hover/dl:opacity-100 transition-opacity duration-150 absolute right-0 bottom-full mb-2 w-60 p-2.5 rounded-lg bg-[#161810] text-[#F6EFE2] border border-[#C39A62]/70 shadow-xl text-[11px] leading-snug z-30">
                          {unlocked
                            ? "If you want to write on paper, download and print this day's questions."
                            : `Opens on ${item.unlockLabel}.`}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative z-20 mt-6 flex justify-center">
            <svg className="w-8 h-6 text-[#B88452]" viewBox="0 0 48 34" fill="none" stroke="currentColor" strokeWidth="1.3">
              <path d="M24 4C20 11 20 19 24 26C28 19 28 11 24 4Z" />
              <path d="M24 26C17 21 13 14 14 8C19 11 22 17 24 26Z" />
              <path d="M24 26C31 21 35 14 34 8C29 11 26 17 24 26Z" />
              <path d="M24 26C14 25 8 21 6 16C12 16 18 20 24 26Z" />
              <path d="M24 26C34 25 40 21 42 16C36 16 30 20 24 26Z" />
            </svg>
          </div>
        </div>

        {/* RIGHT PANEL: Warm Cream Parchment Spread */}
        <div className="relative flex flex-col justify-between px-6 py-10 sm:px-12 sm:py-12 text-center bg-[radial-gradient(circle_at_top_left,#F6EFE2_0%,#EDE3D0_58%,#DFD1B7_100%)] text-[#4A4133] overflow-hidden">
          <div className="pointer-events-none select-none absolute inset-0 bg-[radial-gradient(circle_at_24%_22%,rgba(139,123,97,0.12),transparent_42%),radial-gradient(circle_at_85%_18%,rgba(182,136,88,0.08),transparent_42%)] z-0" />
          <div className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#6B5B45]/25 to-transparent z-10" />

          <svg
            className="pointer-events-none select-none hidden sm:block absolute bottom-2 right-2 w-32 h-64 text-[#8B7B61]/45 z-0"
            viewBox="0 0 130 260"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.05"
          >
            <path d="M104 254 C88 188, 70 116, 36 28" />
            <path d="M80 180 C60 176, 50 163, 61 156 C71 160, 76 170, 80 180 Z" />
            <path d="M84 164 C104 160, 113 146, 102 139 C92 143, 88 153, 84 164 Z" />
            <path d="M60 116 C40 112, 31 99, 42 92 C52 96, 56 106, 60 116 Z" />
            <path d="M64 100 C84 96, 93 82, 82 75 C72 79, 68 89, 64 100 Z" />
            <path d="M44 56 C28 53, 21 42, 30 36 C38 40, 41 48, 44 56 Z" />
          </svg>

          <div className="relative z-20 pt-2">
            <div className="flex justify-center">
              <AahaarVidhiLogo className="h-8 sm:h-10 w-auto" />
            </div>

            <p className="mt-1.5 text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-[#5C5343] font-medium">
              FOOD. WISDOM. TRANSFORMATION.
            </p>

            <div className="flex items-center justify-center gap-3 my-4">
              <span className="h-px w-16 sm:w-24 bg-[#A7967A]/60" />
              <svg className="w-4 h-4 text-[#B68858]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35">
                <path d="M12 5c-2.2 3.2-2.2 6.8 0 10 2.2-3.2 2.2-6.8 0-10z" />
                <path d="M12 15c-3.8-1.4-6.6-.4-7.6 1.8 2.8 1.4 5.6.9 7.6-1.8zM12 15c3.8-1.4 6.6-.4 7.6 1.8-2.8 1.4-5.6.9-7.6-1.8z" />
              </svg>
              <span className="h-px w-16 sm:w-24 bg-[#A7967A]/60" />
            </div>
          </div>

          <div className="relative z-20 my-auto space-y-6">
            <div className="font-serif italic text-base sm:text-lg leading-relaxed text-[#4C4234]">
              <p>This program is experiential.</p>
              <p className="mt-1">Write honestly.</p>
              <p>Observe carefully.</p>
              <p>Think deeply.</p>
            </div>

            <div className="flex items-center justify-center gap-2">
              <span className="h-px w-14 sm:w-20 bg-[#A7967A]/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#B68858]" />
              <span className="h-px w-14 sm:w-20 bg-[#A7967A]/60" />
            </div>

            <div className="max-w-sm mx-auto">
              <p className="font-serif text-xl text-[#B68858] leading-none mb-2">“</p>
              <p className="font-serif italic text-base sm:text-lg leading-relaxed text-[#4C4234]">
                Good cooking satisfies hunger.
                <br />
                Intelligent cooking supports life.
              </p>
              <p className="font-serif text-xl text-[#B68858] leading-none mt-2">”</p>
              <p className="font-serif italic text-xs sm:text-sm text-[#5E5242] mt-2">
                — Dr. Sandeep Shah
              </p>
            </div>
          </div>

          <div className="relative z-20 pt-6 flex justify-center">
            <svg className="w-8 h-6 text-[#B88452]" viewBox="0 0 48 34" fill="none" stroke="currentColor" strokeWidth="1.3">
              <path d="M24 4C20 11 20 19 24 26C28 19 28 11 24 4Z" />
              <path d="M24 26C17 21 13 14 14 8C19 11 22 17 24 26Z" />
              <path d="M24 26C31 21 35 14 34 8C29 11 26 17 24 26Z" />
              <path d="M24 26C14 25 8 21 6 16C12 16 18 20 24 26Z" />
              <path d="M24 26C34 25 40 21 42 16C36 16 30 20 24 26Z" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}