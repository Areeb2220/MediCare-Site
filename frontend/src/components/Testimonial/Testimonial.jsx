import React from 'react';
import { Star } from 'lucide-react';

export default function Testimonial() {
  const testimonials = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      role: "Cardiologist",
      rating: 5,
      text: "The appointment booking system is incredibly efficient. It saves me valuable time and helps me focus on patient care.",
      image: "https://images.unsplash.com/photo-1594824813566-88855ce78347?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Patient",
      rating: 5,
      text: "Scheduling appointments has never been easier. The interface is intuitive and reminders are very helpful!",
      image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 3,
      name: "Dr. Robert Martinez",
      role: "Pediatrician",
      rating: 5,
      text: "This platform has streamlined our clinic operations significantly. Patient management is much more organized.",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80",
    }
  ];

  return (
    <section className="py-16 bg-emerald-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-900">
            What Our Patients & Doctors Say
          </h2>
          <p className="text-sm text-emerald-700 mt-2">
            Read real feedback from healthcare professionals and patients using MediCare
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-sm text-gray-700 italic mb-6">"{t.text}"</p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-emerald-50">
                <img src={t.image} alt={t.name} className="w-10 h-10 rounded-full object-cover border border-emerald-200" />
                <div>
                  <h4 className="text-sm font-bold text-emerald-900">{t.name}</h4>
                  <p className="text-xs text-emerald-600 font-medium">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}