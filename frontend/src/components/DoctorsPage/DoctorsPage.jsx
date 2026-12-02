import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, X, Clock } from "lucide-react";
import { doctorsPageStyles } from "../../assets/dummyStyles";

const API_BASE = "http://localhost:4000";

const FALLBACK_10_DOCTORS = [
  {
    id: "65a123456789012345678901",
    name: "Dr. Rahul Sharma",
    specialization: "Cardiologist",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&auto=format&fit=crop&q=80",
    experience: "10 yrs exp",
    fee: 500,
    available: true,
  },
  {
    id: "65a123456789012345678902",
    name: "Dr. Priya Anjali",
    specialization: "Dermatologist",
    image: "https://images.unsplash.com/photo-1594824813566-88855ce78347?w=500&auto=format&fit=crop&q=80",
    experience: "8 yrs exp",
    fee: 600,
    available: true,
  },
  {
    id: "65a123456789012345678903",
    name: "Dr. Amit Verma",
    specialization: "Orthopedic Specialist",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=500&auto=format&fit=crop&q=80",
    experience: "12 yrs exp",
    fee: 700,
    available: true,
  },
  {
    id: "65a123456789012345678904",
    name: "Dr. Sneha Kapoor",
    specialization: "Pediatrician",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&auto=format&fit=crop&q=80",
    experience: "9 yrs exp",
    fee: 450,
    available: true,
  },
  {
    id: "65a123456789012345678905",
    name: "Dr. Rajesh Gupta",
    specialization: "Neurologist",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&auto=format&fit=crop&q=80",
    experience: "15 yrs exp",
    fee: 800,
    available: true,
  },
  {
    id: "65a123456789012345678906",
    name: "Dr. Ananya Mishra",
    specialization: "Gynecologist",
    image: "https://images.unsplash.com/photo-1594824813566-88855ce78347?w=500&auto=format&fit=crop&q=80",
    experience: "11 yrs exp",
    fee: 650,
    available: true,
  },
  {
    id: "65a123456789012345678907",
    name: "Dr. Vikramaditya Singh",
    specialization: "General Physician",
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=500&auto=format&fit=crop&q=80",
    experience: "14 yrs exp",
    fee: 400,
    available: true,
  },
  {
    id: "65a123456789012345678908",
    name: "Dr. Meera Nambiar",
    specialization: "Ophthalmologist",
    image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=500&auto=format&fit=crop&q=80",
    experience: "10 yrs exp",
    fee: 550,
    available: true,
  },
  {
    id: "65a123456789012345678909",
    name: "Dr. Rohan Mehta",
    specialization: "ENT Specialist",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&auto=format&fit=crop&q=80",
    experience: "7 yrs exp",
    fee: 500,
    available: true,
  },
  {
    id: "65a123456789012345678910",
    name: "Dr. Kavita Reddy",
    specialization: "Psychiatrist",
    image: "https://images.unsplash.com/photo-1594824813566-88855ce78347?w=500&auto=format&fit=crop&q=80",
    experience: "13 yrs exp",
    fee: 750,
    available: true,
  }
];

export default function DoctorsPage() {
  const [allDoctors, setAllDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const processDoctorItems = (items) => {
    const list = (Array.isArray(items) ? items : []).map((d) => {
      const id = d._id || d.id;
      const image = d.imageUrl || d.image || d.imageSmall || d.imageSrc || "/placeholder-doctor.jpg";
      let available = true;
      if (typeof d.availability === "string") available = d.availability.toLowerCase() === "available";
      else if (typeof d.available === "boolean") available = d.available;
      else if (typeof d.availability === "boolean") available = d.availability;
      else available = d.availability === "Available" || d.available === true;
      return {
        id,
        name: d.name || "Dr. Specialist",
        specialization: d.specialization || d.speciality || "General Medicine",
        image,
        experience: d.experience ? `${d.experience} yrs exp` : "5 yrs exp",
        fee: d.fee ?? d.price ?? 500,
        available,
        raw: d,
      };
    });

    if (list.length < 10) {
      const existingNames = new Set(list.map((x) => x.name.toLowerCase()));
      for (const fb of FALLBACK_10_DOCTORS) {
        if (!existingNames.has(fb.name.toLowerCase())) {
          list.push({ ...fb, raw: fb });
        }
      }
    }
    return list;
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    let mounted = true;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`${API_BASE}/api/doctors`);
        const json = await res.json().catch(() => null);
        const items = (json && (json.data || json.doctors || json)) || [];
        const normalized = processDoctorItems(items);
        if (mounted) { setAllDoctors(normalized); setError(""); }
      } catch (err) {
        console.error("load doctors error:", err);
        if (mounted) { setAllDoctors(FALLBACK_10_DOCTORS); setError(""); }
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();

    const handleSameNav = (e) => {
      if (e.detail === "/doctors" || e.detail === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        load();
      }
    };
    window.addEventListener("nav-same-page", handleSameNav);

    return () => {
      mounted = false;
      window.removeEventListener("nav-same-page", handleSameNav);
    };
  }, []);

  const filteredDoctors = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return allDoctors;
    return allDoctors.filter(
      (d) => (d.name || "").toLowerCase().includes(q) || (d.specialization || "").toLowerCase().includes(q)
    );
  }, [allDoctors, searchTerm]);

  const displayedDoctors = filteredDoctors;

  const retry = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/api/doctors`);
      const json = await res.json().catch(() => null);
      const items = (json && (json.data || json.doctors || json)) || [];
      const normalized = processDoctorItems(items);
      setAllDoctors(normalized);
    } catch (e) {
      setAllDoctors(FALLBACK_10_DOCTORS);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={doctorsPageStyles.mainContainer} style={{ paddingTop: "5rem" }}>
      <div className={doctorsPageStyles.backgroundShape1} />
      <div className={doctorsPageStyles.backgroundShape2} />

      <div className={doctorsPageStyles.wrapper}>
        <div className={doctorsPageStyles.headerContainer}>
          <h1 className={doctorsPageStyles.headerTitle}>Our Doctors</h1>
          <p className={doctorsPageStyles.headerSubtitle}>Find the right specialist for your health needs</p>
        </div>

        {/* Search */}
        <div className={doctorsPageStyles.searchContainer}>
          <div className={doctorsPageStyles.searchWrapper}>
            <Search className={doctorsPageStyles.searchIcon} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search doctors or specialization..."
              className={doctorsPageStyles.searchInput}
            />
            {searchTerm && (
              <button className={doctorsPageStyles.clearButton} onClick={() => setSearchTerm("")}>
                <X size={18} />
              </button>
            )}
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className={doctorsPageStyles.errorContainer}>
            <p className={doctorsPageStyles.errorText}>{error}</p>
            <button onClick={retry} className={doctorsPageStyles.retryButton}>Retry</button>
          </div>
        )}

        {/* Loading skeleton */}
        {loading ? (
          <div className={doctorsPageStyles.skeletonGrid}>
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className={doctorsPageStyles.skeletonCard}>
                <div className={doctorsPageStyles.skeletonImage} />
                <div className={doctorsPageStyles.skeletonName} />
                <div className={doctorsPageStyles.skeletonSpecialization} />
                <div className={doctorsPageStyles.skeletonButton} />
              </div>
            ))}
          </div>
        ) : (
          <div className={doctorsPageStyles.doctorsGrid}>
            {displayedDoctors.length === 0 ? (
              <p className={doctorsPageStyles.noResults}>No doctors found.</p>
            ) : (
              displayedDoctors.map((doctor) => (
                <div key={doctor.id} className={`${doctorsPageStyles.doctorCard} ${!doctor.available ? doctorsPageStyles.doctorCardUnavailable : ""}`}>
                  {doctor.available ? (
                    <Link to={`/doctor/${doctor.id}`} state={{ doctor: doctor.raw || doctor }} className={doctorsPageStyles.focusRing}>
                      <div className={doctorsPageStyles.imageContainer}>
                        <img
                          src={doctor.image || "/placeholder-doctor.jpg"}
                          alt={doctor.name}
                          loading="lazy"
                          className={doctorsPageStyles.doctorImage}
                          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "/placeholder-doctor.jpg"; }}
                        />
                      </div>
                    </Link>
                  ) : (
                    <div className={`${doctorsPageStyles.imageContainer} ${doctorsPageStyles.imageContainerUnavailable}`}>
                      <img
                        src={doctor.image || "/placeholder-doctor.jpg"}
                        alt={doctor.name}
                        loading="lazy"
                        className={`${doctorsPageStyles.doctorImage} ${doctorsPageStyles.doctorImageUnavailable}`}
                        onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = "/placeholder-doctor.jpg"; }}
                      />
                    </div>
                  )}

                  <p className={doctorsPageStyles.doctorName}>{doctor.name}</p>
                  <p className={doctorsPageStyles.doctorSpecialization}>{doctor.specialization}</p>

                  <div className={doctorsPageStyles.experienceBadge}>
                    <Clock className={doctorsPageStyles.experienceIcon} />
                    <span>{doctor.experience}</span>
                  </div>

                  {doctor.available ? (
                    <Link
                      to={`/doctor/${doctor.id}`}
                      state={{ doctor: doctor.raw || doctor }}
                      className={doctorsPageStyles.bookButton}
                    >
                      Book Now
                    </Link>
                  ) : (
                    <button disabled className={doctorsPageStyles.notAvailableButton}>
                      Not Available
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
