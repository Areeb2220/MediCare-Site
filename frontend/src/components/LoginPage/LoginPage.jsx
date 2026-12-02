import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { LogIn, UserPlus, Eye, EyeOff, Stethoscope, Briefcase, Award } from "lucide-react";

const STORAGE_KEY = "doctorToken_v1";
const API_BASE = "http://localhost:4000";

const toastStyles = {
  successToast: {
    background: "#059669",
    color: "#fff",
    borderRadius: "12px",
    fontWeight: "600",
  },
};

export default function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    specialization: "Cardiologist",
    experience: "5+ years",
  });
  const [busy, setBusy] = useState(false);
  const [showPass, setShowPass] = useState(false);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.email.trim() || !form.password.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if (mode === "signup" && !form.name.trim()) {
      toast.error("Please enter your full name.");
      return;
    }

    setBusy(true);
    try {
      const endpoint = mode === "signup" ? "/api/doctors/signup" : "/api/doctors/login";
      const payload = mode === "signup"
        ? {
            name: form.name,
            email: form.email,
            password: form.password,
            specialization: form.specialization,
            experience: form.experience,
          }
        : { email: form.email, password: form.password };

      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json().catch(() => null);

      if (!res.ok) {
        toast.error(json?.message || `${mode === "signup" ? "Signup" : "Login"} failed`, { duration: 4000 });
        setBusy(false);
        return;
      }
      const token = json?.token || json?.data?.token;
      if (!token) {
        toast.error("Authentication token missing");
        setBusy(false);
        return;
      }

      const doctorId =
        json?.data?._id || json?.doctor?._id || json?.data?.doctor?._id || json?.data?.id || json?.doctor?.id;
      if (!doctorId) {
        toast.error("Doctor ID missing from server response");
        setBusy(false);
        return;
      }

      localStorage.setItem(STORAGE_KEY, token);
      window.dispatchEvent(
        new StorageEvent("storage", { key: STORAGE_KEY, newValue: token }),
      );
      toast.success(
        mode === "signup" ? "Account created successfully — redirecting..." : "Login successful — redirecting...",
        { style: toastStyles.successToast },
      );
      setTimeout(() => {
        navigate(`/doctor-admin/${doctorId}`);
      }, 700);
    } catch (err) {
      console.error("auth error", err);
      toast.error("Network error during request");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center px-4 py-12">
      <Toaster position="top-center" />

      <div className="w-full max-w-md bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl border border-emerald-100 p-8 sm:p-10">
        {/* Header */}
        <div className="flex flex-col items-center mb-6 gap-2">
          <div className="bg-emerald-600 text-white p-3.5 rounded-2xl shadow-lg">
            <Stethoscope size={32} />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-emerald-800">
            {mode === "signup" ? "Create Doctor Account" : "Doctor Portal"}
          </h1>
          <p className="text-sm text-emerald-600 italic">
            {mode === "signup" ? "Register to manage your MediCare clinic" : "Access your MediCare dashboard"}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-emerald-100/60 p-1 rounded-xl mb-6 border border-emerald-200">
          <button
            type="button"
            onClick={() => setMode("login")}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
              mode === "login"
                ? "bg-white text-emerald-800 shadow-sm"
                : "text-emerald-700 hover:text-emerald-900"
            }`}
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => setMode("signup")}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
              mode === "signup"
                ? "bg-white text-emerald-800 shadow-sm"
                : "text-emerald-700 hover:text-emerald-900"
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <>
              <div>
                <label className="block text-sm font-semibold text-emerald-800 mb-1">
                  Full Name
                </label>
                <input
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Dr. Sarah Connor"
                  className="w-full px-4 py-2.5 rounded-xl border border-emerald-300 bg-emerald-50/40 focus:outline-none focus:ring-2 focus:ring-emerald-400 text-sm transition"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-emerald-800 mb-1">
                    Specialization
                  </label>
                  <select
                    name="specialization"
                    value={form.specialization}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 rounded-xl border border-emerald-300 bg-emerald-50/40 focus:outline-none focus:ring-2 focus:ring-emerald-400 text-xs sm:text-sm transition"
                  >
                    <option value="Cardiologist">Cardiologist</option>
                    <option value="Dermatologist">Dermatologist</option>
                    <option value="Orthopedic Specialist">Orthopedic</option>
                    <option value="Pediatrician">Pediatrician</option>
                    <option value="Neurologist">Neurologist</option>
                    <option value="General Physician">General Physician</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-emerald-800 mb-1">
                    Experience
                  </label>
                  <input
                    name="experience"
                    type="text"
                    value={form.experience}
                    onChange={handleChange}
                    placeholder="8 years"
                    className="w-full px-3 py-2.5 rounded-xl border border-emerald-300 bg-emerald-50/40 focus:outline-none focus:ring-2 focus:ring-emerald-400 text-sm transition"
                  />
                </div>
              </div>
            </>
          )}

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-emerald-800 mb-1">
              Email Address
            </label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="doctor@example.com"
              className="w-full px-4 py-2.5 rounded-xl border border-emerald-300 bg-emerald-50/40 focus:outline-none focus:ring-2 focus:ring-emerald-400 text-sm transition"
              autoComplete="email"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-emerald-800 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                name="password"
                type={showPass ? "text" : "password"}
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 pr-10 rounded-xl border border-emerald-300 bg-emerald-50/40 focus:outline-none focus:ring-2 focus:ring-emerald-400 text-sm transition"
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                required
              />
              <button
                type="button"
                onClick={() => setShowPass((p) => !p)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500 hover:text-emerald-700"
                tabIndex={-1}
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={busy}
            className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-semibold py-3 rounded-xl shadow-lg transition-all duration-200 active:scale-95 mt-2"
          >
            {mode === "signup" ? <UserPlus size={18} /> : <LogIn size={18} />}
            {busy ? (mode === "signup" ? "Signing up..." : "Logging in...") : (mode === "signup" ? "Create Account" : "Login")}
          </button>
        </form>
      </div>
    </div>
  );
}