import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import Feedback from './pages/Feedback';
import Login from './pages/Login';
import RegisterSchool from './pages/RegisterSchool';
import RegisterTrainer from './pages/RegisterTrainer';
import Enroll from './pages/Enroll';

// Owner Pages
import OwnerHome from './pages/owner/OwnerHome';
import OwnerEditProfile from './pages/owner/OwnerEditProfile';
import OwnerViewRides from './pages/owner/OwnerViewRides';
import OwnerAssignTrainer from './pages/owner/OwnerAssignTrainer';
import OwnerInbox from './pages/owner/OwnerInbox';
import OwnerVehicles from './pages/owner/OwnerVehicles';
import OwnerTrainers from './pages/owner/OwnerTrainers';

// Trainer Pages
import TrainerHome from './pages/trainer/TrainerHome';
import TrainerEditProfile from './pages/trainer/TrainerEditProfile';
import TrainerRideLog from './pages/trainer/TrainerRideLog';
import TrainerCompleteRide from './pages/trainer/TrainerCompleteRide';
import TrainerInbox from './pages/trainer/TrainerInbox';
import TrainerTips from './pages/trainer/TrainerTips';

// Trainee Pages
import TraineeHome from './pages/trainee/TraineeHome';
import TraineeEditProfile from './pages/trainee/TraineeEditProfile';
import TraineeCompose from './pages/trainee/TraineeCompose';
import TraineeInbox from './pages/trainee/TraineeInbox';
import TraineeTrainerDetails from './pages/trainee/TraineeTrainerDetails';

function ProtectedRoute({ children, role }) {
  const { currentUser } = useApp();
  if (!currentUser) return <Navigate to="/login" replace />;
  if (currentUser.role !== role) return <Navigate to="/" replace />;
  return children;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/feedback" element={<Feedback />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register-school" element={<RegisterSchool />} />
      <Route path="/register-trainer" element={<RegisterTrainer />} />
      <Route path="/enroll" element={<Enroll />} />

      {/* Owner Routes */}
      <Route path="/owner" element={<ProtectedRoute role="owner"><OwnerHome /></ProtectedRoute>} />
      <Route path="/owner/edit-profile" element={<ProtectedRoute role="owner"><OwnerEditProfile /></ProtectedRoute>} />
      <Route path="/owner/view-rides" element={<ProtectedRoute role="owner"><OwnerViewRides /></ProtectedRoute>} />
      <Route path="/owner/assign-trainer" element={<ProtectedRoute role="owner"><OwnerAssignTrainer /></ProtectedRoute>} />
      <Route path="/owner/inbox" element={<ProtectedRoute role="owner"><OwnerInbox /></ProtectedRoute>} />
      <Route path="/owner/vehicles" element={<ProtectedRoute role="owner"><OwnerVehicles /></ProtectedRoute>} />
      <Route path="/owner/trainers" element={<ProtectedRoute role="owner"><OwnerTrainers /></ProtectedRoute>} />

      {/* Trainer Routes */}
      <Route path="/trainer" element={<ProtectedRoute role="trainer"><TrainerHome /></ProtectedRoute>} />
      <Route path="/trainer/edit-profile" element={<ProtectedRoute role="trainer"><TrainerEditProfile /></ProtectedRoute>} />
      <Route path="/trainer/ride-log" element={<ProtectedRoute role="trainer"><TrainerRideLog /></ProtectedRoute>} />
      <Route path="/trainer/complete-ride" element={<ProtectedRoute role="trainer"><TrainerCompleteRide /></ProtectedRoute>} />
      <Route path="/trainer/inbox" element={<ProtectedRoute role="trainer"><TrainerInbox /></ProtectedRoute>} />
      <Route path="/trainer/tips" element={<ProtectedRoute role="trainer"><TrainerTips /></ProtectedRoute>} />

      {/* Trainee Routes */}
      <Route path="/trainee" element={<ProtectedRoute role="trainee"><TraineeHome /></ProtectedRoute>} />
      <Route path="/trainee/edit-profile" element={<ProtectedRoute role="trainee"><TraineeEditProfile /></ProtectedRoute>} />
      <Route path="/trainee/compose" element={<ProtectedRoute role="trainee"><TraineeCompose /></ProtectedRoute>} />
      <Route path="/trainee/inbox" element={<ProtectedRoute role="trainee"><TraineeInbox /></ProtectedRoute>} />
      <Route path="/trainee/trainer-details" element={<ProtectedRoute role="trainee"><TraineeTrainerDetails /></ProtectedRoute>} />

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  );
}
