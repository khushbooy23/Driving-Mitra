import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

const initialSchools = [
  {
    id: 1,
    name: 'RoadMaster Driving Academy',
    ownerName: 'Rajesh Kumar',
    email: 'rajesh@roadmaster.com',
    phone: '+91 98765 43210',
    address: '45, MG Road, Bangalore, Karnataka',
    city: 'Bangalore',
    rating: 4.8,
    students: 120,
    image: '/car_sedan.png',
    description: 'Premier driving school with 15+ years of experience. We offer comprehensive training programs for all vehicle types.',
    priceRange: '₹5,000 - ₹12,000',
    courses: ['Car Training', 'Two Wheeler', 'Commercial Vehicle'],
    established: 2008
  },
  {
    id: 2,
    name: 'SafeDrive School of Motoring',
    ownerName: 'Priya Sharma',
    email: 'priya@safedrive.com',
    phone: '+91 87654 32109',
    address: '12, Park Street, Kolkata, West Bengal',
    city: 'Kolkata',
    rating: 4.6,
    students: 85,
    image: '/car_hatchback.png',
    description: 'Modern training facility with simulator-based learning. Expert trainers with police-verified backgrounds.',
    priceRange: '₹4,500 - ₹10,000',
    courses: ['Car Training', 'Two Wheeler'],
    established: 2012
  },
  {
    id: 3,
    name: 'DriveRight Training Center',
    ownerName: 'Amit Patel',
    email: 'amit@driveright.com',
    phone: '+91 76543 21098',
    address: '78, Ring Road, Ahmedabad, Gujarat',
    city: 'Ahmedabad',
    rating: 4.9,
    students: 200,
    image: '/car_suv.png',
    description: 'Award-winning driving school with the highest pass rate in the city. Professional trainers and modern fleet.',
    priceRange: '₹6,000 - ₹15,000',
    courses: ['Car Training', 'Two Wheeler', 'Commercial Vehicle', 'Highway Driving'],
    established: 2005
  },
  {
    id: 4,
    name: 'CityWheels Driving Institute',
    ownerName: 'Sneha Reddy',
    email: 'sneha@citywheels.com',
    phone: '+91 65432 10987',
    address: '22, Jubilee Hills, Hyderabad, Telangana',
    city: 'Hyderabad',
    rating: 4.7,
    students: 150,
    image: '/car_luxury.png',
    description: 'Luxury training experience with well-maintained fleet. Personalized training schedules and pick-up facility.',
    priceRange: '₹5,500 - ₹13,000',
    courses: ['Car Training', 'Two Wheeler', 'Automatic Car'],
    established: 2010
  }
];

const initialTrainers = [
  {
    id: 1,
    name: 'Vikram Singh',
    email: 'vikram@trainer.com',
    password: 'trainer123',
    phone: '+91 99887 76655',
    experience: '8 years',
    specialization: 'Car Training',
    schoolId: 1,
    schoolName: 'RoadMaster Driving Academy',
    avatar: '🧑‍🏫',
    rating: 4.9,
    completedRides: 340,
    status: 'active',
    licenseNo: 'KA-DL-2018-0045',
    bio: 'Passionate about road safety. Specialized in defensive driving techniques.'
  },
  {
    id: 2,
    name: 'Anjali Verma',
    email: 'anjali@trainer.com',
    password: 'trainer123',
    phone: '+91 88776 65544',
    experience: '5 years',
    specialization: 'Two Wheeler & Car',
    schoolId: 2,
    schoolName: 'SafeDrive School of Motoring',
    avatar: '👩‍🏫',
    rating: 4.7,
    completedRides: 210,
    status: 'active',
    licenseNo: 'WB-DL-2019-0123',
    bio: 'Certified driving instructor with a focus on building confidence in new drivers.'
  }
];

const initialOwners = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    email: 'owner@school.com',
    password: 'owner123',
    phone: '+91 98765 43210',
    schoolId: 1,
    schoolName: 'RoadMaster Driving Academy',
    avatar: '👨‍💼',
    joinedDate: '2008-03-15'
  }
];

const initialTrainees = [
  {
    id: 1,
    name: 'Arjun Mehta',
    email: 'trainee@test.com',
    password: 'trainee123',
    phone: '+91 77665 54433',
    schoolId: 1,
    schoolName: 'RoadMaster Driving Academy',
    trainerId: 1,
    trainerName: 'Vikram Singh',
    avatar: '👨‍🎓',
    enrollDate: '2024-01-10',
    course: 'Car Training',
    progress: 65,
    totalRides: 12,
    completedRides: 8
  }
];

const initialVehicles = [
  { id: 1, name: 'Maruti Swift', type: 'Hatchback', number: 'KA-01-AB-1234', schoolId: 1, status: 'available', image: '/car_hatchback.png' },
  { id: 2, name: 'Hyundai Verna', type: 'Sedan', number: 'KA-01-CD-5678', schoolId: 1, status: 'in-use', image: '/car_sedan.png' },
  { id: 3, name: 'Toyota Innova', type: 'SUV', number: 'WB-02-EF-9012', schoolId: 2, status: 'available', image: '/car_suv.png' },
  { id: 4, name: 'Honda City', type: 'Sedan', number: 'GJ-03-GH-3456', schoolId: 3, status: 'available', image: '/car_luxury.png' }
];

const initialRides = [
  { id: 1, traineeId: 1, traineeName: 'Arjun Mehta', trainerId: 1, trainerName: 'Vikram Singh', schoolId: 1, date: '2024-02-15', time: '10:00 AM', duration: '1 hour', status: 'completed', route: 'MG Road - Koramangala Circuit', vehicleId: 1, vehicleName: 'Maruti Swift', notes: 'Good progress on parallel parking' },
  { id: 2, traineeId: 1, traineeName: 'Arjun Mehta', trainerId: 1, trainerName: 'Vikram Singh', schoolId: 1, date: '2024-02-17', time: '11:00 AM', duration: '1.5 hours', status: 'completed', route: 'Indiranagar - Whitefield Highway', vehicleId: 2, vehicleName: 'Hyundai Verna', notes: 'Highway driving practice' },
  { id: 3, traineeId: 1, traineeName: 'Arjun Mehta', trainerId: 1, trainerName: 'Vikram Singh', schoolId: 1, date: '2024-02-20', time: '09:00 AM', duration: '1 hour', status: 'scheduled', route: 'City Center Loop', vehicleId: 1, vehicleName: 'Maruti Swift', notes: '' }
];

const initialMessages = [
  { id: 1, from: 'Vikram Singh', fromRole: 'trainer', to: 'Rajesh Kumar', toRole: 'owner', toId: 1, fromId: 1, subject: 'Leave Request', body: 'I would like to request leave for next Monday due to personal reasons.', date: '2024-02-18', read: false },
  { id: 2, from: 'Arjun Mehta', fromRole: 'trainee', to: 'Vikram Singh', toRole: 'trainer', toId: 1, fromId: 1, subject: 'Session Reschedule', body: 'Can we reschedule tomorrow\'s session to 3 PM instead of 11 AM?', date: '2024-02-19', read: false },
  { id: 3, from: 'Rajesh Kumar', fromRole: 'owner', to: 'Vikram Singh', toRole: 'trainer', toId: 1, fromId: 1, subject: 'New Trainee Assigned', body: 'A new trainee has been assigned to you. Please check the dashboard.', date: '2024-02-16', read: true }
];

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('drivingMitra_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [schools, setSchools] = useState(() => {
    const saved = localStorage.getItem('drivingMitra_schools');
    return saved ? JSON.parse(saved) : initialSchools;
  });

  const [trainers, setTrainers] = useState(() => {
    const saved = localStorage.getItem('drivingMitra_trainers');
    return saved ? JSON.parse(saved) : initialTrainers;
  });

  const [owners, setOwners] = useState(() => {
    const saved = localStorage.getItem('drivingMitra_owners');
    return saved ? JSON.parse(saved) : initialOwners;
  });

  const [trainees, setTrainees] = useState(() => {
    const saved = localStorage.getItem('drivingMitra_trainees');
    return saved ? JSON.parse(saved) : initialTrainees;
  });

  const [vehicles, setVehicles] = useState(() => {
    const saved = localStorage.getItem('drivingMitra_vehicles');
    return saved ? JSON.parse(saved) : initialVehicles;
  });

  const [rides, setRides] = useState(() => {
    const saved = localStorage.getItem('drivingMitra_rides');
    return saved ? JSON.parse(saved) : initialRides;
  });

  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('drivingMitra_messages');
    return saved ? JSON.parse(saved) : initialMessages;
  });

  const [feedbacks, setFeedbacks] = useState(() => {
    const saved = localStorage.getItem('drivingMitra_feedbacks');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'Rahul Joshi', message: 'Excellent training! Passed my driving test on the first attempt.', rating: 5, date: '2024-01-20' },
      { id: 2, name: 'Meera Nair', message: 'Very patient trainers. Great experience overall.', rating: 4, date: '2024-02-05' },
      { id: 3, name: 'Suresh Patel', message: 'Professional and well-organized driving school.', rating: 5, date: '2024-02-10' }
    ];
  });

  const [toast, setToast] = useState(null);

  // Persist state
  useEffect(() => { localStorage.setItem('drivingMitra_user', JSON.stringify(currentUser)); }, [currentUser]);
  useEffect(() => { localStorage.setItem('drivingMitra_schools', JSON.stringify(schools)); }, [schools]);
  useEffect(() => { localStorage.setItem('drivingMitra_trainers', JSON.stringify(trainers)); }, [trainers]);
  useEffect(() => { localStorage.setItem('drivingMitra_owners', JSON.stringify(owners)); }, [owners]);
  useEffect(() => { localStorage.setItem('drivingMitra_trainees', JSON.stringify(trainees)); }, [trainees]);
  useEffect(() => { localStorage.setItem('drivingMitra_vehicles', JSON.stringify(vehicles)); }, [vehicles]);
  useEffect(() => { localStorage.setItem('drivingMitra_rides', JSON.stringify(rides)); }, [rides]);
  useEffect(() => { localStorage.setItem('drivingMitra_messages', JSON.stringify(messages)); }, [messages]);
  useEffect(() => { localStorage.setItem('drivingMitra_feedbacks', JSON.stringify(feedbacks)); }, [feedbacks]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const login = (email, password, role) => {
    let user = null;
    if (role === 'owner') {
      user = owners.find(o => o.email === email && o.password === password);
    } else if (role === 'trainer') {
      user = trainers.find(t => t.email === email && t.password === password);
    } else if (role === 'trainee') {
      user = trainees.find(t => t.email === email && t.password === password);
    }
    if (user) {
      setCurrentUser({ ...user, role });
      showToast(`Welcome back, ${user.name}!`);
      return true;
    }
    showToast('Invalid credentials!', 'error');
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('drivingMitra_user');
    showToast('Logged out successfully');
  };

  const registerSchool = (schoolData) => {
    const newSchool = {
      ...schoolData,
      id: schools.length + 1,
      rating: 0,
      students: 0,
      image: ['/car_sedan.png', '/car_hatchback.png', '/car_suv.png', '/car_luxury.png'][Math.floor(Math.random() * 4)],
      established: new Date().getFullYear()
    };
    const newOwner = {
      id: owners.length + 1,
      name: schoolData.ownerName,
      email: schoolData.ownerEmail,
      password: schoolData.ownerPassword,
      phone: schoolData.ownerPhone,
      schoolId: newSchool.id,
      schoolName: newSchool.name,
      avatar: '👨‍💼',
      joinedDate: new Date().toISOString().split('T')[0]
    };
    setSchools(prev => [...prev, newSchool]);
    setOwners(prev => [...prev, newOwner]);
    showToast('School registered successfully!');
    return newSchool;
  };

  const registerTrainer = (trainerData) => {
    const newTrainer = {
      ...trainerData,
      id: trainers.length + 1,
      avatar: '🧑‍🏫',
      rating: 0,
      completedRides: 0,
      status: 'active'
    };
    setTrainers(prev => [...prev, newTrainer]);
    showToast('Trainer registered successfully!');
    return newTrainer;
  };

  const enrollTrainee = (traineeData) => {
    const newTrainee = {
      ...traineeData,
      id: trainees.length + 1,
      avatar: '👨‍🎓',
      enrollDate: new Date().toISOString().split('T')[0],
      progress: 0,
      totalRides: 0,
      completedRides: 0
    };
    setTrainees(prev => [...prev, newTrainee]);
    // Update school student count
    setSchools(prev => prev.map(s => s.id === traineeData.schoolId ? { ...s, students: s.students + 1 } : s));
    showToast('Enrolled successfully!');
    return newTrainee;
  };

  const updateProfile = (role, id, data) => {
    if (role === 'owner') {
      setOwners(prev => prev.map(o => o.id === id ? { ...o, ...data } : o));
    } else if (role === 'trainer') {
      setTrainers(prev => prev.map(t => t.id === id ? { ...t, ...data } : t));
    } else if (role === 'trainee') {
      setTrainees(prev => prev.map(t => t.id === id ? { ...t, ...data } : t));
    }
    setCurrentUser(prev => ({ ...prev, ...data }));
    showToast('Profile updated successfully!');
  };

  const addVehicle = (vehicleData) => {
    const newVehicle = {
      ...vehicleData,
      id: vehicles.length + 1,
      status: 'available',
      image: ['/car_sedan.png', '/car_hatchback.png', '/car_suv.png', '/car_luxury.png'][Math.floor(Math.random() * 4)]
    };
    setVehicles(prev => [...prev, newVehicle]);
    showToast('Vehicle added successfully!');
  };

  const removeVehicle = (id) => {
    setVehicles(prev => prev.filter(v => v.id !== id));
    showToast('Vehicle removed');
  };

  const assignTrainer = (traineeId, trainerId) => {
    const trainer = trainers.find(t => t.id === trainerId);
    setTrainees(prev => prev.map(t => t.id === traineeId ? { ...t, trainerId, trainerName: trainer?.name } : t));
    showToast('Trainer assigned successfully!');
  };

  const addRide = (rideData) => {
    const newRide = { ...rideData, id: rides.length + 1 };
    setRides(prev => [...prev, newRide]);
    showToast('Ride added!');
  };

  const completeRide = (rideId, notes) => {
    setRides(prev => prev.map(r => r.id === rideId ? { ...r, status: 'completed', notes: notes || r.notes } : r));
    showToast('Ride marked as completed!');
  };

  const sendMessage = (msgData) => {
    const newMsg = { ...msgData, id: messages.length + 1, date: new Date().toISOString().split('T')[0], read: false };
    setMessages(prev => [...prev, newMsg]);
    showToast('Message sent!');
  };

  const markMessageRead = (id) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, read: true } : m));
  };

  const addFeedback = (feedbackData) => {
    const newFeedback = { ...feedbackData, id: feedbacks.length + 1, date: new Date().toISOString().split('T')[0] };
    setFeedbacks(prev => [...prev, newFeedback]);
    showToast('Thank you for your feedback!');
  };

  const removeTrainerAccount = (id) => {
    setTrainers(prev => prev.filter(t => t.id !== id));
    showToast('Trainer account removed');
  };

  return (
    <AppContext.Provider value={{
      currentUser, setCurrentUser, login, logout,
      schools, setSchools, registerSchool,
      trainers, setTrainers, registerTrainer, removeTrainerAccount,
      owners, setOwners,
      trainees, setTrainees, enrollTrainee,
      vehicles, setVehicles, addVehicle, removeVehicle,
      rides, setRides, addRide, completeRide,
      messages, setMessages, sendMessage, markMessageRead,
      feedbacks, setFeedbacks, addFeedback,
      updateProfile, assignTrainer,
      toast, showToast
    }}>
      {children}
      {toast && (
        <div className={`toast ${toast.type === 'error' ? 'toast-error' : toast.type === 'info' ? 'toast-info' : ''}`}>
          {toast.type === 'success' ? '✅' : toast.type === 'error' ? '❌' : 'ℹ️'} {toast.message}
        </div>
      )}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
