import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import AahaarVidhiLogo from "../components/AahaarVidhiLogo";

export default function Register() {
  const navigate = useNavigate();
  const pageTopRef = useRef(null);
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    pageTopRef.current?.scrollIntoView({ behavior: "instant", block: "start" });
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/auth/register", {
        full_name: form.full_name,
        email: form.email,
        password: form.password,
      });

      if (res.data?.access_token) {
        localStorage.setItem("av_token", res.data.access_token);
        localStorage.setItem(
          "av_user",
          JSON.stringify(res.data.user || { full_name: form.full_name, email: form.email })
        );
        localStorage.setItem("av_show_cover", "true");
        navigate("/how-to-use");
      } else {
        navigate("/login");
      }
    } catch (err) {
      setError(err.response?.data?.detail || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      ref={pageTopRef}
      className="min-h-screen bg-[#EFE8DC] flex items-center justify-center p-4"
    >
      <div className="max-w-md w-full bg-[#FAF6EE] border border-[#DFD3C1] rounded-2xl shadow-lg p-6 sm:p-8">
        <div className="flex flex-col items-center text-center mb-6">
          <AahaarVidhiLogo className="h-9 w-auto mb-2" />
          <span className="text-xs uppercase tracking-widest text-[#324A2E] font-semibold">
            Create Account
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C241E] mt-1">
            Join Aahaar Vidhi
          </h1>
        </div>

        {error && (
          <p className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 p-3 rounded-lg">
            {error}
          </p>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#4A3B2C] mb-1">Full Name</label>
            <input
              type="text"
              required
              value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              placeholder="Your full name"
              className="w-full px-3.5 py-2.5 bg-white border border-[#D5C7B2] rounded-xl focus:outline-none focus:border-[#324A2E]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#4A3B2C] mb-1">Email Address</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 bg-white border border-[#D5C7B2] rounded-xl focus:outline-none focus:border-[#324A2E]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#4A3B2C] mb-1">Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="At least 6 characters"
              className="w-full px-3.5 py-2.5 bg-white border border-[#D5C7B2] rounded-xl focus:outline-none focus:border-[#324A2E]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#4A3B2C] mb-1">Confirm Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              placeholder="Re-enter password"
              className="w-full px-3.5 py-2.5 bg-white border border-[#D5C7B2] rounded-xl focus:outline-none focus:border-[#324A2E]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#324A2E] hover:bg-[#243721] text-white font-medium rounded-xl transition cursor-pointer disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-[#6E5B49]">
          Already have an account?{" "}
          <Link to="/login" className="text-[#8C4A27] font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}