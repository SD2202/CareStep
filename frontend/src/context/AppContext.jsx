import React, { createContext, useState, useEffect } from 'react';
import {
  mockDoctors,
  mockCaretakers,
  mockBloodBanks,
  mockDonors,
  mockAppointments,
  mockBloodRequests,
  mockEmergencyAlerts,
  DEFAULT_USER_COORDS
} from '../data/mockData';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // DB Models State
  const [doctors, setDoctors] = useState(mockDoctors);
  const [caretakers, setCaretakers] = useState(mockCaretakers);
  const [bloodBanks, setBloodBanks] = useState(mockBloodBanks);
  const [donors, setDonors] = useState(mockDonors);
  const [bloodRequests, setBloodRequests] = useState(mockBloodRequests);
  const [emergencyAlerts, setEmergencyAlerts] = useState(mockEmergencyAlerts);
  const [appointments, setAppointments] = useState(mockAppointments);

  // App Settings / Routing State
  const [currentPage, setCurrentPage] = useState('landing'); // 'landing', 'services', 'user-dashboard', 'admin-dashboard', 'login'
  const [servicesActiveTab, setServicesActiveTab] = useState('doctors'); // 'doctors', 'caretakers', 'blood-bank'
  const [userCoords, setUserCoords] = useState(DEFAULT_USER_COORDS);

  // Authentication State
  const [currentUser, setCurrentUser] = useState(null);
  const [currentRole, setCurrentRole] = useState(null); // 'user', 'doctor', 'nurse', 'blood_bank', 'admin'
  const [notifications, setNotifications] = useState([
    { id: 1, type: 'alert', title: 'O- Blood Shortage', message: 'Bengaluru Central Blood Bank is running low on O- blood. Consider donating.', time: '10 mins ago', read: false },
    { id: 2, type: 'info', title: 'Welcome to CareStep', message: 'Access premium clinical checkups & caretaker services direct to your home.', time: '1 hour ago', read: true }
  ]);

  // Elder Care routines & medications tracking state (stored per caregiver hire)
  const [elderRoutines, setElderRoutines] = useState({
    1: [
      { id: 1, task: "Morning Vital checkup", time: "08:30 AM", completed: true },
      { id: 2, task: "Short walk in the garden", time: "11:00 AM", completed: false },
      { id: 3, task: "Healthy lunch preparation", time: "01:00 PM", completed: false },
      { id: 4, task: "Evening memory game", time: "05:00 PM", completed: false }
    ],
    2: [
      { id: 1, task: "Gentle physical therapy", time: "09:00 AM", completed: true },
      { id: 2, task: "Bathing & dressing assist", time: "10:30 AM", completed: true },
      { id: 3, task: "Nutritious lunch prep", time: "12:30 PM", completed: false },
      { id: 4, task: "Blood pressure reading", time: "04:00 PM", completed: false }
    ]
  });

  const [elderMedications, setElderMedications] = useState({
    1: [
      { id: 1, name: "Atorvastatin (Cholesterol)", dosage: "10mg", time: "09:00 AM", taken: true },
      { id: 2, name: "Metoprolol (Blood Pressure)", dosage: "25mg", time: "01:00 PM", taken: false },
      { id: 3, name: "Donepezil (Cognitive)", dosage: "5mg", time: "08:00 PM", taken: false }
    ],
    2: [
      { id: 1, name: "Levodopa (Parkinson's)", dosage: "100mg", time: "08:00 AM", taken: true },
      { id: 2, name: "Aspirin (Heart Care)", dosage: "81mg", time: "12:00 PM", taken: false },
      { id: 3, name: "Levodopa (Parkinson's)", dosage: "100mg", time: "04:00 PM", taken: false }
    ]
  });

  // Helper: Haversine distance formula (in km) between userCoords and targetCoords
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of the earth in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) *
        Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c; // Distance in km
    return parseFloat(d.toFixed(1));
  };

  // Add notification helper
  const addNotification = (type, title, message) => {
    const newNotif = {
      id: Date.now(),
      type,
      title,
      message,
      time: 'Just now',
      read: false
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  // --- API SIMULATIONS ---

  // 1. Book Home Doctor
  const bookDoctor = (details) => {
    const newAppointment = {
      id: Date.now(),
      serviceType: 'doctor',
      serviceId: details.doctorId,
      patientName: details.patientName,
      patientAge: parseInt(details.patientAge),
      symptoms: details.symptoms,
      address: details.address || '',
      date: details.date,
      time: details.time,
      isEmergency: details.isEmergency,
      status: 'confirmed'
    };

    setAppointments((prev) => [newAppointment, ...prev]);
    const doctor = doctors.find(d => d.id === details.doctorId);
    
    addNotification(
      details.isEmergency ? 'alert' : 'info',
      `${details.isEmergency ? 'Emergency ' : ''}Doctor Booking Confirmed`,
      `${doctor.name} will visit ${details.patientName} on ${details.date} at ${details.time}.`
    );

    // Simulate doctor en route updates for emergency visits
    if (details.isEmergency) {
      setTimeout(() => {
        addNotification('info', 'Doctor Dispatched', `${doctor.name} is on the way to your location.`);
      }, 5000);
    }
  };

  // 2. Hire Caretaker
  const hireCaretaker = (details) => {
    const newAppointment = {
      id: Date.now(),
      serviceType: 'caretaker',
      serviceId: details.caretakerId,
      patientName: details.patientName,
      patientAge: parseInt(details.patientAge),
      symptoms: `Care contract duration: ${details.duration}`,
      date: details.startDate,
      time: '08:00 AM',
      isEmergency: false,
      status: 'confirmed'
    };

    setAppointments((prev) => [newAppointment, ...prev]);

    // Mark caretaker as unavailable
    setCaretakers((prev) =>
      prev.map(c => c.id === details.caretakerId ? { ...c, isAvailable: false } : c)
    );

    // Initialize default elder care logs if missing
    if (!elderRoutines[details.caretakerId]) {
      setElderRoutines(prev => ({
        ...prev,
        [details.caretakerId]: [
          { id: 1, task: "Morning Vitals & Pulse check", time: "08:30 AM", completed: false },
          { id: 2, task: "Light therapeutic exercises", time: "10:30 AM", completed: false },
          { id: 3, task: "Prepared balanced meal", time: "01:00 PM", completed: false },
          { id: 4, task: "Evening safety walkthrough", time: "06:30 PM", completed: false }
        ]
      }));
    }

    if (!elderMedications[details.caretakerId]) {
      setElderMedications(prev => ({
        ...prev,
        [details.caretakerId]: [
          { id: 1, name: "Prescribed Multivitamin", dosage: "1 tablet", time: "09:00 AM", taken: false },
          { id: 2, name: "Calcium Supplement", dosage: "500mg", time: "02:00 PM", taken: false }
        ]
      }));
    }

    const caretaker = caretakers.find(c => c.id === details.caretakerId);
    addNotification('info', 'Caretaker Hired Successfully', `${caretaker.name} is scheduled starting ${details.startDate}.`);
  };

  // 3. Request Elderly Medication/Routine Updates
  const toggleRoutineTask = (caretakerId, taskId) => {
    setElderRoutines(prev => ({
      ...prev,
      [caretakerId]: prev[caretakerId].map(t => t.id === taskId ? { ...t, completed: !t.completed } : t)
    }));
  };

  const toggleMedication = (caretakerId, medId) => {
    setElderMedications(prev => ({
      ...prev,
      [caretakerId]: prev[caretakerId].map(m => m.id === medId ? { ...m, taken: !m.taken } : m)
    }));
  };

  const addMedication = (caretakerId, name, dosage, time) => {
    const newMed = {
      id: Date.now(),
      name,
      dosage,
      time,
      taken: false
    };
    setElderMedications(prev => ({
      ...prev,
      [caretakerId]: [...(prev[caretakerId] || []), newMed]
    }));
  };

  // 4. Emergency SOS Trigger
  const triggerSOS = (type) => {
    const newAlert = {
      id: Date.now(),
      lat: userCoords.lat,
      lng: userCoords.lng,
      phone: "112 (Dispatched)",
      type: type, // 'SOS', 'ambulance', 'doctor'
      status: 'dispatched',
      timestamp: new Date().toISOString()
    };

    setEmergencyAlerts(prev => [newAlert, ...prev]);

    addNotification('alert', '🚨 EMERGENCY ALERT ISSUED', `SOS request initiated. GPS coordinates locked: ${userCoords.lat}, ${userCoords.lng}. Assistance is being dispatched.`);

    // Mock Admin dispatch loop
    setTimeout(() => {
      addNotification('info', 'Emergency Dispatched', `Ambulance Unit #412 has been dispatched and is estimated to arrive in 6 mins.`);
    }, 4000);
  };

  // 5. Blood Requests & Donations
  const submitBloodRequest = (details) => {
    const newRequest = {
      id: Date.now(),
      patientName: details.patientName,
      bloodGroup: details.bloodGroup,
      urgencyLevel: details.urgencyLevel,
      status: 'pending',
      contact: details.contact,
      lat: userCoords.lat,
      lng: userCoords.lng,
      requestedAt: new Date().toISOString()
    };

    setBloodRequests(prev => [newRequest, ...prev]);
    addNotification('alert', `Urgent Blood Requested: ${details.bloodGroup}`, `Emergency broadcast sent to nearby matching donors for ${details.patientName}.`);

    // Match donors simulation
    setTimeout(() => {
      const match = donors.filter(d => d.bloodGroup === details.bloodGroup && d.eligible);
      if (match.length > 0) {
        addNotification('info', 'Blood Donor Matched', `${match.length} potential matching donors have been notified.`);
        setBloodRequests(prev => prev.map(r => r.id === newRequest.id ? { ...r, status: 'matched' } : r));
      }
    }, 5000);
  };

  // Home Donation Scheduling
  const bookHomeDonation = (details) => {
    const newAppointment = {
      id: Date.now(),
      serviceType: 'donation',
      serviceId: 999, // Static code for donation
      patientName: details.donorName,
      patientAge: parseInt(details.donorAge),
      symptoms: `Blood Group: ${details.bloodGroup} | Donation at home`,
      date: details.date,
      time: details.time,
      isEmergency: false,
      status: 'confirmed'
    };

    setAppointments(prev => [newAppointment, ...prev]);

    // Create donor record
    const newDonor = {
      id: Date.now(),
      name: details.donorName,
      bloodGroup: details.bloodGroup,
      contact: details.contact,
      lat: userCoords.lat,
      lng: userCoords.lng,
      lastDonationDate: details.date,
      eligible: true
    };
    setDonors(prev => [newDonor, ...prev]);

    addNotification('info', 'Donation Appt Scheduled', `Our medical technician will visit on ${details.date} at ${details.time} for blood collection.`);
  };

  // 6. Admin approval functions
  const approveDoctor = (id) => {
    setDoctors(prev => prev.map(d => d.id === id ? { ...d, isApproved: true } : d));
    const doc = doctors.find(d => d.id === id);
    addNotification('info', 'Doctor Approved', `Dr. ${doc?.name || ''} has been approved and added to active search.`);
  };

  const approveCaretaker = (id) => {
    setCaretakers(prev => prev.map(c => c.id === id ? { ...c, isApproved: true } : c));
    const care = caretakers.find(c => c.id === id);
    addNotification('info', 'Caretaker Approved', `${care?.name || ''} is now active for hire.`);
  };

  const resolveSOS = (id) => {
    setEmergencyAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'resolved' } : a));
    addNotification('info', 'SOS Resolved', 'Emergency alert has been marked as resolved.');
  };

  const fulfillBloodRequest = (id) => {
    setBloodRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'fulfilled' } : r));
    const req = bloodRequests.find(r => r.id === id);
    // Increase stock of that blood type in Bengaluru Central bank as mock contribution
    if (req) {
      setBloodBanks(prev => prev.map(bb => {
        if (bb.id === 1) {
          const updatedStock = { ...bb.stock };
          updatedStock[req.bloodGroup] = parseFloat((updatedStock[req.bloodGroup] + 0.5).toFixed(1));
          return { ...bb, stock: updatedStock };
        }
        return bb;
      }));
    }
    addNotification('info', 'Blood Request Fulfilled', 'Blood bag dispatched and request completed.');
  };

  // Clear/Read Notifications
  const markNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  // Geolocation API Simulation (Updating mock coordinates to trigger recalculations)
  const setMockUserLocation = (lat, lng) => {
    setUserCoords({ lat, lng });
    addNotification('info', 'Location Updated', `Current search location changed to: ${lat.toFixed(4)}, ${lng.toFixed(4)}.`);
  };

  // Auth Operations
  const login = (email, password) => {
    if (email === 'admin@carestep.com' && password === 'password123') {
      setCurrentUser({ name: 'System Operations', email });
      setCurrentRole('admin');
      setCurrentPage('admin-dashboard');
      addNotification('info', 'Logged In', 'Welcome back, Administrator.');
      return true;
    }
    if (email === 'donald@carestep.com' && password === 'password123') {
      setCurrentUser({ id: 501, name: 'Donald Carter', email, age: 68 });
      setCurrentRole('user');
      setCurrentPage('user-dashboard');
      addNotification('info', 'Logged In', 'Welcome back, Donald Carter.');
      return true;
    }
    if (email === 'sarah@carestep.com' && password === 'password123') {
      const doc = doctors.find(d => d.id === 1);
      setCurrentUser(doc);
      setCurrentRole('doctor');
      setCurrentPage('user-dashboard');
      addNotification('info', 'Logged In', 'Welcome back, Dr. Sarah Jenkins.');
      return true;
    }
    if (email === 'anita@carestep.com' && password === 'password123') {
      const care = caretakers.find(c => c.id === 2);
      setCurrentUser(care);
      setCurrentRole('nurse');
      setCurrentPage('user-dashboard');
      addNotification('info', 'Logged In', 'Welcome back, Anita Desai.');
      return true;
    }
    if (email === 'metro@carestep.com' && password === 'password123') {
      const bank = bloodBanks.find(b => b.id === 1);
      setCurrentUser(bank);
      setCurrentRole('blood_bank');
      setCurrentPage('user-dashboard');
      addNotification('info', 'Logged In', 'Welcome back, Bengaluru Central Blood Bank.');
      return true;
    }
    return false;
  };

  const loginAsRole = (role, profileId) => {
    if (role === 'admin') {
      setCurrentUser({ name: 'System Operations', email: 'admin@carestep.com' });
      setCurrentRole('admin');
      setCurrentPage('admin-dashboard');
      addNotification('info', 'Admin Quick Login', 'Logged in as Administrator.');
    } else if (role === 'user') {
      setCurrentUser({ id: 501, name: 'Donald Carter', email: 'donald@carestep.com', age: 68 });
      setCurrentRole('user');
      setCurrentPage('user-dashboard');
      addNotification('info', 'User Quick Login', 'Logged in as Donald Carter.');
    } else if (role === 'doctor') {
      const doc = doctors.find(d => d.id === profileId);
      setCurrentUser(doc);
      setCurrentRole('doctor');
      setCurrentPage('user-dashboard');
      addNotification('info', 'Doctor Quick Login', `Logged in as ${doc.name}.`);
    } else if (role === 'nurse') {
      const care = caretakers.find(c => c.id === profileId);
      setCurrentUser(care);
      setCurrentRole('nurse');
      setCurrentPage('user-dashboard');
      addNotification('info', 'Nurse Quick Login', `Logged in as ${care.name}.`);
    } else if (role === 'blood_bank') {
      const bank = bloodBanks.find(b => b.id === profileId);
      setCurrentUser(bank);
      setCurrentRole('blood_bank');
      setCurrentPage('user-dashboard');
      addNotification('info', 'Blood Bank Quick Login', `Logged in as ${bank.name}.`);
    }
  };

  const registerUser = (details) => {
    const { role, email, fullName } = details;
    const newId = Date.now();

    if (role === 'doctor') {
      const newDoc = {
        id: newId,
        name: `Dr. ${fullName}`,
        photo: null,
        specialization: details.specialization,
        experience: parseInt(details.experience) || 5,
        languages: ["English", "Hindi", "Kannada"],
        charges: parseInt(details.charges) || 1200,
        availability: "Mon - Fri, 09:00 AM - 05:00 PM",
        rating: 5.0,
        reviewsCount: 0,
        lat: 12.9716 + (Math.random() - 0.5) * 0.04,
        lng: 77.5946 + (Math.random() - 0.5) * 0.04,
        isApproved: false, // Needs admin approval
        reviews: []
      };
      setDoctors(prev => [...prev, newDoc]);
      addNotification('info', 'Registration Received', `Dr. ${fullName} has registered. Verification pending admin review.`);
      setCurrentUser(newDoc);
      setCurrentRole('doctor');
      setCurrentPage('user-dashboard');
    } 
    else if (role === 'nurse') {
      const newNurse = {
        id: newId,
        name: fullName,
        photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300",
        skills: ["First Aid", "Vitals Checking", details.specialization],
        languages: ["English", "Hindi", "Kannada"],
        experience: parseInt(details.experience) || 5,
        experience_years: parseInt(details.experience) || 5,
        certifications: [details.certification],
        pricing: { daily: parseInt(details.rate) || 800, weekly: (parseInt(details.rate) || 800) * 6, monthly: (parseInt(details.rate) || 800) * 22 },
        specialization: details.specialization,
        isAvailable: true,
        rating: 5.0,
        reviewsCount: 0,
        lat: 12.9716 + (Math.random() - 0.5) * 0.04,
        lng: 77.5946 + (Math.random() - 0.5) * 0.04,
        isApproved: false,
        reviews: []
      };
      setCaretakers(prev => [...prev, newNurse]);
      addNotification('info', 'Registration Received', `Nurse ${fullName} has registered. Certification screening active.`);
      setCurrentUser(newNurse);
      setCurrentRole('nurse');
      setCurrentPage('user-dashboard');
    }
    else if (role === 'blood_bank') {
      const newBank = {
        id: newId,
        name: fullName,
        address: details.address,
        contact: details.contact,
        lat: 12.9716 + (Math.random() - 0.5) * 0.04,
        lng: 77.5946 + (Math.random() - 0.5) * 0.04,
        isOpen: true,
        stock: {
          "A+": 5.0, "A-": 2.0, "B+": 5.0, "B-": 1.0,
          "AB+": 2.0, "AB-": 1.0, "O+": 5.0, "O-": 1.0
        }
      };
      setBloodBanks(prev => [...prev, newBank]);
      addNotification('info', 'Blood Repository Setup', `${fullName} added to live match boards.`);
      setCurrentUser(newBank);
      setCurrentRole('blood_bank');
      setCurrentPage('user-dashboard');
    }
    else { // 'user'
      const newUser = {
        id: newId,
        name: fullName,
        email: email,
        age: parseInt(details.age) || 30,
        bloodGroup: details.bloodGroup || 'O+'
      };
      setCurrentUser(newUser);
      setCurrentRole('user');
      setCurrentPage('user-dashboard');
      addNotification('info', 'Welcome to CareStep', `Account created successfully for ${fullName}.`);
    }
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    setCurrentRole(null);
    setCurrentPage('landing');
    addNotification('info', 'Logged Out', 'You have been successfully logged out.');
  };

  // Dedicated Dashboards Operations
  const advanceAppointmentStep = (id) => {
    setAppointments(prev => prev.map(appt => {
      if (appt.id === id) {
        const currentStep = appt.trackingStep || (appt.status === 'completed' ? 4 : appt.status === 'confirmed' ? 2 : 1);
        if (currentStep < 4) {
          const nextStep = currentStep + 1;
          const nextStatus = nextStep === 4 ? 'completed' : 'confirmed';
          return { ...appt, trackingStep: nextStep, status: nextStatus };
        }
      }
      return appt;
    }));
  };

  const updateBloodStock = (bankId, bloodGroup, amount) => {
    setBloodBanks(prev => prev.map(bb => {
      if (bb.id === bankId) {
        const updatedStock = { ...bb.stock };
        updatedStock[bloodGroup] = Math.max(0, parseFloat(parseFloat(amount).toFixed(1)));
        return { ...bb, stock: updatedStock };
      }
      return bb;
    }));
  };

  return (
    <AppContext.Provider value={{
      doctors,
      caretakers,
      bloodBanks,
      donors,
      bloodRequests,
      emergencyAlerts,
      appointments,
      elderRoutines,
      elderMedications,
      
      currentPage,
      setCurrentPage,
      servicesActiveTab,
      setServicesActiveTab,
      userCoords,
      setMockUserLocation,
      notifications,
      markNotificationsRead,
      clearNotifications,
      
      // Calculations
      calculateDistance,
      
      // APIs
      bookDoctor,
      hireCaretaker,
      toggleRoutineTask,
      toggleMedication,
      addMedication,
      triggerSOS,
      submitBloodRequest,
      bookHomeDonation,
      
      // Admin APIs
      approveDoctor,
      approveCaretaker,
      resolveSOS,
      fulfillBloodRequest,
      
      // Auth Exports
      currentUser,
      currentRole,
      login,
      loginAsRole,
      logout,
      registerUser,
      
      // Portal Actions
      advanceAppointmentStep,
      updateBloodStock
    }}>
      {children}
    </AppContext.Provider>
  );
};
