import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  next();
});

// Schemas
const doctorSchema = new mongoose.Schema({
  email: { type: String, required: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  specialization: { type: String, default: 'General Medicine' },
  imageUrl: { type: String, default: '' },
  experience: { type: String, default: '5+ years' },
  qualifications: { type: String, default: 'MBBS, MD' },
  location: { type: String, default: 'Main Hospital' },
  about: { type: String, default: 'Dedicated healthcare professional.' },
  fee: { type: Number, default: 500 },
  availability: { type: String, default: 'Available' },
  schedule: { type: mongoose.Schema.Types.Mixed, default: {} },
  success: { type: String, default: '98%' },
  patients: { type: String, default: '1000+' },
  rating: { type: Number, default: 4.8 },
}, { timestamps: true });

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  about: { type: String, default: '' },
  shortDescription: { type: String, default: '' },
  price: { type: Number, default: 999 },
  availability: { type: String, default: 'available' },
  instructions: [String],
  slots: mongoose.Schema.Types.Mixed,
  dates: [String],
  imageUrl: { type: String, default: '' },
}, { timestamps: true });

const appointmentSchema = new mongoose.Schema({
  doctorId: { type: String, required: true },
  doctorName: { type: String, default: '' },
  speciality: { type: String, default: '' },
  doctorImage: { type: mongoose.Schema.Types.Mixed, default: {} },
  patientName: { type: String, required: true },
  mobile: { type: String, required: true },
  age: { type: String, default: '' },
  gender: { type: String, default: '' },
  email: { type: String, default: '' },
  date: { type: String, required: true },
  time: { type: String, required: true },
  fees: { type: Number, default: 0 },
  payment: { type: mongoose.Schema.Types.Mixed, default: { method: 'Cash', status: 'Pending' } },
  status: { type: String, default: 'Pending' },
  rescheduledTo: { type: mongoose.Schema.Types.Mixed, default: null },
  createdBy: { type: String, default: '' },
}, { timestamps: true });

const serviceAppointmentSchema = new mongoose.Schema({
  serviceId: { type: String, required: true },
  serviceName: { type: String, default: '' },
  serviceImage: { type: mongoose.Schema.Types.Mixed, default: {} },
  patientName: { type: String, required: true },
  mobile: { type: String, required: true },
  age: { type: Number, default: 0 },
  gender: { type: String, default: '' },
  email: { type: String, default: '' },
  date: { type: String, required: true },
  time: { type: String, required: true },
  fees: { type: Number, default: 0 },
  payment: { type: mongoose.Schema.Types.Mixed, default: { method: 'Cash', status: 'Pending' } },
  status: { type: String, default: 'Pending' },
  rescheduledTo: { type: mongoose.Schema.Types.Mixed, default: null },
  createdBy: { type: String, default: '' },
}, { timestamps: true });

const Doctor = mongoose.model('Doctor', doctorSchema);
const Service = mongoose.model('Service', serviceSchema);
const Appointment = mongoose.model('Appointment', appointmentSchema);
const ServiceAppointment = mongoose.model('ServiceAppointment', serviceAppointmentSchema);

let isMongoConnected = false;

// Helper to generate dynamic dates
function generateNext7DaysSchedule() {
  const schedule = {};
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const isoDate = d.toISOString().split('T')[0];
    schedule[isoDate] = ["10:00 AM", "11:30 AM", "02:00 PM", "04:30 PM", "06:00 PM"];
  }
  return schedule;
}

const defaultSchedule = generateNext7DaysSchedule();
const defaultDates = Object.keys(defaultSchedule);

// Initial In-Memory Fallback Data
const inMemoryDoctors = [
  {
    _id: "65a123456789012345678901",
    id: "65a123456789012345678901",
    email: "dr1@gmail.com",
    password: "123456",
    name: "Dr. Rahul Sharma",
    specialization: "Cardiologist",
    imageUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&auto=format&fit=crop&q=80",
    experience: "10 years",
    qualifications: "MBBS, MD (Cardiology)",
    location: "Gomti Nagar, Lucknow",
    about: "Senior Cardiologist specializing in interventional cardiology, ECG diagnosis, and heart health prevention.",
    fee: 500,
    availability: "Available",
    schedule: defaultSchedule,
    success: "98%",
    patients: "5000+",
    rating: 4.8,
  },
  {
    _id: "65a123456789012345678902",
    id: "65a123456789012345678902",
    email: "dr2@gmail.com",
    password: "123456",
    name: "Dr. Priya Anjali",
    specialization: "Dermatologist",
    imageUrl: "https://images.unsplash.com/photo-1594824813566-88855ce78347?w=500&auto=format&fit=crop&q=80",
    experience: "8 years",
    qualifications: "MBBS, DVD, MD (Dermatology)",
    location: "Hazratganj, Lucknow",
    about: "Expert skin care specialist providing treatment for acne, skin allergies, laser therapy and clinical dermatology.",
    fee: 600,
    availability: "Available",
    schedule: defaultSchedule,
    success: "96%",
    patients: "3500+",
    rating: 4.9,
  },
  {
    _id: "65a123456789012345678903",
    id: "65a123456789012345678903",
    email: "dr3@gmail.com",
    password: "123456",
    name: "Dr. Amit Verma",
    specialization: "Orthopedic Specialist",
    imageUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=500&auto=format&fit=crop&q=80",
    experience: "12 years",
    qualifications: "MBBS, MS (Orthopedics)",
    location: "Indira Nagar, Lucknow",
    about: "Orthopedic surgeon specializing in joint replacement, sports injuries, knee pain and fracture recovery.",
    fee: 700,
    availability: "Available",
    schedule: defaultSchedule,
    success: "99%",
    patients: "6200+",
    rating: 4.7,
  },
  {
    _id: "65a123456789012345678904",
    id: "65a123456789012345678904",
    email: "dr4@gmail.com",
    password: "123456",
    name: "Dr. Sneha Kapoor",
    specialization: "Pediatrician",
    imageUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&auto=format&fit=crop&q=80",
    experience: "9 years",
    qualifications: "MBBS, DCH, MD (Pediatrics)",
    location: "Aliganj, Lucknow",
    about: "Compassionate child specialist specializing in infant nutrition, immunization, and pediatric healthcare.",
    fee: 450,
    availability: "Available",
    schedule: defaultSchedule,
    success: "97%",
    patients: "4100+",
    rating: 4.9,
  },
  {
    _id: "65a123456789012345678905",
    id: "65a123456789012345678905",
    email: "dr5@gmail.com",
    password: "123456",
    name: "Dr. Rajesh Gupta",
    specialization: "Neurologist",
    imageUrl: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&auto=format&fit=crop&q=80",
    experience: "15 years",
    qualifications: "MBBS, MD, DM (Neurology)",
    location: "Mahanagar, Lucknow",
    about: "Leading consultant neurologist dealing with migraine, stroke rehabilitation, nerve disorders and epilepsy.",
    fee: 800,
    availability: "Available",
    schedule: defaultSchedule,
    success: "95%",
    patients: "7500+",
    rating: 4.8,
  },
  {
    _id: "65a123456789012345678906",
    id: "65a123456789012345678906",
    email: "dr6@gmail.com",
    password: "123456",
    name: "Dr. Ananya Mishra",
    specialization: "Gynecologist",
    imageUrl: "https://images.unsplash.com/photo-1594824813566-88855ce78347?w=500&auto=format&fit=crop&q=80",
    experience: "11 years",
    qualifications: "MBBS, MS (Obstetrics & Gynecology)",
    location: "Jankipuram, Lucknow",
    about: "Senior gynecologist providing maternal care, high-risk pregnancy management, and women wellness care.",
    fee: 650,
    availability: "Available",
    schedule: defaultSchedule,
    success: "98%",
    patients: "4800+",
    rating: 4.9,
  },
  {
    _id: "65a123456789012345678907",
    id: "65a123456789012345678907",
    email: "dr7@gmail.com",
    password: "123456",
    name: "Dr. Vikramaditya Singh",
    specialization: "General Physician",
    imageUrl: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=500&auto=format&fit=crop&q=80",
    experience: "14 years",
    qualifications: "MBBS, MD (General Medicine)",
    location: "Alambagh, Lucknow",
    about: "Experienced general physician providing comprehensive diagnosis, fever management, diabetes & hypertension control.",
    fee: 400,
    availability: "Available",
    schedule: defaultSchedule,
    success: "99%",
    patients: "8900+",
    rating: 4.7,
  },
  {
    _id: "65a123456789012345678908",
    id: "65a123456789012345678908",
    email: "dr8@gmail.com",
    password: "123456",
    name: "Dr. Meera Nambiar",
    specialization: "Ophthalmologist",
    imageUrl: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=500&auto=format&fit=crop&q=80",
    experience: "10 years",
    qualifications: "MBBS, MS (Ophthalmology)",
    location: "Vikas Nagar, Lucknow",
    about: "Eye surgeon specializing in cataract surgery, vision correction, glaucoma care and retinal consultation.",
    fee: 550,
    availability: "Available",
    schedule: defaultSchedule,
    success: "97%",
    patients: "3900+",
    rating: 4.8,
  },
  {
    _id: "65a123456789012345678909",
    id: "65a123456789012345678909",
    email: "dr9@gmail.com",
    password: "123456",
    name: "Dr. Rohan Mehta",
    specialization: "ENT Specialist",
    imageUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&auto=format&fit=crop&q=80",
    experience: "7 years",
    qualifications: "MBBS, MS (ENT)",
    location: "Rajajipuram, Lucknow",
    about: "ENT specialist dealing with sinus treatment, hearing evaluations, throat infections and nasal allergies.",
    fee: 500,
    availability: "Available",
    schedule: defaultSchedule,
    success: "96%",
    patients: "3100+",
    rating: 4.6,
  },
  {
    _id: "65a123456789012345678910",
    id: "65a123456789012345678910",
    email: "dr10@gmail.com",
    password: "123456",
    name: "Dr. Kavita Reddy",
    specialization: "Psychiatrist",
    imageUrl: "https://images.unsplash.com/photo-1594824813566-88855ce78347?w=500&auto=format&fit=crop&q=80",
    experience: "13 years",
    qualifications: "MBBS, MD (Psychiatry)",
    location: "Gomti Nagar Extension, Lucknow",
    about: "Consultant psychiatrist offering counseling and clinical treatment for anxiety, depression, stress management and mental wellness.",
    fee: 750,
    availability: "Available",
    schedule: defaultSchedule,
    success: "98%",
    patients: "4300+",
    rating: 4.9,
  }
];

const inMemoryServices = [
  {
    _id: "65b123456789012345678901",
    id: "65b123456789012345678901",
    name: "Full Body Health Checkup",
    about: "Comprehensive health checkup including CBC, Lipid Profile, Kidney Function, Thyroid and ECG.",
    shortDescription: "Blood Test + ECG + Physician Consultation",
    price: 999,
    availability: "available",
    instructions: ["Fast for 8-10 hours prior to test", "Carry previous medical reports"],
    dates: defaultDates,
    slots: defaultSchedule,
    imageUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=500&auto=format&fit=crop&q=80",
  },
  {
    _id: "65b123456789012345678902",
    id: "65b123456789012345678902",
    name: "Cardiac Health Screening",
    about: "Advanced heart screening including 2D Echo, Stress Test, ECG and Lipid Profile.",
    shortDescription: "ECG + Echo + TMT + Cardiologist Review",
    price: 1499,
    availability: "available",
    instructions: ["Wear comfortable sports shoes for TMT test", "Avoid heavy meals 2 hours before"],
    dates: defaultDates,
    slots: defaultSchedule,
    imageUrl: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=500&auto=format&fit=crop&q=80",
  }
];

let inMemoryAppointments = [
  {
    _id: "65c123456789012345678901",
    id: "65c123456789012345678901",
    doctorId: "65a123456789012345678901",
    doctorName: "Dr. Rahul Sharma",
    speciality: "Cardiologist",
    patientName: "John Doe",
    mobile: "9876543210",
    age: "35",
    gender: "Male",
    date: defaultDates[0],
    time: "10:00 AM",
    fees: 500,
    payment: { method: "Cash", status: "Pending" },
    status: "Confirmed",
    createdAt: new Date().toISOString(),
  }
];

let inMemoryServiceAppointments = [];

// Seed Database
async function seedData() {
  if (!isMongoConnected) return;
  try {
    for (const d of inMemoryDoctors) {
      await Doctor.updateOne({ email: d.email }, { $set: d }, { upsert: true });
    }
    console.log("Seeded/upserted all 10 doctors into MongoDB");

    for (const s of inMemoryServices) {
      await Service.updateOne({ name: s.name }, { $set: s }, { upsert: true });
    }
    console.log("Seeded/upserted services into MongoDB");
  } catch (err) {
    console.error("Seeding error:", err);
  }
}

// Routes

// 1. Get Doctors
app.get('/api/doctors', async (req, res) => {
  try {
    let list = [];
    if (isMongoConnected) {
      const docs = await Doctor.find({});
      list = docs.map(d => {
        const obj = d.toObject();
        return { ...obj, id: d._id.toString(), _id: d._id.toString() };
      });
    }
    if (list.length < 10) {
      const existingEmails = new Set(list.map(d => (d.email || "").toLowerCase()));
      for (const memDoc of inMemoryDoctors) {
        if (!existingEmails.has(memDoc.email.toLowerCase())) {
          list.push(memDoc);
        }
      }
    }
    return res.json({ success: true, data: list, doctors: list });
  } catch (e) {
    return res.json({ success: true, data: inMemoryDoctors, doctors: inMemoryDoctors });
  }
});

// 2. Get Doctor by ID
app.get('/api/doctors/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (isMongoConnected) {
      const doc = await Doctor.findById(id);
      if (doc) {
        const obj = doc.toObject();
        return res.json({ success: true, data: { ...obj, id: doc._id.toString(), _id: doc._id.toString() } });
      }
    }
    const found = inMemoryDoctors.find(d => String(d._id) === String(id) || String(d.id) === String(id));
    if (found) return res.json({ success: true, data: found });
    return res.status(404).json({ success: false, message: "Doctor not found" });
  } catch (e) {
    const found = inMemoryDoctors.find(d => String(d._id) === String(req.params.id) || String(d.id) === String(req.params.id));
    if (found) return res.json({ success: true, data: found });
    res.status(404).json({ success: false, message: "Doctor not found" });
  }
});

// 3a. Doctor / User Signup
app.post('/api/doctors/signup', async (req, res) => {
  try {
    const { name, email, password, specialization, experience, qualifications, location, fee, about } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "Name, email, and password are required" });
    }

    const emailLC = email.trim().toLowerCase();

    if (isMongoConnected) {
      const existing = await Doctor.findOne({ email: emailLC });
      if (existing) {
        return res.status(400).json({ success: false, message: "Account with this email already exists" });
      }
    } else {
      const existing = inMemoryDoctors.find(d => d.email.toLowerCase() === emailLC);
      if (existing) {
        return res.status(400).json({ success: false, message: "Account with this email already exists" });
      }
    }

    const schedule = generateNext7DaysSchedule();
    const newDocObj = {
      name: name.trim(),
      email: emailLC,
      password,
      specialization: specialization || "General Medicine",
      experience: experience || "5+ years",
      qualifications: qualifications || "MBBS, MD",
      location: location || "Medicare Specialist Center, Lucknow",
      fee: Number(fee) || 500,
      about: about || "Dedicated healthcare professional providing patient-centered medical care.",
      imageUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&auto=format&fit=crop&q=80",
      availability: "Available",
      schedule,
      success: "99%",
      patients: "100+",
      rating: 4.9
    };

    let createdDoc;
    if (isMongoConnected) {
      const doc = await Doctor.create(newDocObj);
      createdDoc = { ...doc.toObject(), id: doc._id.toString(), _id: doc._id.toString() };
    } else {
      const id = `65a${Date.now().toString(16).padStart(21, "0")}`;
      createdDoc = { _id: id, id, ...newDocObj };
      inMemoryDoctors.unshift(createdDoc);
    }

    const token = `token_${createdDoc._id}_${Date.now()}`;
    return res.status(201).json({
      success: true,
      message: "Registration successful",
      token,
      data: createdDoc,
      doctor: createdDoc,
    });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

// 3b. Doctor Login
app.post('/api/doctors/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password are required" });
    }

    const emailLC = email.trim().toLowerCase();

    if (isMongoConnected) {
      const doc = await Doctor.findOne({ email: emailLC, password });
      if (doc) {
        const token = `token_${doc._id}_${Date.now()}`;
        return res.json({
          success: true,
          token,
          data: { _id: doc._id.toString(), id: doc._id.toString(), name: doc.name, email: doc.email },
          doctor: { _id: doc._id.toString(), id: doc._id.toString(), name: doc.name, email: doc.email },
        });
      }
    }

    const found = inMemoryDoctors.find(d => d.email.toLowerCase() === emailLC && d.password === password);
    if (found) {
      const token = `token_${found._id}_${Date.now()}`;
      return res.json({
        success: true,
        token,
        data: found,
        doctor: found,
      });
    }

    return res.status(401).json({ success: false, message: "Invalid email or password" });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

// 4. Update Doctor Profile / Schedule
app.put('/api/doctors/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const body = req.body;

    if (isMongoConnected) {
      const updated = await Doctor.findByIdAndUpdate(id, body, { new: true });
      if (updated) {
        const obj = updated.toObject();
        return res.json({ success: true, data: { ...obj, id: updated._id.toString(), _id: updated._id.toString() } });
      }
    }

    const index = inMemoryDoctors.findIndex(d => String(d._id) === String(id) || String(d.id) === String(id));
    if (index !== -1) {
      inMemoryDoctors[index] = { ...inMemoryDoctors[index], ...body };
      return res.json({ success: true, data: inMemoryDoctors[index] });
    }
    return res.status(404).json({ success: false, message: "Doctor not found" });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

// 5. Get Services
app.get('/api/services', async (req, res) => {
  try {
    if (isMongoConnected) {
      const services = await Service.find({});
      const data = services.map(s => {
        const obj = s.toObject();
        return { ...obj, id: s._id.toString(), _id: s._id.toString() };
      });
      return res.json({ success: true, data });
    }
    res.json({ success: true, data: inMemoryServices });
  } catch (e) {
    res.json({ success: true, data: inMemoryServices });
  }
});

// 6. Get Service by ID
app.get('/api/services/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (isMongoConnected) {
      const service = await Service.findById(id);
      if (service) {
        const obj = service.toObject();
        return res.json({ success: true, data: { ...obj, id: service._id.toString(), _id: service._id.toString() } });
      }
    }
    const found = inMemoryServices.find(s => String(s._id) === String(id) || String(s.id) === String(id));
    if (found) return res.json({ success: true, data: found });
    return res.status(404).json({ success: false, message: "Service not found" });
  } catch (e) {
    const found = inMemoryServices.find(s => String(s._id) === String(req.params.id) || String(s.id) === String(req.params.id));
    if (found) return res.json({ success: true, data: found });
    res.status(404).json({ success: false, message: "Service not found" });
  }
});

// 7. Create Doctor Appointment
app.post('/api/appointments', async (req, res) => {
  try {
    const body = req.body;
    if (isMongoConnected) {
      const appt = await Appointment.create(body);
      return res.status(201).json({ success: true, appointment: appt });
    }
    const newAppt = {
      _id: `appt_${Date.now()}`,
      id: `appt_${Date.now()}`,
      ...body,
      status: body.status || "Pending",
      payment: body.payment || { method: body.paymentMethod || "Cash", status: "Pending" },
      createdAt: new Date().toISOString(),
    };
    inMemoryAppointments.push(newAppt);
    res.status(201).json({ success: true, appointment: newAppt });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

// 8. Get Patient Doctor Appointments
app.get('/api/appointments/me', async (req, res) => {
  try {
    if (isMongoConnected) {
      const appointments = await Appointment.find({});
      return res.json({ success: true, appointments });
    }
    res.json({ success: true, appointments: inMemoryAppointments });
  } catch (e) {
    res.json({ success: true, appointments: inMemoryAppointments });
  }
});

// 9. Get Doctor Appointments by Doctor ID
app.get('/api/appointments/doctor/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (isMongoConnected) {
      const appointments = await Appointment.find({ doctorId: id });
      return res.json({ success: true, appointments });
    }
    const filtered = inMemoryAppointments.filter(a => String(a.doctorId) === String(id));
    res.json({ success: true, appointments: filtered });
  } catch (e) {
    res.json({ success: true, appointments: inMemoryAppointments });
  }
});

// 10. Update Appointment Status / Reschedule
app.put('/api/appointments/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const body = req.body;

    if (isMongoConnected) {
      const updated = await Appointment.findByIdAndUpdate(id, body, { new: true });
      if (updated) return res.json({ success: true, appointment: updated });
    }

    const index = inMemoryAppointments.findIndex(a => String(a._id) === String(id) || String(a.id) === String(id));
    if (index !== -1) {
      inMemoryAppointments[index] = { ...inMemoryAppointments[index], ...body };
      return res.json({ success: true, appointment: inMemoryAppointments[index] });
    }
    return res.status(404).json({ success: false, message: "Appointment not found" });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

// 11. Create Service Appointment
app.post('/api/service-appointments', async (req, res) => {
  try {
    const body = req.body;
    if (isMongoConnected) {
      const appt = await ServiceAppointment.create(body);
      return res.status(201).json({ success: true, appointment: appt });
    }
    const newAppt = {
      _id: `srv_appt_${Date.now()}`,
      id: `srv_appt_${Date.now()}`,
      ...body,
      status: body.status || "Pending",
      payment: body.payment || { method: body.paymentMethod || "Cash", status: "Pending" },
      createdAt: new Date().toISOString(),
    };
    inMemoryServiceAppointments.push(newAppt);
    res.status(201).json({ success: true, appointment: newAppt });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

// 12. Get Patient Service Appointments
app.get('/api/service-appointments/me', async (req, res) => {
  try {
    if (isMongoConnected) {
      const appointments = await ServiceAppointment.find({});
      return res.json({ success: true, appointments });
    }
    res.json({ success: true, appointments: inMemoryServiceAppointments });
  } catch (e) {
    res.json({ success: true, appointments: inMemoryServiceAppointments });
  }
});

// Health check root
app.get('/', (req, res) => {
  res.send('MediCare API is running');
});

// Start Server
const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/medicare';

mongoose.connect(MONGO_URI)
  .then(() => {
    isMongoConnected = true;
    console.log("Connected to MongoDB");
    seedData();
    app.listen(PORT, '127.0.0.1', () => console.log(`Backend running on http://127.0.0.1:${PORT}`));
  })
  .catch(err => {
    console.warn("MongoDB connection failed or not running. Operating in standalone in-memory mode.");
    app.listen(PORT, '127.0.0.1', () => console.log(`Backend running on http://127.0.0.1:${PORT} (In-Memory Mode)`));
  });
