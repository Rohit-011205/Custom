import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

const navItems = [
  { label: 'Dashboard',   path: '/exhibitor' },
  { label: 'Exhibitions', path: '/exhibitor/exhibitions' },
  { label: 'My Bookings', path: '/exhibitor/my-bookings' },
]

const ExhibitorLayout = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f5f0e8' }}>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed', inset: 0, zIndex: 20,
            backgroundColor: 'rgba(44,36,22,0.4)',
          }}
        />
      )}

      {/* Sidebar */}
      <aside style={{
        width: '240px',
        minWidth: '240px',
        backgroundColor: '#2c2416',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        position: 'sticky',
        top: 0,
        alignSelf: 'flex-start',
        overflowY: 'auto',
      }}>
        {/* Logo */}
        <div style={{ padding: '2rem', borderBottom: '1px solid #3d3220' }}>
          <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.25rem', color: '#f5f0e8', letterSpacing: '0.05em' }}>
            Expo<em>Elite</em>
          </span>
          <p style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#9c8e78', marginTop: '0.25rem' }}>
            Exhibitor Portal
          </p>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '1.5rem 1rem' }}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/exhibitor'}
              style={({ isActive }) => ({
                display: 'block',
                padding: '0.75rem 1rem',
                fontSize: '0.65rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                marginBottom: '0.25rem',
                transition: 'all 0.2s',
                backgroundColor: isActive ? '#3d3220' : 'transparent',
                color: isActive ? '#f5f0e8' : '#9c8e78',
                borderLeft: isActive ? '2px solid #7a8c5c' : '2px solid transparent',
                fontWeight: isActive ? '500' : '400',
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* User */}
        <div style={{ padding: '1.5rem 2rem', borderTop: '1px solid #3d3220' }}>
          <p style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#9c8e78', marginBottom: '0.25rem' }}>
            Signed in as
          </p>
          <p style={{ fontSize: '0.875rem', color: '#f5f0e8', marginBottom: '0.25rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {user?.name}
          </p>
          {user?.companyName && (
            <p style={{ fontSize: '0.75rem', color: '#9c8e78', marginBottom: '1rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {user.companyName}
            </p>
          )}
          <button
            onClick={handleLogout}
            style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#9c8e78', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            onMouseEnter={(e) => (e.target.style.color = '#f5f0e8')}
            onMouseLeave={(e) => (e.target.style.color = '#9c8e78')}
          >
            Sign Out →
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>

        {/* Header */}
        <header style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '1.25rem 2rem',
          borderBottom: '1px solid #c8b99a',
          backgroundColor: '#f5f0e8',
          position: 'sticky', top: 0, zIndex: 10,
        }}>
          <div />
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <span style={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#9c8e78' }}>
              {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
            <div style={{
              width: '2rem', height: '2rem', borderRadius: '50%',
              backgroundColor: '#2c2416', color: '#f5f0e8',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.75rem', fontWeight: '500',
            }}>
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, padding: '2rem' }}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default ExhibitorLayout