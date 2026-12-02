import React from 'react';
import { ShieldCheck } from 'lucide-react';

export default function Certification() {
  const certifications = [
    { id: 1, name: "Medical Commission Certified", desc: "Highest international medical safety standard" },
    { id: 2, name: "Government Approved Healthcare", desc: "Recognized by Ministry of Health & Family Welfare" },
    { id: 3, name: "NABH Accredited Hospital", desc: "Accredited for patient safety & quality care" },
    { id: 4, name: "ISO 9001:2015 Certified", desc: "International quality management accreditation" },
  ];

  return (
    <section className="py-12 bg-white border-y border-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h3 className="text-xl font-bold text-emerald-900">Accreditations & Certifications</h3>
          <p className="text-sm text-emerald-700 mt-1">Certified quality and patient security standards</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((item) => (
            <div key={item.id} className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50/50 border border-emerald-100">
              <ShieldCheck className="text-emerald-600 shrink-0 w-6 h-6 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-emerald-900">{item.name}</h4>
                <p className="text-xs text-gray-600 mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}