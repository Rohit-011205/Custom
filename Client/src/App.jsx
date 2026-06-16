import { useState } from 'react'
import { Routes, Route, Navigate, BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import ProtectedRoute from './routes/ProtectedRoute.jsx'
import LoginPage from './pages/auth/LoginPage.jsx'
import RegisterPage from './pages/auth/RegisterPage.jsx'

import AdminLayout from './layouts/AdminLayout.jsx'
import ExhibitorLayout from './layouts/ExhibitorLayout.jsx'
import VisitorLayout from './layouts/VisitorLayout.jsx'

import AdminDashboard from './pages/admin/Dashboard.jsx'
import AdminExhibitions from './pages/admin/Exhibitions.jsx'
import AdminStalls from './pages/admin/Stalls.jsx'
import AdminBookings from './pages/admin/Bookings.jsx'
import AdminUsers from './pages/admin/Users.jsx'

import ExhibitorDashboard from './pages/exhibitor/Dashboard.jsx'
import ExhibitorExhibitions from './pages/exhibitor/Exhibitions'
import ExhibitorMyBookings from './pages/exhibitor/MyBookings.jsx'
import ExhibitorTicket from './pages/exhibitor/Ticket.jsx'

import VisitorDashboard from './pages/visitor/Dashboard'
import VisitorExhibitions from './pages/visitor/Exhibitions'

import ExpoEliteLanding from './pages/LandingPage.jsx'


import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/" element={<ExpoEliteLanding />} />

        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/exhibitions" element={<AdminExhibitions />} />
            <Route path="/admin/stalls" element={<AdminStalls />} />
            <Route path="/admin/bookings" element={<AdminBookings />} />
            <Route path="/admin/users" element={<AdminUsers />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['exhibitor']} />}>
          <Route element={<ExhibitorLayout />}>
            <Route path="/exhibitor" element={<ExhibitorDashboard />} />
            <Route path="/exhibitor/exhibitions" element={<ExhibitorExhibitions />} />
            <Route path="/exhibitor/my-bookings" element={<ExhibitorMyBookings />} />
            <Route path="/exhibitor/ticket/:id" element={<ExhibitorTicket />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={['visitor']} />}>
          <Route element={<VisitorLayout />}>
            <Route path="/visitor" element={<VisitorDashboard />} />
            <Route path="/visitor/exhibitions" element={<VisitorExhibitions />} />
          </Route>
        </Route>


      </Routes>



    </>
  )
}

export default App









