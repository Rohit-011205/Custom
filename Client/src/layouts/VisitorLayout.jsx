import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

const navItems = [
  { label: 'Dashboard',   path: '/visitor' },
  { label: 'Exhibitions', path: '/visitor/exhibitions' },
]

const VisitorLayout = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#f5f0e8' }}>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 lg:hidden"
          style={{ backgroundColor: 'rgba(44, 36, 22, 0.3)' }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full z-30 flex flex-col transition-transform duration-300
          lg:translate-x-0 lg:static lg:z-auto
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
        style={{ width: '240px', backgroundColor: '#2c2416', minHeight: '100vh' }}
      >
        <div className="px-8 py-8 border-b" style={{ borderColor: '#3d3220' }}>
          <span className="font-serif text-xl tracking-wide" style={{ color: '#f5f0e8' }}>
            Expo<em>Elite</em>
          </span>
          <p className="text-xs tracking-widest uppercase mt-1" style={{ color: '#9c8e78' }}>
            Visitor Access
          </p>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/visitor'}
              className={({ isActive }) =>
                `block px-4 py-3 text-xs tracking-widest uppercase transition-all duration-200 ${
                  isActive ? 'font-medium' : ''
                }`
              }
              style={({ isActive }) => ({
                backgroundColor: isActive ? '#3d3220' : 'transparent',
                color: isActive ? '#f5f0e8' : '#9c8e78',
                borderLeft: isActive ? '2px solid #7a8c5c' : '2px solid transparent',
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="px-8 py-6 border-t" style={{ borderColor: '#3d3220' }}>
          <p className="text-xs tracking-widest uppercase mb-1" style={{ color: '#9c8e78' }}>
            Signed in as
          </p>
          <p className="text-sm mb-4 truncate" style={{ color: '#f5f0e8' }}>
            {user?.name}
          </p>
          <button
            onClick={handleLogout}
            className="text-xs tracking-widest uppercase transition-colors"
            style={{ color: '#9c8e78' }}
            onMouseEnter={(e) => (e.target.style.color = '#f5f0e8')}
            onMouseLeave={(e) => (e.target.style.color = '#9c8e78')}
          >
            Sign Out →
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header
          className="flex items-center justify-between px-8 py-5 border-b"
          style={{ backgroundColor: '#f5f0e8', borderColor: '#c8b99a' }}
        >
          <button
            className="lg:hidden text-xs tracking-widest uppercase"
            style={{ color: '#9c8e78' }}
            onClick={() => setSidebarOpen(true)}
          >
            ☰ Menu
          </button>

          <div className="hidden lg:block" />

          <div className="flex items-center gap-6">
            <span className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>
              {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium"
              style={{ backgroundColor: '#2c2416', color: '#f5f0e8' }}
            >
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default VisitorLayout