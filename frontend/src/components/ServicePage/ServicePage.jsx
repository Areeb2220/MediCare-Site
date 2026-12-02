import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronsRight, Ban } from "lucide-react";
import { servicePageStyles, serviceCardStyles } from "../../assets/dummyStyles";

const PlaceholderImg = "/placeholder-service.jpg";
const API_BASE = "http://localhost:4000";

const ServiceCard = ({ service }) => {
  const src = service.imageUrl || service.image || service.imageSmall || "";
  const name = service.name || "Service";

  return (
    <div className={serviceCardStyles.card}>
      <div className={serviceCardStyles.imageContainer} aria-hidden="true">
        <img
          src={src || PlaceholderImg}
          alt={name}
          loading="lazy"
          decoding="async"
          className={serviceCardStyles.fallbackImage}
          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = PlaceholderImg; }}
        />
      </div>
      <div className={serviceCardStyles.content}>
        <h3 className={serviceCardStyles.serviceName}>{name}</h3>
        <div className={serviceCardStyles.buttonContainer}>
          {service.available ? (
            <Link
              to={`/service/${service.id}`}
              state={{ service: service.raw || service }}
              className={serviceCardStyles.buttonAvailable}
              aria-label={`Book ${name}`}
            >
              <ChevronsRight className="w-5 h-5" aria-hidden="true" />
              Book Now
            </Link>
          ) : (
            <button
              disabled
              className={serviceCardStyles.buttonUnavailable}
              aria-label={`${name} not available`}
            >
              <Ban className="w-5 h-5" aria-hidden="true" />
              Not Available
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default function ServicePage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadServices() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/api/services`);
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        const msg = (json && json.message) || `Failed to load services (${res.status})`;
        setError(msg);
        setServices([]);
        setLoading(false);
        return;
      }
      const items = (json && (json.data || json)) || [];
      const normalized = (Array.isArray(items) ? items : []).map((s) => {
        const id = s._id || s.id;
        const image = s.imageUrl || s.image || s.imageSmall || "";
        const available =
          typeof s.available === "boolean" ? s.available
          : typeof s.availability === "string" ? s.availability.toLowerCase() === "available"
          : s.availability === "Available" || s.available === true;
        return {
          id, name: s.name || "Service",
          shortDescription: s.shortDescription || s.about || "",
          image, imageSmall: s.imageSmall || null,
          price: s.price ?? s.fee ?? 0,
          available, raw: s,
        };
      });
      setServices(normalized);
    } catch (err) {
      console.error("load services error:", err);
      setError("Network error while loading services.");
      setServices([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadServices();
  }, []);

  return (
    <div className={servicePageStyles.pageContainer} style={{ paddingTop: "5rem" }}>
      <div className={servicePageStyles.maxWidthContainer}>
        <div className={servicePageStyles.header}>
          <h1 className={servicePageStyles.title}>Our Services</h1>
          <p className={servicePageStyles.subtitle}>
            Comprehensive healthcare services tailored to your needs
          </p>
        </div>

        {error && (
          <div className={servicePageStyles.errorContainer}>
            <p className={servicePageStyles.errorText}>{error}</p>
            <button onClick={loadServices} className={servicePageStyles.retryButton}>
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <div className={servicePageStyles.skeletonGrid}>
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className={servicePageStyles.skeletonCard}>
                <div className={servicePageStyles.skeletonImage} />
                <div className={servicePageStyles.skeletonText1} />
                <div className={servicePageStyles.skeletonText2} />
                <div className={servicePageStyles.skeletonButton} />
              </div>
            ))}
          </div>
        ) : (
          <div className={servicePageStyles.servicesGrid}>
            {services.length === 0 ? (
              <p className={servicePageStyles.emptyState}>No services found.</p>
            ) : (
              services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}