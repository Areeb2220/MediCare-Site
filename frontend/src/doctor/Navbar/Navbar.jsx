import React, { useMemo } from "react";
import { Link, useLocation, useParams, useNavigate } from "react-router-dom";
import { Home, Calendar, Edit, Stethoscope, LogOut } from "lucide-react";

const STORAGE_KEY = "doctorToken_v1";

export default function DoctorNavbar() {
  const params = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const doctorId = useMemo(() => {
    if (params?.id) return params.id;
    const m = location.pathname.match(/\/doctor-admin\/([^/]+)/);
    if (m) return m[1];
    return null;
  }, [params, location.pathname]);

  const basePath = doctorId
    ? `/doctor-admin/${doctorId}`
    : "/doctors";

  const navItems = [
    { name: "Dashboard", to: `${basePath}`, Icon: Home },
    { name: "Appointments", to: `${basePath}/appointments`, Icon: Calendar },
    { name: "Edit Profile", to: `${basePath}/profile/edit`, Icon: Edit },
  ];

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(
      new StorageEvent("storage", { key: STORAGE_KEY, newValue: null })
    );
    navigate("/login");
  };

  return (
    <header className="bg-emerald-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 font-extrabold text-xl text-white">
            <Stethoscope size={24} className="text-emerald-400" />
            MediCare Doctor Panel
          </Link>
          <nav className="flex items-center gap-6">
            {navItems.map(({ name, to, Icon }) => (
              <Link
                key={name}
                to={to}
                className={`flex items-center gap-1.5 text-sm font-medium transition ${
                  location.pathname === to
                    ? "text-emerald-300 font-bold"
                    : "text-emerald-100 hover:text-white"
                }`}
              >
                <Icon size={18} />
                {name}
              </Link>
            ))}
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-sm text-red-300 hover:text-red-100 font-medium transition ml-4"
            >
              <LogOut size={18} /> Logout
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}