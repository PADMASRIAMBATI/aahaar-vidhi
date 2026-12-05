import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import AahaarVidhiLogo from "../components/AahaarVidhiLogo";

const DAY_OPTIONS = [
  { value: "all", label: "All Days (Days 1–5)" },
  { value: "1", label: "Day 1 – Concept of Aahaar & Agni Awareness" },
  { value: "2", label: "Day 2 – Individual Nature & Food Response" },
  { value: "3", label: "Day 3 – Shad Rasa (Six Tastes)" },
  { value: "4", label: "Day 4 – Samyoga & Compatibility" },
  { value: "5", label: "Day 5 – Ahara Vidhi Vidhana" },
];

const DEFAULT_DAY_STATS = [
  { day: 1, title: "Concept of Aahaar & Agni Awareness", total_questions: 11, completed_users: 0, in_progress_users: 0, not_started_users: 0, total_users: 0, completion_rate: 0 },
  { day: 2, title: "Understanding Individual Nature & Food Response", total_questions: 11, completed_users: 0, in_progress_users: 0, not_started_users: 0, total_users: 0, completion_rate: 0 },
  { day: 3, title: "Shad Rasa (Six Tastes)", total_questions: 12, completed_users: 0, in_progress_users: 0, not_started_users: 0, total_users: 0, completion_rate: 0 },
  { day: 4, title: "Samyoga & Compatibility", total_questions: 14, completed_users: 0, in_progress_users: 0, not_started_users: 0, total_users: 0, completion_rate: 0 },
  { day: 5, title: "Ahara Vidhi Vidhana", total_questions: 13, completed_users: 0, in_progress_users: 0, not_started_users: 0, total_users: 0, completion_rate: 0 },
];

function DayCompletionChart({ dayStats, totalUsers, selectedDay, onSelectDay }) {
  const [hoveredDay, setHoveredDay] = useState(null);

  const svgWidth = 760;
  const svgHeight = 290;
  const padLeft = 48;
  const padRight = 24;
  const padTop = 26;
  const padBottom = 56;
  const plotW = svgWidth - padLeft - padRight;
  const plotH = svgHeight - padTop - padBottom;

  const yMax = Math.max(totalUsers, ...dayStats.map((d) => Number(d.completed_users || 0)), 1);
  const yTicks = Array.from(new Set([0, Math.ceil(yMax / 2), yMax])).sort((a, b) => a - b);

  const slotW = plotW / Math.max(dayStats.length, 1);
  const barW = Math.min(54, Math.max(26, slotW * 0.44));

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5 text-[#232618] font-medium">
            <span className="w-3 h-3 rounded-xs bg-[#2F482B] inline-block" />
            Completed Users
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#232618] font-medium">
            <span className="w-3 h-3 rounded-xs bg-[#B87A4B] inline-block" />
            Selected Day
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#333725]">
            <span className="w-3 h-3 rounded-xs bg-[#DFD1B7] border border-[#333725]/30 inline-block" />
            Total Enrolled ({totalUsers})
          </span>
        </div>

        <span className="text-[11px] text-[#333725]">
          Hover or click any bar to filter by day
        </span>
      </div>

      <div className="w-full overflow-x-auto rounded-xl bg-[#F6EFE2] border border-[#333725]/25 p-3">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full min-w-[540px] h-auto select-none"
          role="img"
          aria-label="Day-wise learner completion bar chart"
        >
          {/* Horizontal grid lines & Y axis labels */}
          {yTicks.map((tick) => {
            const y = padTop + plotH - (tick / yMax) * plotH;
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={svgWidth - padRight}
                  y2={y}
                  stroke="#333725"
                  strokeOpacity={tick === 0 ? "0.4" : "0.14"}
                  strokeDasharray={tick === 0 ? undefined : "4 4"}
                />
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  fontSize="11"
                  fill="#333725"
                  fontWeight="600"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Day bars */}
          {dayStats.map((stat, idx) => {
            const completed = Number(stat.completed_users || 0);
            const inProgress = Number(stat.in_progress_users || 0);
            const notStarted =
              stat.not_started_users !== undefined
                ? Number(stat.not_started_users)
                : Math.max(0, totalUsers - completed - inProgress);
            const rate =
              typeof stat.completion_rate === "number"
                ? stat.completion_rate
                : totalUsers > 0
                ? Number(((completed / totalUsers) * 100).toFixed(1))
                : 0;

            const centerX = padLeft + slotW * idx + slotW / 2;
            const barX = centerX - barW / 2;
            const bgBarH = (totalUsers / yMax) * plotH;
            const bgBarY = padTop + plotH - bgBarH;
            const compBarH = (completed / yMax) * plotH;
            const compBarY = padTop + plotH - compBarH;

            const isSelected = String(selectedDay) === String(stat.day);
            const isHovered = hoveredDay === stat.day;
            const fillColor = isSelected ? "#B87A4B" : isHovered ? "#232618" : "#2F482B";

            return (
              <g
                key={stat.day}
                onMouseEnter={() => setHoveredDay(stat.day)}
                onMouseLeave={() => setHoveredDay(null)}
                onClick={() =>
                  onSelectDay((prev) =>
                    String(prev) === String(stat.day) ? "all" : String(stat.day)
                  )
                }
                className="cursor-pointer"
              >
                {/* Invisible full-slot hit area */}
                <rect
                  x={padLeft + slotW * idx}
                  y={padTop - 8}
                  width={slotW}
                  height={plotH + padBottom}
                  fill="transparent"
                />

                {/* Total capacity track */}
                {totalUsers > 0 && (
                  <rect
                    x={barX}
                    y={bgBarY}
                    width={barW}
                    height={Math.max(0, bgBarH)}
                    rx="6"
                    fill="#EDE3D0"
                    stroke="#333725"
                    strokeOpacity="0.22"
                  />
                )}

                {/* Completed bar */}
                <rect
                  x={barX}
                  y={compBarY}
                  width={barW}
                  height={Math.max(completed > 0 ? 4 : 0, compBarH)}
                  rx="6"
                  fill={fillColor}
                />

                {/* Value & percentage callout above bar */}
                <text
                  x={centerX}
                  y={Math.max(padTop - 6, compBarY - 8)}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="700"
                  fill="#232618"
                >
                  {completed}/{totalUsers} ({rate}%)
                </text>

                {/* X-axis Day label */}
                <text
                  x={centerX}
                  y={padTop + plotH + 20}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill={isSelected ? "#8C4A27" : "#232618"}
                >
                  Day {stat.day}
                </text>

                {/* Question count & status breakdown */}
                <text
                  x={centerX}
                  y={padTop + plotH + 36}
                  textAnchor="middle"
                  fontSize="10"
                  fill="#333725"
                >
                  {stat.total_questions} Qs
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive mini progress bars per day */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
        {dayStats.map((stat) => {
          const completed = Number(stat.completed_users || 0);
          const rate =
            typeof stat.completion_rate === "number"
              ? stat.completion_rate
              : totalUsers > 0
              ? Number(((completed / totalUsers) * 100).toFixed(1))
              : 0;
          const isSelected = String(selectedDay) === String(stat.day);

          return (
            <button
              key={stat.day}
              type="button"
              onClick={() =>
                onSelectDay((prev) =>
                  String(prev) === String(stat.day) ? "all" : String(stat.day)
                )
              }
              className={`p-3 rounded-lg border text-left transition cursor-pointer ${
                isSelected
                  ? "bg-[#232618] text-[#F6EFE2] border-[#232618]"
                  : "bg-[#EDE3D0]/75 hover:bg-[#EDE3D0] text-[#232618] border-[#333725]/25"
              }`}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span>Day {stat.day}</span>
                <span>{rate}%</span>
              </div>
              <p
                className={`text-[11px] truncate mt-0.5 ${
                  isSelected ? "text-[#DFD1B7]" : "text-[#333725]"
                }`}
                title={stat.title}
              >
                {stat.title}
              </p>
              <div className="w-full h-2 rounded-full bg-black/15 overflow-hidden mt-2">
                <div
                  className={`h-full transition-all duration-300 ${
                    isSelected ? "bg-[#DFD1B7]" : "bg-[#2F482B]"
                  }`}
                  style={{ width: `${Math.min(100, Math.max(0, rate))}%` }}
                />
              </div>
              <div
                className={`flex items-center justify-between text-[10px] mt-1.5 ${
                  isSelected ? "text-[#DFD1B7]/90" : "text-[#333725]/85"
                }`}
              >
                <span>Done: {completed}</span>
                
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [totalUsers, setTotalUsers] = useState(0);
  const [users, setUsers] = useState([]);
  const [dayStats, setDayStats] = useState(DEFAULT_DAY_STATS);
  const [selectedUserEmail, setSelectedUserEmail] = useState("");
  const [selectedDay, setSelectedDay] = useState("all");
  const [loading, setLoading] = useState(true);
  const [downloadingKey, setDownloadingKey] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAdminData = async () => {
      setLoading(true);
      setError("");
      try {
        const usersRes = await api.get("/admin/users");
        const count = usersRes.data?.total_users || 0;
        const fetchedUsers = usersRes.data?.users || [];
        setTotalUsers(count);
        setUsers(fetchedUsers);

        if (Array.isArray(usersRes.data?.day_stats) && usersRes.data.day_stats.length > 0) {
          setDayStats(usersRes.data.day_stats);
        } else {
          setDayStats(
            DEFAULT_DAY_STATS.map((item) => {
              const completed = fetchedUsers.filter(
                (u) => Array.isArray(u.days_completed) && u.days_completed.includes(item.day)
              ).length;
              return {
                ...item,
                completed_users: completed,
                not_started_users: Math.max(0, count - completed),
                total_users: count,
                completion_rate: count > 0 ? Number(((completed / count) * 100).toFixed(1)) : 0,
              };
            })
          );
        }
      } catch (err) {
        setError(
          err.response?.data?.detail || "Failed to load admin data. Please log in again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, []);

  const handleDownload = async (dayParam = selectedDay, userEmailParam = selectedUserEmail) => {
    const key = `xlsx-${dayParam}-${userEmailParam || "all"}`;
    setDownloadingKey(key);
    setError("");
    try {
      const res = await api.get("/admin/export", {
        params: {
          format: "xlsx",
          day: dayParam,
          ...(userEmailParam ? { user_email: userEmailParam } : {}),
        },
        responseType: "blob",
      });

      const dayLabel = dayParam === "all" ? "all_days" : `day_${dayParam}`;
      const userSlug = userEmailParam
        ? `_${userEmailParam.replace("@", "_at_").replace(/\./g, "_")}`
        : "";
      const filename = `aahaar_vidhi_admin_${dayLabel}${userSlug}.xlsx`;

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError(err.response?.data?.detail || "Download failed. Please try again.");
    } finally {
      setDownloadingKey("");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("av_token");
    localStorage.removeItem("av_user");
    localStorage.removeItem("av_show_cover");
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#161810] text-[#232618] p-3 sm:p-6">
      <div className="max-w-7xl mx-auto rounded-2xl bg-[#F6EFE2] border border-[#333725]/50 shadow-2xl overflow-hidden">
        {/* Top Header */}
        <header className="bg-[#232618] text-[#F6EFE2] px-6 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="px-2.5 py-1 rounded-lg bg-[#F6EFE2]">
              <AahaarVidhiLogo className="h-7 w-auto" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#DFD1B7]">
                Admin Control Panel
              </p>
              <h1 className="font-serif text-xl sm:text-2xl font-semibold">
                Aahaar Vidhi • Learner Responses &amp; Exports
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="px-4 py-2 rounded-xl border border-[#DFD1B7]/45 text-xs uppercase tracking-wider text-[#F6EFE2] hover:bg-[#333725] transition cursor-pointer"
          >
            Logout
          </button>
        </header>

        <div className="p-6 sm:p-8 space-y-6">
          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800">
              {error}
            </div>
          )}

          {/* Summary & Bulk Export Bar */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Total Users Card */}
            <div className="p-5 rounded-xl bg-[#EDE3D0] border border-[#333725]/30 flex flex-col justify-between">
              <span className="text-xs uppercase tracking-[0.2em] text-[#333725] font-semibold">
                Total Registered Users
              </span>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="font-serif text-4xl font-bold text-[#232618]">
                  {totalUsers}
                </span>
                <span className="text-xs text-[#333725]">
                  {totalUsers === 1 ? "learner enrolled" : "learners enrolled"}
                </span>
              </div>
            </div>

            {/* Filter Controls */}
            <div className="p-5 rounded-xl bg-[#EDE3D0] border border-[#333725]/30 space-y-3">
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#333725] mb-1">
                  Filter by User
                </label>
                <select
                  value={selectedUserEmail}
                  onChange={(e) => setSelectedUserEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#F6EFE2] border border-[#333725]/40 text-xs sm:text-sm text-[#232618] focus:outline-none"
                >
                  <option value="">All Users ({totalUsers})</option>
                  {users.map((u) => (
                    <option key={u.email} value={u.email}>
                      {u.full_name} ({u.email})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#333725] mb-1">
                  Filter by Day
                </label>
                <select
                  value={selectedDay}
                  onChange={(e) => setSelectedDay(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#F6EFE2] border border-[#333725]/40 text-xs sm:text-sm text-[#232618] focus:outline-none"
                >
                  {DAY_OPTIONS.map((d) => (
                    <option key={d.value} value={d.value}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Export Button */}
            <div className="p-5 rounded-xl bg-[#EDE3D0] border border-[#333725]/30 flex flex-col justify-between space-y-3">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#333725] font-semibold">
                  Download Filtered Responses (With Questions)
                </span>
                <p className="text-xs text-[#333725] mt-1">
                  Scope:{" "}
                  <strong>
                    {selectedUserEmail
                      ? users.find((u) => u.email === selectedUserEmail)?.full_name ||
                        selectedUserEmail
                      : "All Users"}
                  </strong>{" "}
                  - <strong>{selectedDay === "all" ? "All Days" : `Day ${selectedDay}`}</strong>
                </p>
              </div>

              <button
                type="button"
                disabled={!!downloadingKey}
                onClick={() => handleDownload()}
                className="w-full py-2.5 px-3 rounded-xl bg-[#2F482B] hover:bg-[#22351F] text-[#F6EFE2] text-xs font-semibold uppercase tracking-wider transition cursor-pointer disabled:opacity-60"
              >
                {downloadingKey.startsWith("xlsx-") ? "Downloading..." : "Download .XLSX"}
              </button>
            </div>
          </div>

          {/* Registered Users Directory Table */}
          <div className="rounded-xl border border-[#333725]/35 bg-[#FAF6EE] overflow-hidden">
            <div className="px-5 py-3.5 bg-[#EDE3D0] border-b border-[#333725]/25 flex items-center justify-between">
              <h2 className="font-serif text-lg font-semibold text-[#232618]">
                Registered Users ({totalUsers})
              </h2>
              <span className="text-xs text-[#333725]">
                Click any user to select or download their answers
              </span>
            </div>

            {loading ? (
              <p className="p-6 text-sm text-[#333725]">Loading users...</p>
            ) : users.length === 0 ? (
              <p className="p-6 text-sm text-[#333725]">No registered users found yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[#333725]/25 bg-[#F6EFE2] text-[#232618]">
                      <th className="py-3 px-4 font-semibold">#</th>
                      <th className="py-3 px-4 font-semibold">Full Name</th>
                      <th className="py-3 px-4 font-semibold">Email</th>
                      <th className="py-3 px-4 font-semibold">Days Completed</th>
                      <th className="py-3 px-4 font-semibold text-right">Quick Download (All Days)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#333725]/15">
                    {users.map((u, idx) => (
                      <tr
                        key={u.email}
                        className={`hover:bg-[#EDE3D0]/55 transition ${
                          selectedUserEmail === u.email ? "bg-[#EDE3D0]/80" : ""
                        }`}
                      >
                        <td className="py-3 px-4">{idx + 1}</td>
                        <td className="py-3 px-4 font-medium text-[#232618]">
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedUserEmail(
                                selectedUserEmail === u.email ? "" : u.email
                              )
                            }
                            className="underline hover:text-[#8C4A27] cursor-pointer text-left"
                          >
                            {u.full_name}
                          </button>
                        </td>
                        <td className="py-3 px-4 text-[#333725]">{u.email}</td>
                        <td className="py-3 px-4">
                          {u.days_completed?.length
                            ? u.days_completed.map((d) => `Day ${d}`).join(", ")
                            : "None yet"}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleDownload("all", u.email)}
                            className="px-3 py-1 rounded-lg bg-[#2F482B] text-[#F6EFE2] text-[11px] font-medium hover:bg-[#22351F] cursor-pointer"
                          >
                            .XLSX
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Day-Wise Completion Statistics Visualization (Bottom) */}
          <div className="rounded-xl border border-[#333725]/35 bg-[#FAF6EE] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#333725] font-semibold">
                  Day-Wise Completion Statistics
                </span>
                <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#232618]">
                  Learners Who Completed Each Day&apos;s Answers
                </h2>
              </div>
              {selectedDay !== "all" && (
                <button
                  type="button"
                  onClick={() => setSelectedDay("all")}
                  className="text-xs px-3 py-1 rounded-lg bg-[#EDE3D0] hover:bg-[#DFD1B7] border border-[#333725]/35 text-[#232618] font-medium transition cursor-pointer"
                >
                  Reset Day Filter (Show All Days)
                </button>
              )}
            </div>

            <DayCompletionChart
              dayStats={dayStats}
              totalUsers={totalUsers}
              selectedDay={selectedDay}
              onSelectDay={setSelectedDay}
            />
          </div>
        </div>
      </div>
    </div>
  );
}