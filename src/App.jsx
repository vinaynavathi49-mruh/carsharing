import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Providers
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { CarProvider } from './context/CarContext';
import { BookingProvider } from './context/BookingContext';
import { SceneProvider } from './context/SceneContext';

// Layouts
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';
import AuthLayout from './layouts/AuthLayout';

// Public Pages
import Home from './pages/public/Home';
import ExploreCars from './pages/public/ExploreCars';
import CarDetails from './pages/public/CarDetails';
import HowItWorks from './pages/public/HowItWorks';
import BecomeHost from './pages/public/BecomeHost';
import About from './pages/public/About';
import Contact from './pages/public/Contact';
import Login from './pages/public/Login';
import Register from './pages/public/Register';
import AuthCallback from './pages/public/AuthCallback';

// Guest Dashboard Pages
import GuestDashboard from './pages/guest/GuestDashboard';
import MyBookings from './pages/guest/MyBookings';
import BookingDetails from './pages/guest/BookingDetails';
import SavedCars from './pages/guest/SavedCars';
import GuestMessages from './pages/guest/GuestMessages';
import GuestProfile from './pages/guest/GuestProfile';
import NotificationsPage from './pages/guest/NotificationsPage';

// Host Dashboard Pages
import HostDashboard from './pages/host/HostDashboard';
import MyCars from './pages/host/MyCars';
import AddCar from './pages/host/AddCar';
import EditCar from './pages/host/EditCar';
import HostBookings from './pages/host/HostBookings';
import Earnings from './pages/host/Earnings';
import HostReviews from './pages/host/HostReviews';
import HostProfile from './pages/host/HostProfile';

// Admin Dashboard Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageUsers from './pages/admin/ManageUsers';
import ManageCars from './pages/admin/ManageCars';
import ManageBookings from './pages/admin/ManageBookings';
import Reports from './pages/admin/Reports';

// Access control
import RoleGuard from './components/common/RoleGuard';

export default function App() {
  return (
    <ThemeProvider>
      <SceneProvider>
      <ToastProvider>
        <AuthProvider>
          <CarProvider>
            <BookingProvider>
              <BrowserRouter>
                <Routes>
                  {/* Public Pages */}
                  <Route element={<MainLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/explore" element={<ExploreCars />} />
                    <Route path="/car/:id" element={<CarDetails />} />
                    <Route path="/how-it-works" element={<HowItWorks />} />
                    <Route path="/become-host" element={<BecomeHost />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                  </Route>

                  {/* Cinematic Auth Pages */}
                  <Route element={<AuthLayout />}>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                  </Route>

                  {/* OAuth popup callback */}
                  <Route path="/auth/callback" element={<AuthCallback />} />

                  {/* Guest Portal */}
                  <Route path="/guest" element={<RoleGuard allowedRoles={['guest']}><DashboardLayout /></RoleGuard>}>
                    <Route index element={<GuestDashboard />} />
                    <Route path="bookings" element={<MyBookings />} />
                    <Route path="booking/:id" element={<BookingDetails />} />
                    <Route path="saved" element={<SavedCars />} />
                    <Route path="messages" element={<GuestMessages />} />
                    <Route path="profile" element={<GuestProfile />} />
                    <Route path="notifications" element={<NotificationsPage />} />
                  </Route>

                  {/* Host Portal */}
                  <Route path="/host" element={<RoleGuard allowedRoles={['host']}><DashboardLayout /></RoleGuard>}>
                    <Route index element={<HostDashboard />} />
                    <Route path="my-cars" element={<MyCars />} />
                    <Route path="add-car" element={<AddCar />} />
                    <Route path="edit-car/:id" element={<EditCar />} />
                    <Route path="bookings" element={<HostBookings />} />
                    <Route path="earnings" element={<Earnings />} />
                    <Route path="reviews" element={<HostReviews />} />
                    <Route path="profile" element={<HostProfile />} />
                    <Route path="messages" element={<GuestMessages />} />
                  </Route>

                  {/* Admin Portal */}
                  <Route path="/admin" element={<RoleGuard allowedRoles={['admin']}><DashboardLayout /></RoleGuard>}>
                    <Route index element={<AdminDashboard />} />
                    <Route path="users" element={<ManageUsers />} />
                    <Route path="cars" element={<ManageCars />} />
                    <Route path="bookings" element={<ManageBookings />} />
                    <Route path="reports" element={<Reports />} />
                  </Route>

                  {/* Fallback */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </BrowserRouter>
            </BookingProvider>
          </CarProvider>
        </AuthProvider>
      </ToastProvider>
      </SceneProvider>
    </ThemeProvider>
  );
}
