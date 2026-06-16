import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import useAuth from '../hooks/useAuth'

const navItems = [
  { label: 'Dashboard',    path: '/admin' },
  { label: 'Exhibitions',  path: '/admin/exhibitions' },
  { label: 'Stalls',       path: '/admin/stalls' },
  { label: 'Bookings',     path: '/admin/bookings' },
  { label: 'Users',        path: '/admin/users' },
]

const AdminLayout = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#fcfaf7' }}>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden backdrop-blur-sm"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)' }}
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar - High Contrast Onyx & Gold */}
      <aside
        className={`fixed top-0 left-0 h-full z-50 flex flex-col transition-all duration-500 ease-in-out
          lg:translate-x-0 lg:static lg:z-auto
          ${sidebarOpen ? 'translate-x-0 w-[300px]' : '-translate-x-full lg:w-[280px]'}`}
        style={{ 
          backgroundColor: '#0a0a0a', // Pure deep charcoal for high contrast
          boxShadow: '10px 0 30px rgba(0,0,0,0.3)' 
        }}
      >
        {/* Logo Section */}
        <div className="px-10 py-14 border-b border-white/5">
          <span className="font-serif text-3xl tracking-tighter" style={{ color: '#ffffff' }}>
            Expo<em style={{ color: '#d4af37', fontStyle: 'normal', fontWeight: '300' }}>Elite</em>
          </span>
          <div className="flex items-center gap-2 mt-4">
            <span className="w-4 h-[1px] bg-[#d4af37]"></span>
            <p className="text-[9px] tracking-[0.5em] uppercase font-bold text-[#d4af37] opacity-80">
              Admin Panel
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-12 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/admin'}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `group relative flex items-center px-8 py-4 text-[10px] tracking-[0.3em] uppercase transition-all duration-300 ${
                  isActive 
                    ? 'text-[#ffffff] font-bold' 
                    : 'text-[#888888] hover:text-[#ffffff]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {/* Hover/Active Indicator */}
                  <div 
                    className={`absolute left-0 w-1 transition-all duration-300 ${isActive ? 'h-6 bg-[#d4af37]' : 'h-0 bg-white/20 group-hover:h-4'}`} 
                  />
                  
                  <span className={isActive ? 'translate-x-2' : 'group-hover:translate-x-2 transition-transform'}>
                    {item.label}
                  </span>
                  
                  {isActive && (
                    <motion.span 
                      layoutId="nav-glow"
                      className="absolute inset-0 bg-gradient-to-r from-[#d4af37]/10 to-transparent -z-10" 
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Bottom User Profile */}
        <div 
          className="px-10 py-10 border-t border-white/5" 
          style={{ backgroundColor: '#050505' }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-[#d4af37] flex items-center justify-center text-[#0a0a0a] font-bold text-xs">
              {user?.name?.charAt(0) || 'A'}
            </div>
            <div>
              <p className="text-[10px] tracking-widest text-[#555] uppercase font-bold">Operator</p>
              <p className="text-sm font-serif text-white">{user?.name || 'Super Admin'}</p>
            </div>
          </div>
          
          <button
            onClick={handleLogout}
            className="w-full py-3 border border-[#d4af37]/30 text-[10px] tracking-[0.2em] uppercase font-bold text-[#d4af37] hover:bg-[#d4af37] hover:text-black transition-all duration-300"
          >
            Terminate Session
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header */}
        <header
          className="flex items-center justify-between px-10 py-8 border-b"
          style={{ backgroundColor: '#ffffff', borderColor: '#eeeae0' }}
        >
          <button
            className="lg:hidden flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase border border-black/10 px-4 py-2"
            onClick={() => setSidebarOpen(true)}
          >
            <span className="text-lg">≡</span> Menu
          </button>

          <div className="hidden lg:block">
             <h2 className="text-[10px] tracking-[0.3em] uppercase font-bold text-black/20">
               Global System Status: <span className="text-green-600">Active</span>
             </h2>
          </div>

          <div className="flex items-center gap-8">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-[10px] tracking-widest uppercase font-bold text-black/40">Current Date</span>
              <span className="text-[12px] tracking-tighter uppercase font-medium text-black">
                {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
              </span>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <main className="flex-1 p-8 lg:p-14 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout