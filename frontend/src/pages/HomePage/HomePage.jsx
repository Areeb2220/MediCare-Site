import React from "react";
import { Link } from "react-router-dom";
import { Stethoscope, Calendar, Activity, ShieldCheck, ArrowRight, HeartPulse, UserCheck, Clock } from "lucide-react";
import HomeDoctors from "../../components/HomeDoctors/HomeDoctors";
import Certification from "../../components/Certification/Certification";
import Testimonial from "../../components/Testimonial/Testimonial";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-emerald-50/50 via-white to-teal-50/30 pt-16">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-emerald-100/80 text-emerald-800 px-4 py-1.5 rounded-full text-xs font-bold shadow-xs">
                <HeartPulse size={16} className="text-emerald-600 animate-pulse" />
                #1 Trusted Healthcare Platform
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-emerald-950 leading-tight">
                Your Health, <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-emerald-600 to-teal-600">
                  Our Top Priority
                </span>
              </h1>

              <p className="text-base sm:text-lg text-emerald-800/80 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Book appointments with 10+ certified specialist doctors, schedule full body diagnostic checkups, and manage your health seamlessly.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/doctors"
                  className="w-full sm:w-auto px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <Stethoscope size={18} />
                  Book Doctor Appointment
                </Link>

                <Link
                  to="/services"
                  className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-emerald-50 text-emerald-800 font-bold text-sm rounded-full border border-emerald-200 shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <Activity size={18} />
                  Explore Health Services
                </Link>
              </div>

              {/* Stats Badges */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-emerald-100 max-w-lg mx-auto lg:mx-0">
                <div>
                  <h4 className="text-2xl sm:text-3xl font-extrabold text-emerald-900">10+</h4>
                  <p className="text-xs text-emerald-700 font-semibold mt-1">Specialist Doctors</p>
                </div>
                <div>
                  <h4 className="text-2xl sm:text-3xl font-extrabold text-emerald-900">50K+</h4>
                  <p className="text-xs text-emerald-700 font-semibold mt-1">Satisfied Patients</p>
                </div>
                <div>
                  <h4 className="text-2xl sm:text-3xl font-extrabold text-emerald-900">24/7</h4>
                  <p className="text-xs text-emerald-700 font-semibold mt-1">Online Booking</p>
                </div>
              </div>
            </div>

            {/* Right Hero Image Card */}
            <div className="relative">
              <div className="absolute -inset-4 bg-linear-to-r from-emerald-400 to-teal-400 rounded-3xl blur-2xl opacity-20 transform -rotate-3"></div>
              <div className="relative bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-2xl border border-emerald-100">
                <img
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&auto=format&fit=crop&q=80"
                  alt="Medicare Healthcare"
                  className="w-full h-80 sm:h-96 object-cover rounded-2xl shadow-inner"
                />

                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-emerald-100 flex items-center gap-3">
                  <div className="p-3 bg-emerald-100 text-emerald-700 rounded-xl">
                    <UserCheck size={24} />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-emerald-900">Verified Doctors</h5>
                    <p className="text-xs text-gray-500">100% Certified Specialists</p>
                  </div>
                </div>

                <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-emerald-100 flex items-center gap-3">
                  <div className="p-3 bg-teal-100 text-teal-700 rounded-xl">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-emerald-900">Instant Slots</h5>
                    <p className="text-xs text-gray-500">Next 7 Days Available</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Doctors Section */}
      <HomeDoctors previewCount={4} />

      {/* Services Callout Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-900">
              Popular Health Packages
            </h2>
            <p className="text-sm text-emerald-700 mt-2">
              Comprehensive diagnostic tests and medical checkups at affordable prices
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card 1 */}
            <div className="bg-linear-to-br from-emerald-50 to-teal-50/50 p-6 rounded-3xl border border-emerald-100 shadow-sm hover:shadow-md transition flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full inline-block mb-4">
                  Diagnostic Package
                </span>
                <h3 className="text-xl font-bold text-emerald-950 mb-2">Full Body Health Checkup</h3>
                <p className="text-sm text-emerald-800/80 mb-4">
                  Complete diagnostic screening including CBC, Lipid Profile, Kidney Function, Thyroid test & consultation.
                </p>
                <div className="text-2xl font-extrabold text-emerald-900 mb-6">
                  ₹999 <span className="text-xs font-normal text-gray-500">/ test</span>
                </div>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-xs transition"
              >
                Book Checkup Package <ArrowRight size={16} />
              </Link>
            </div>

            {/* Card 2 */}
            <div className="bg-linear-to-br from-teal-50 to-emerald-50/50 p-6 rounded-3xl border border-emerald-100 shadow-sm hover:shadow-md transition flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-teal-700 bg-teal-100 px-3 py-1 rounded-full inline-block mb-4">
                  Specialized Screening
                </span>
                <h3 className="text-xl font-bold text-emerald-950 mb-2">Cardiac Health Screening</h3>
                <p className="text-sm text-emerald-800/80 mb-4">
                  Advanced heart screening including 2D Echo, Stress Test (TMT), ECG and senior cardiologist review.
                </p>
                <div className="text-2xl font-extrabold text-emerald-900 mb-6">
                  ₹1499 <span className="text-xs font-normal text-gray-500">/ test</span>
                </div>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-xs transition"
              >
                Book Cardiac Package <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Banner */}
      <Certification />

      {/* Testimonials Section */}
      <Testimonial />
    </div>
  );
}
