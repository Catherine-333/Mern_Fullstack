import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AdminLayout from '../layouts/AdminLayout'
import DashboardLayout from '../layouts/DashboardLayout'
import MainLayout from '../layouts/MainLayout'
import AboutPage from '../pages/AboutPage'
import AdminBookingsPage from '../pages/AdminBookingsPage'
import AdminDashboardPage from '../pages/AdminDashboardPage'
import AdminSpacesPage from '../pages/AdminSpacesPage'
import AdminUsersPage from '../pages/AdminUsersPage'
import BookingConfirmationPage from '../pages/BookingConfirmationPage'
import BookingPage from '../pages/BookingPage'
import ExplorePage from '../pages/ExplorePage'
import HowItWorksPage from '../pages/HowItWorksPage'
import LandingPage from '../pages/LandingPage'
import LoginPage from '../pages/LoginPage'
import MapPage from '../pages/MapPage'
import MyBookingsPage from '../pages/MyBookingsPage'
import NotFoundPage from '../pages/NotFoundPage'
import PaymentPage from '../pages/PaymentPage'
import RegisterPage from '../pages/RegisterPage'
import SpaceDetailsPage from '../pages/SpaceDetailsPage'
import StudyPlannerPage from '../pages/StudyPlannerPage'
import UserDashboardPage from '../pages/UserDashboardPage'
import ProtectedRoute from './ProtectedRoute'

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Pages */}
        <Route element={<MainLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/spaces/:id" element={<SpaceDetailsPage />} />
          <Route path="/book/:id" element={<BookingPage />} />
          <Route
            path="/payment"
            element={
              <ProtectedRoute>
                <PaymentPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/booking-confirmation/:bookingId"
            element={
              <ProtectedRoute>
                <BookingConfirmationPage />
              </ProtectedRoute>
            }
          />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Protected User Dashboard */}
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<UserDashboardPage />} />
          <Route path="/my-bookings" element={<MyBookingsPage />} />
          <Route path="/study-planner" element={<StudyPlannerPage />} />
        </Route>

        {/* Protected Admin Dashboard */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute requireAdmin>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboardPage />} />
          <Route path="spaces" element={<AdminSpacesPage />} />
          <Route path="bookings" element={<AdminBookingsPage />} />
          <Route path="users" element={<AdminUsersPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
