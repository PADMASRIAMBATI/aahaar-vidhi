import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import AahaarVidhiLogo from "../components/AahaarVidhiLogo";

export default function Login() {
  const [form, setForm] = useState({ identifier: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const pageTopRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    pageTopRef.current?.scrollIntoView({ behavior: "instant", block: "start" });
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const cleanId = form.identifier.trim();
      const payload = cleanId.includes("@")
        ? { email: cleanId, password: form.password }
        : { username: cleanId, password: form.password };

      const res = await api.post("/auth/login", payload);
      const role = res.data.role || res.data.user?.role || "user";
      const userObj = { ...(res.data.user || {}), role };

      localStorage.setItem("av_token", res.data.access_token);
      localStorage.setItem("av_user", JSON.stringify(userObj));

      if (role === "admin") {
        localStorage.removeItem("av_show_cover");
        navigate("/admin", { replace: true });
      } else {
        localStorage.setItem("av_show_cover", "true");
        navigate("/how-to-use");
      }
    } catch (err) {
      setError(err.response?.data?.detail || "Invalid credentials");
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
          <span className="text-xs uppercase tracking-widest text-[#8C4A27] font-semibold">
            Welcome Back
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C241E] mt-1">
            Sign In to Aahaar Vidhi
          </h1>
        </div>

        {error && (
          <p className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 p-3 rounded-lg">
            {error}
          </p>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#4A3B2C] mb-1">
              Email Address or Admin Username
            </label>
            <input
              type="text"
              required
              value={form.identifier}
              onChange={(e) => setForm({ ...form, identifier: e.target.value })}
              placeholder="you@example.com or admin"
              className="w-full px-3.5 py-2.5 bg-white border border-[#D5C7B2] rounded-xl focus:outline-none focus:border-[#8C4A27]"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-sm font-medium text-[#4A3B2C]">Password</label>
              <Link
                to="/forgot-password"
                className="text-xs font-semibold text-[#8C4A27] hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Enter your password"
              className="w-full px-3.5 py-2.5 bg-white border border-[#D5C7B2] rounded-xl focus:outline-none focus:border-[#8C4A27]"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#8C4A27] hover:bg-[#733B1D] text-white font-medium rounded-xl transition cursor-pointer disabled:opacity-60"
          >
            {loading ? "Signing In..." : "Log In"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-[#6E5B49]">
          New to Aahaar Vidhi?{" "}
          <Link to="/register" className="text-[#3D523A] font-semibold hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}