import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import useAuth from '../../hooks/useAuth'
import { getExhibitionsApi } from '../../api/exhibitionApi'
import { getAllBookingsApi } from '../../api/bookingApi'

// --- Sub-Components ---

const StatCard = ({ label, value, sub, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="p-6 border transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
    style={{ 
      backgroundColor: '#f8f6f0', // Slightly lighter than background for depth
      borderColor: '#c8b99a',
      boxShadow: '0 4px 20px -10px rgba(44, 36, 22, 0.1)'
    }}
  >
    <p className="text-[10px] font-bold tracking-[0.2em] uppercase mb-4" style={{ color: '#9c8e78' }}>
      {label}
    </p>
    <p className="font-serif text-4xl font-light mb-2" style={{ color: '#2c2416' }}>
      {value}
    </p>
    <div className="flex items-center gap-2">
      <span className="w-4 h-[1px]" style={{ backgroundColor: '#c8b99a' }}></span>
      <p className="text-xs italic tracking-wide" style={{ color: '#9c8e78' }}>
        {sub}
      </p>
    </div>
  </motion.div>
)

const statusColors = {
  draft:     { bg: '#f5f0e8', text: '#9c8e78', border: '#c8b99a' },
  published: { bg: '#f0f4ea', text: '#5a7a3a', border: '#a0b880' },
  ongoing:   { bg: '#eaf0f8', text: '#3a5a7a', border: '#80a0c8' },
  completed: { bg: '#f0eaf8', text: '#5a3a7a', border: '#a080c8' },
  cancelled: { bg: '#faf0f0', text: '#7a3a3a', border: '#c88080' },
}

const StatusBadge = ({ status }) => {
  const c = statusColors[status] || statusColors.draft
  return (
    <span
      className="px-2.5 py-0.5 text-[10px] font-semibold tracking-tighter uppercase border rounded-sm"
      style={{ backgroundColor: c.bg, color: c.text, borderColor: c.border }}
    >
      {status}
    </span>
  )
}

// --- Main Component ---

const AdminDashboard = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [exhibitions, setExhibitions] = useState([])
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [exRes, bkRes] = await Promise.all([
          getExhibitionsApi(),
          getAllBookingsApi(),
        ])
        setExhibitions(exRes.data.exhibitions || [])
        setBookings(bkRes.data.bookings || [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const totalRevenue = bookings
    .filter((b) => b.payment?.status === 'paid')
    .reduce((sum, b) => sum + (b.payment?.amount || 0), 0)

  const confirmedBookings = bookings.filter((b) => b.status === 'confirmed').length
  const pendingBookings   = bookings.filter((b) => b.status === 'pending').length
  const activeExhibitions = exhibitions.filter((e) =>
    ['published', 'ongoing'].includes(e.status)
  ).length

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96 space-y-4">
        <div className="w-12 h-12 border-t-2 border-[#2c2416] rounded-full animate-spin"></div>
        <p className="text-[10px] tracking-[0.3em] uppercase opacity-60">Initializing Dashboard</p>
      </div>
    )
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="max-w-7xl mx-auto pb-20"
    >
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <p className="text-[10px] font-bold tracking-[0.3em] uppercase mb-3" style={{ color: '#9c8e78' }}>
            Administrative Portal
          </p>
          <h1 className="font-serif text-5xl font-light" style={{ color: '#2c2416' }}>
            Welcome, {user?.name?.split(' ')[0]}
          </h1>
        </div>
        
        {/* Quick Action Button */}
        <button
          onClick={() => navigate('/admin/exhibitions')}
          className="group flex items-center gap-3 px-6 py-3 border transition-all duration-300"
          style={{ borderColor: '#2c2416', backgroundColor: '#2c2416', color: '#f5f0e8' }}
        >
          <span className="text-xs font-bold tracking-widest uppercase">New Exhibition</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        <StatCard label="Live Events" value={activeExhibitions} sub={`of ${exhibitions.length} total`} delay={0.1} />
        <StatCard label="New Requests" value={pendingBookings} sub="awaiting review" delay={0.2} />
        <StatCard label="Confirmed" value={confirmedBookings} sub="booked stalls" delay={0.3} />
        <StatCard label="Gross Revenue" value={`₹${totalRevenue.toLocaleString('en-IN')}`} sub="total earnings" delay={0.4} />
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Left Column: Recent Exhibitions (Takes 2/3 space) */}
        <div className="lg:col-span-2">
          <SectionHeader title="Recent Exhibitions" onViewAll={() => navigate('/admin/exhibitions')} />
          <div className="overflow-hidden border border-[#c8b99a] bg-white/50 backdrop-blur-sm">
            {exhibitions.length === 0 ? (
              <EmptyState message="No exhibitions found" />
            ) : (
              <table className="w-full text-left border-collapse">
                <thead style={{ backgroundColor: '#ede8de' }}>
                  <tr>
                    {['Exhibition', 'Venue', 'Status'].map((h) => (
                      <th key={h} className="px-6 py-4 text-[10px] font-bold tracking-widest uppercase text-[#9c8e78] border-b border-[#c8b99a]">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {exhibitions.slice(0, 5).map((ex) => (
                    <tr 
                      key={ex._id} 
                      onClick={() => navigate('/admin/exhibitions')}
                      className="group cursor-pointer hover:bg-[#fcfaf7] transition-colors border-b border-[#eeeae0]"
                    >
                      <td className="px-6 py-4">
                        <p className="text-sm font-medium text-[#2c2416] group-hover:underline underline-offset-4 decoration-[#c8b99a]">
                          {ex.title}
                        </p>
                        <p className="text-[10px] text-[#9c8e78] mt-1">
                          {new Date(ex.startDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}
                        </p>
                      </td>
                      <td className="px-6 py-4 text-sm text-[#9c8e78]">{ex.venue}</td>
                      <td className="px-6 py-4"><StatusBadge status={ex.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Right Column: Recent Bookings Activity Feed */}
        <div className="lg:col-span-1">
          <SectionHeader title="Latest Bookings" onViewAll={() => navigate('/admin/bookings')} />
          <div className="space-y-4">
            {bookings.slice(0, 5).map((bk) => (
              <div 
                key={bk._id}
                className="p-4 border border-[#c8b99a] hover:bg-[#ede8de] transition-colors cursor-pointer flex justify-between items-start"
                onClick={() => navigate('/admin/bookings')}
              >
                <div>
                  <p className="text-sm font-bold text-[#2c2416]">{bk.exhibitor?.name}</p>
                  <p className="text-[10px] uppercase tracking-tighter text-[#9c8e78] mt-0.5">
                    {bk.exhibition?.title} • Stall {bk.stall?.stallNumber}
                  </p>
                </div>
                <StatusBadge status={bk.status} />
              </div>
            ))}
            {bookings.length === 0 && <p className="text-center py-10 text-xs italic text-[#9c8e78]">No recent activity</p>}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// --- Internal UI Helpers ---

const SectionHeader = ({ title, onViewAll }) => (
  <div className="flex items-center justify-between mb-6 border-b border-[#c8b99a] pb-2">
    <h2 className="font-serif text-xl font-light text-[#2c2416]">{title}</h2>
    <button 
      onClick={onViewAll}
      className="text-[10px] font-bold tracking-widest uppercase text-[#9c8e78] hover:text-[#2c2416] transition-colors"
    >
      View All
    </button>
  </div>
)

const EmptyState = ({ message }) => (
  <div className="p-12 text-center bg-[#ede8de]/30">
    <p className="font-serif text-lg text-[#9c8e78]">{message}</p>
  </div>
)

export default AdminDashboard