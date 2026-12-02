import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Clock, ArrowRight } from "lucide-react";

const API_BASE = "http://localhost:4000";

export default function HomeDoctors({ previewCount = 4 }) {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`${API_BASE}/api/doctors`);
        const json = await res.json().catch(() => null);
        if (!res.ok) {
          const msg = (json && json.message) || `Failed to load doctors (${res.status})`;
          if (mounted) { setError(msg); setDoctors([]); setLoading(false); }
          return;
        }
        const items = (json && (json.data || json)) || [];
        const normalized = (Array.isArray(items) ? items : []).map((d) => ({
          id: d._id || d.id,
          name: d.name || "Unknown",
          specialization: d.specialization || "",
          image: d.imageUrl || d.image || "/placeholder-doctor.jpg",
          experience: d.experience ? String(d.experience) : "—",
          fee: d.fee ?? d.price ?? 0,
          available: d.availability === "Available" || d.available === true,
          raw: d,
        }));
        if (mounted) { setDoctors(normalized); setError(""); }
      } catch (err) {
        console.error("load home doctors error:", err);
        if (mounted) { setError("Network error while loading doctors."); setDoctors([]); }
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, []);

  const preview = doctors.slice(0, previewCount);

  return (
    <section className="py-12 bg-emerald-50/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-900">
              Top Medical Specialists
            </h2>
            <p className="text-sm text-emerald-700 mt-2">
              Book consultations with our leading certified doctors
            </p>
          </div>
          <Link
            to="/doctors"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-900 mt-4 md:mt-0 transition"
          >
            View All Doctors ({doctors.length}) <ArrowRight size={16} />
          </Link>
        </div>

        {error && <p className="text-center text-red-500 py-6">{error}</p>}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-64 bg-white/70 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {preview.map((doctor) => (
              <div
                key={doctor.id}
                className="bg-white rounded-2xl p-5 shadow-sm border border-emerald-100 hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 border-2 border-emerald-200">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-full h-full object-cover"
                      onError={(e) => { e.currentTarget.src = "/placeholder-doctor.jpg"; }}
                    />
                  </div>
                  <h3 className="text-lg font-bold text-emerald-900 text-center truncate">
                    {doctor.name}
                  </h3>
                  <p className="text-xs font-medium text-emerald-600 text-center mb-3">
                    {doctor.specialization}
                  </p>
                  <div className="flex items-center justify-center gap-1 text-xs text-gray-500 mb-4">
                    <Clock size={14} /> {doctor.experience} experience
                  </div>
                </div>

                <Link
                  to={`/doctor/${doctor.id}`}
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl text-center shadow-xs transition"
                >
                  Book Appointment
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
