// Mock Data for CareStep Premium Healthcare Portal (Indian Context)

// User's default mock coordinates (Bengaluru Centered)
export const DEFAULT_USER_COORDS = { lat: 12.9716, lng: 77.5946 };

export const mockDoctors = [
  {
    id: 1,
    name: "Dr. Sarah Jenkins",
    photo: null,
    specialization: "General Physician",
    experience: 12,
    languages: ["English", "Hindi", "Kannada"],
    charges: 1200,
    availability: "Mon - Fri, 09:00 AM - 05:00 PM",
    rating: 4.9,
    reviewsCount: 142,
    lat: 12.9788, // ~0.8 km away
    lng: 77.5980,
    isApproved: true,
    reviews: [
      { id: 101, reviewer: "Michael D.", rating: 5, comment: "Very professional and arrived on time. Explained the diagnosis clearly.", date: "2026-05-20" },
      { id: 102, reviewer: "Eleanor P.", rating: 4.8, comment: "Excellent home visit. Highly recommended.", date: "2026-05-18" }
    ]
  },
  {
    id: 2,
    name: "Dr. Ramesh Sharma",
    photo: null,
    specialization: "Pediatrician",
    experience: 8,
    languages: ["English", "Hindi", "Marathi"],
    charges: 1500,
    availability: "Mon - Sat, 08:00 AM - 04:00 PM",
    rating: 4.8,
    reviewsCount: 96,
    lat: 12.9690, // ~0.4 km away
    lng: 77.6020,
    isApproved: true,
    reviews: [
      { id: 103, reviewer: "David L.", rating: 5, comment: "Amazing with kids. Made my daughter feel very comfortable.", date: "2026-05-22" }
    ]
  },
  {
    id: 3,
    name: "Dr. Priya Nair",
    photo: null,
    specialization: "Geriatrician",
    experience: 15,
    languages: ["English", "Hindi", "Malayalam", "Kannada"],
    charges: 1800,
    availability: "Tue - Fri, 10:00 AM - 06:00 PM",
    rating: 5.0,
    reviewsCount: 88,
    lat: 12.9850, // ~1.8 km away
    lng: 77.5850,
    isApproved: true,
    reviews: [
      { id: 104, reviewer: "Robert K.", rating: 5, comment: "The best doctor for elder care. Understood my father's symptoms thoroughly.", date: "2026-05-15" }
    ]
  },
  {
    id: 4,
    name: "Dr. Amit Patel",
    photo: null,
    specialization: "Cardiologist",
    experience: 18,
    languages: ["English", "Hindi", "Gujarati"],
    charges: 2200,
    availability: "Mon & Wed, 01:00 PM - 07:00 PM",
    rating: 4.7,
    reviewsCount: 112,
    lat: 12.9580, // ~2.1 km away
    lng: 77.6170,
    isApproved: false, // Needs admin approval in dashboard
    reviews: []
  }
];

export const mockCaretakers = [
  {
    id: 1,
    name: "Rajesh Pillai",
    photo: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=300",
    skills: ["Mobility Assistance", "Dementia Care", "First Aid", "Pill Dispensing"],
    languages: ["English", "Hindi", "Tamil"],
    experience: 7,
    certifications: ["Certified Nursing Assistant (CNA)", "CPR Certified"],
    pricing: { daily: 800, weekly: 5000, monthly: 18000 },
    specialization: "Elderly Companion & Mobility",
    isAvailable: true,
    rating: 4.9,
    reviewsCount: 64,
    lat: 12.9750,
    lng: 77.5920,
    isApproved: true,
    reviews: [
      { id: 201, reviewer: "Carol S.", rating: 5, comment: "Rajesh has been a blessing. He takes great care of my grandpa.", date: "2026-05-14" }
    ]
  },
  {
    id: 2,
    name: "Anita Desai",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300",
    skills: ["Alzheimer Care", "Physical Therapy Support", "Cooking", "Catheter Management"],
    languages: ["English", "Hindi", "Marathi"],
    experience: 10,
    certifications: ["Registered Nurse (RN) background", "BLS Certified"],
    pricing: { daily: 1200, weekly: 7500, monthly: 28000 },
    specialization: "Dementia & Medical Care",
    isAvailable: true,
    rating: 5.0,
    reviewsCount: 92,
    lat: 12.9650,
    lng: 77.6090,
    isApproved: true,
    reviews: [
      { id: 202, reviewer: "James W.", rating: 5, comment: "Exceptional clinical care for my mother. Incredibly patient.", date: "2026-05-19" }
    ]
  },
  {
    id: 3,
    name: "Lakshmi Murthy",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300",
    skills: ["Daily Exercise Support", "Meal Prep", "Medication Tracking", "Bathing Support"],
    languages: ["English", "Kannada", "Telugu"],
    experience: 5,
    certifications: ["Caregiver Alliance Certified", "First Aid Certified"],
    pricing: { daily: 700, weekly: 4500, monthly: 16000 },
    specialization: "Companion Care & Nutrition",
    isAvailable: false, // Currently Hired
    rating: 4.7,
    reviewsCount: 45,
    lat: 12.9880,
    lng: 77.5840,
    isApproved: true,
    reviews: [
      { id: 203, reviewer: "Anna M.", rating: 4.5, comment: "Very cheerful personality, my grandmother loved her conversations.", date: "2026-05-11" }
    ]
  },
  {
    id: 4,
    name: "Thomas George",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300",
    skills: ["Post-Stroke Care", "Vitals Monitoring", "Wound Care", "Wheelchair Support"],
    languages: ["English", "Malayalam", "Tamil"],
    experience: 9,
    certifications: ["Licensed Practical Nurse (LPN)"],
    pricing: { daily: 1100, weekly: 7000, monthly: 25000 },
    specialization: "Post-Stroke Recovery",
    isAvailable: true,
    rating: 4.8,
    reviewsCount: 31,
    lat: 12.9600,
    lng: 77.6200,
    isApproved: false, // Needs admin approval
    reviews: []
  }
];

export const mockBloodBanks = [
  {
    id: 1,
    name: "Bengaluru Central Blood Bank",
    address: "St. Mark's Road, Ashok Nagar, Bengaluru, KA 560001",
    contact: "+91 80 5550 0190",
    lat: 12.9755, // ~0.8 km
    lng: 77.6020,
    isOpen: true,
    stock: {
      "A+": 12.5, "A-": 4.2, "B+": 9.8, "B-": 2.1,
      "AB+": 5.4, "AB-": 1.5, "O+": 22.0, "O-": 0.8 // Urgent O- low!
    }
  },
  {
    id: 2,
    name: "Indian Red Cross Society - Indiranagar",
    address: "100 Feet Rd, Hal 2nd Stage, Indiranagar, Bengaluru, KA 560038",
    contact: "+91 80 5550 0245",
    lat: 12.9782, // ~1.5 km
    lng: 77.6412,
    isOpen: true,
    stock: {
      "A+": 18.0, "A-": 6.5, "B+": 11.2, "B-": 3.8,
      "AB+": 4.0, "AB-": 2.2, "O+": 15.4, "O-": 4.1
    }
  },
  {
    id: 3,
    name: "Koramangala Blood Repository",
    address: "80 Feet Rd, 4th Block, Koramangala, Bengaluru, KA 560034",
    contact: "+91 80 5550 0312",
    lat: 12.9352, // ~1.8 km
    lng: 77.6244,
    isOpen: false,
    stock: {
      "A+": 8.5, "A-": 2.0, "B+": 6.2, "B-": 1.1,
      "AB+": 2.5, "AB-": 0.5, "O+": 9.0, "O-": 0.0 // Completely out of O-
    }
  }
];

export const mockDonors = [
  { id: 1, name: "Devendra Mehta", bloodGroup: "O-", contact: "+91 98860 12345", lat: 12.9740, lng: 77.5990, lastDonationDate: "2026-02-14", eligible: true },
  { id: 2, name: "Soumya Reddy", bloodGroup: "A+", contact: "+91 99000 54321", lat: 12.9705, lng: 77.5950, lastDonationDate: "2026-05-01", eligible: false }, // Donated recently
  { id: 3, name: "Lokesh Venkat", bloodGroup: "B-", contact: "+91 98450 67890", lat: 12.9800, lng: 77.6150, lastDonationDate: "2025-12-10", eligible: true }
];

export const mockAppointments = [
  {
    id: 501,
    serviceType: "doctor",
    serviceId: 1, // Dr. Sarah Jenkins
    patientName: "Dilip Mehta",
    patientAge: 68,
    symptoms: "Minor joint stiffness and routine checkup.",
    address: "Apt 302, Prestige Heights, MG Road, Bengaluru",
    date: "2026-05-26",
    time: "10:00 AM",
    isEmergency: false,
    status: "confirmed" // 'pending', 'confirmed', 'completed', 'cancelled'
  },
  {
    id: 502,
    serviceType: "caretaker",
    serviceId: 2, // Anita Desai
    patientName: "Meera Sen",
    patientAge: 78,
    symptoms: "Requires elderly cognitive care.",
    address: "Villa 14, Sobha Tulip, Koramangala, Bengaluru",
    date: "2026-05-25", // Starts today
    time: "08:00 AM",
    isEmergency: false,
    status: "confirmed"
  }
];

export const mockBloodRequests = [
  {
    id: 601,
    patientName: "Alok Kapur",
    bloodGroup: "O-",
    urgencyLevel: "emergency",
    status: "pending",
    contact: "+91 94480 76543",
    lat: 12.9716,
    lng: 77.5946,
    requestedAt: "2026-05-24T23:30:00Z"
  }
];

export const mockEmergencyAlerts = [
  {
    id: 701,
    lat: 12.9716,
    lng: 77.5946,
    phone: "+91 80 2222 0108",
    type: "SOS",
    status: "dispatched",
    timestamp: "2026-05-24T23:55:00Z"
  }
];
