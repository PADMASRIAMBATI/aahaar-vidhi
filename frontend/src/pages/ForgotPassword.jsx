import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import AahaarVidhiLogo from "../components/AahaarVidhiLogo";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const pageTopRef = useRef(null);

  const [form, setForm] = useState({
    email: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    pageTopRef.current?.scrollIntoView({ behavior: "instant", block: "start" });
  }, []);

  const handleOpenConfirm = (e) => {
    e.preventDefault();
    setError("");
    setNotice("");

    if (form.newPassword.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setConfirmOpen(true);
  };

  const handleConfirmedReset = async () => {
    setConfirmOpen(false);
    setError("");
    setNotice("");
    setLoading(true);

    try {
      const res = await api.post("/auth/forgot-password", {
        email: form.email.trim().toLowerCase(),
        new_password: form.newPassword,
        confirm_password: form.confirmPassword,
      });

      setNotice(
        res.data?.message ||
          "Password updated successfully. Redirecting to sign in..."
      );
      setTimeout(() => {
        navigate("/login", { replace: true });
      }, 1200);
    } catch (err) {
      setError(
        err.response?.data?.detail || "Failed to update password. Please try again."
      );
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
            Account Recovery
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C241E] mt-1">
            Forgot Password
          </h1>
          <p className="text-xs text-[#6E5B49] mt-1">
            Enter your email address and set your new password.
          </p>
        </div>

        {error && (
          <p className="mb-4 text-sm text-red-700 bg-red-50 border border-red-200 p-3 rounded-lg">
            {error}
          </p>
        )}

        {notice && (
          <p className="mb-4 text-sm text-[#243721] bg-[#EDF3EA] border border-[#324A2E]/30 p-3 rounded-lg">
            {notice}
          </p>
        )}

        <form onSubmit={handleOpenConfirm} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#4A3B2C] mb-1">
              Email Address
            </label>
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
            <label className="block text-sm font-medium text-[#4A3B2C] mb-1">
              New Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={form.newPassword}
              onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
              placeholder="At least 6 characters"
              className="w-full px-3.5 py-2.5 bg-white border border-[#D5C7B2] rounded-xl focus:outline-none focus:border-[#324A2E]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#4A3B2C] mb-1">
              Confirm New Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={form.confirmPassword}
              onChange={(e) =>
                setForm({ ...form, confirmPassword: e.target.value })
              }
              placeholder="Re-enter new password"
              className="w-full px-3.5 py-2.5 bg-white border border-[#D5C7B2] rounded-xl focus:outline-none focus:border-[#324A2E]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#324A2E] hover:bg-[#243721] text-white font-medium rounded-xl transition cursor-pointer disabled:opacity-60"
          >
            {loading ? "Updating Password..." : "Reset Password"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-[#6E5B49]">
          Remembered your password?{" "}
          <Link
            to="/login"
            className="text-[#8C4A27] font-semibold hover:underline"
          >
            Back to Sign In
          </Link>
        </p>
      </div>

      {confirmOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <div className="max-w-sm w-full bg-[#FAF6EE] border border-[#DFD3C1] rounded-2xl shadow-2xl p-6 text-center space-y-4">
            <h2 className="font-serif text-xl font-bold text-[#2C241E]">
              Confirm Password Reset
            </h2>
            <p className="text-xs sm:text-sm text-[#4A3B2C] leading-relaxed">
              Update the password for{" "}
              <span className="font-semibold text-[#2C241E]">
                {form.email.trim().toLowerCase()}
              </span>
              ?
            </p>
            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="flex-1 py-2.5 px-4 rounded-xl border border-[#D5C7B2] text-xs sm:text-sm font-medium text-[#4A3B2C] hover:bg-[#EFE8DC] transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmedReset}
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#8C4A27] hover:bg-[#733B1D] text-xs sm:text-sm font-medium text-white transition cursor-pointer"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}