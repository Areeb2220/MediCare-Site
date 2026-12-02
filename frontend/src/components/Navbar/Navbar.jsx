import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useClerk, SignedIn, SignedOut, UserButton } from "@clerk/clerk-react";
import { Menu, X, Stethoscope, LogOut } from "lucide-react";

const STORAGE_KEY = "doctorToken_v1";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isDoctorLoggedIn, setIsDoctorLoggedIn] = useState(() => {
    try {
      return Boolean(localStorage.getItem(STORAGE_KEY));
    } catch {
      return false;
    }
  });
  const location = useLocation();
  const navRef = useRef(null);
  const clerk = useClerk();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) {
        setIsDoctorLoggedIn(Boolean(e.newValue));
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && navRef.current && !navRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Doctors", href: "/doctors" },
    { label: "Services", href: "/services" },
    { label: "Appointments", href: "/appointment" },
    { label: "Contact", href: "/contact" },
  ];

  const handleNavClick = (href) => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (location.pathname === href || (href === "/" && location.pathname === "/doctors")) {
      window.dispatchEvent(new CustomEvent("nav-same-page", { detail: href }));
    }
  };

  const handleDoctorLogout = () => {
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(
      new StorageEvent("storage", { key: STORAGE_KEY, newValue: null })
    );
    setIsDoctorLoggedIn(false);
    navigate("/login");
  };

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
        showNavbar ? "translate-y-0" : "-translate-y-full"
      } bg-white/90 backdrop-blur-md shadow-md border-b border-emerald-100`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => handleNavClick("/")}
            className="flex items-center gap-2 text-emerald-700 font-extrabold text-xl"
          >
            <Stethoscope size={24} className="text-emerald-600" />
            MediCare
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map(({ label, href }) => (
              <Link
                key={label}
                to={href}
                onClick={() => handleNavClick(href)}
                className={`text-sm font-medium transition-colors hover:text-emerald-600 ${
                  location.pathname === href || (href === "/doctors" && location.pathname === "/")
                    ? "text-emerald-700 font-bold border-b-2 border-emerald-600 pb-0.5"
                    : "text-gray-600"
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Auth buttons */}
          <div className="hidden md:flex items-center gap-3">
            {isDoctorLoggedIn ? (
              <button
                onClick={handleDoctorLogout}
                className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-700 font-medium transition"
              >
                <LogOut size={16} /> Doctor Logout
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-emerald-700 hover:text-emerald-900 transition"
              >
                Doctor Login
              </Link>
            )}
            <SignedOut>
              <button
                onClick={() => clerk?.openSignIn?.()}
                className="text-sm bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-1.5 rounded-full font-semibold transition"
              >
                Sign In
              </button>
            </SignedOut>
            <SignedIn>
              <UserButton afterSignOutUrl="/" />
            </SignedIn>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-gray-600 hover:text-emerald-600"
            onClick={() => setIsOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-emerald-100 px-4 pb-4 pt-2 space-y-2">
          {navItems.map(({ label, href }) => (
            <Link
              key={label}
              to={href}
              onClick={() => handleNavClick(href)}
              className={`block text-sm font-medium py-2 transition-colors hover:text-emerald-600 ${
                location.pathname === href ? "text-emerald-700 font-bold" : "text-gray-600"
              }`}
            >
              {label}
            </Link>
          ))}
          <div className="pt-2 border-t border-emerald-100 space-y-2">
            {isDoctorLoggedIn ? (
              <button
                onClick={handleDoctorLogout}
                className="block w-full text-left text-sm text-red-500 font-medium py-2"
              >
                Doctor Logout
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block text-sm text-emerald-700 font-medium py-2"
              >
                Doctor Login
              </Link>
            )}
            <SignedOut>
              <button
                onClick={() => {
                  setIsOpen(false);
                  clerk?.openSignIn?.();
                }}
                className="w-full text-sm bg-emerald-600 text-white px-4 py-2 rounded-full font-semibold"
              >
                Sign In
              </button>
            </SignedOut>
            <SignedIn>
              <UserButton afterSignOutUrl="/" />
            </SignedIn>
          </div>
        </div>
      )}
    </nav>
  );
}