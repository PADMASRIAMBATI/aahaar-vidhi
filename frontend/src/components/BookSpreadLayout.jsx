import { useNavigate } from "react-router-dom";
import AahaarVidhiLogo from "./AahaarVidhiLogo";

export default function BookSpreadLayout({ leftContent, rightContent, pageLabel }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("av_token");
    localStorage.removeItem("av_user");
    localStorage.removeItem("av_show_cover");
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#EFE8DC] text-[#2C241E] py-4 px-3 sm:px-6 lg:px-10 flex flex-col justify-between">
      <header className="max-w-7xl w-full mx-auto flex items-center justify-between pb-3 border-b border-[#D5C7B2]">
        <div className="flex items-center gap-3">
          <AahaarVidhiLogo className="h-7 w-auto" />
          <span className="font-serif tracking-wide text-xs sm:text-sm font-semibold uppercase text-[#5C3A21] border-l border-[#C9B89E] pl-3">
            Workbook 1
          </span>
        </div>

        <div className="flex items-center gap-4">
          {pageLabel && (
            <span className="text-xs sm:text-sm font-medium text-[#7A6652]">
              {pageLabel}
            </span>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="text-xs px-3 py-1 rounded-lg border border-[#C9B89E] text-[#5C3A21] hover:bg-[#E5DAC7] transition cursor-pointer"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-7xl w-full mx-auto my-4 sm:my-6 bg-[#FAF6EE] rounded-2xl shadow-xl border border-[#DFD3C1] overflow-hidden grid grid-cols-1 lg:grid-cols-2 relative">
        <div className="hidden lg:block absolute inset-y-0 left-1/2 w-6 -ml-3 bg-gradient-to-r from-transparent via-[#D8CBB8]/40 to-transparent pointer-events-none" />

        <section className="p-6 sm:p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-[#E4D8C6] flex flex-col justify-between">
          {leftContent}
        </section>

        <section className="p-6 sm:p-8 lg:p-12 bg-[#F5EFE2] flex flex-col justify-between">
          {rightContent}
        </section>
      </main>

      <footer className="max-w-7xl w-full mx-auto text-center text-xs text-[#8A7763]">
        Aahaar Vidhi Mindful Nourishment Journal
      </footer>
    </div>
  );
}