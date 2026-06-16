import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'
import { getMyBookingsApi } from '../../api/bookingApi'
import { getExhibitionsApi } from '../../api/exhibitionApi'

const statusColors = {
  pending:   { bg: '#f5f0e8', text: '#9c8e78', border: '#c8b99a' },
  confirmed: { bg: '#f0f4ea', text: '#5a7a3a', border: '#a0b880' },
  cancelled: { bg: '#faf0f0', text: '#7a3a3a', border: '#c88080' },
  rejected:  { bg: '#f0eaf8', text: '#5a3a7a', border: '#a080c8' },
}

const StatusBadge = ({ status }) => {
  const c = statusColors[status] || statusColors.pending
  return (
    <span
      className="px-3 py-1 text-xs tracking-widest uppercase border"
      style={{ backgroundColor: c.bg, color: c.text, borderColor: c.border }}
    >
      {status}
    </span>
  )
}

const ExhibitorDashboard = () => {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [bookings, setBookings]       = useState([])
  const [exhibitions, setExhibitions] = useState([])
  const [loading, setLoading]         = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bkRes, exRes] = await Promise.all([
          getMyBookingsApi(),
          getExhibitionsApi(),
        ])
        setBookings(bkRes.data.bookings || [])
        setExhibitions(exRes.data.exhibitions || [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const activeBooking   = bookings.find((b) => b.status === 'confirmed')
  const pendingBooking  = bookings.find((b) => b.status === 'pending')
  const openExhibitions = exhibitions.filter((e) => ['published', 'ongoing'].includes(e.status))

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>Loading...</p>
      </div>
    )
  }

  return (
    <div>
      {/* Greeting */}
      <div className="mb-10">
        <p className="text-xs tracking-widest uppercase mb-2" style={{ color: '#9c8e78' }}>
          Exhibitor Portal
        </p>
        <h1 className="font-serif text-4xl font-light" style={{ color: '#2c2416' }}>
          Welcome, {user?.name?.split(' ')[0]}
        </h1>
        {user?.companyName && (
          <p className="text-sm mt-1" style={{ color: '#9c8e78' }}>{user.companyName}</p>
        )}
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
        <div className="p-6 border" style={{ backgroundColor: '#ede8de', borderColor: '#c8b99a' }}>
          <p className="text-xs tracking-widest uppercase mb-3" style={{ color: '#9c8e78' }}>
            Total Bookings
          </p>
          <p className="font-serif text-4xl font-light" style={{ color: '#2c2416' }}>
            {bookings.length}
          </p>
        </div>
        <div className="p-6 border" style={{ backgroundColor: '#ede8de', borderColor: '#c8b99a' }}>
          <p className="text-xs tracking-widest uppercase mb-3" style={{ color: '#9c8e78' }}>
            Confirmed
          </p>
          <p className="font-serif text-4xl font-light" style={{ color: '#2c2416' }}>
            {bookings.filter((b) => b.status === 'confirmed').length}
          </p>
        </div>
        <div className="p-6 border" style={{ backgroundColor: '#ede8de', borderColor: '#c8b99a' }}>
          <p className="text-xs tracking-widest uppercase mb-3" style={{ color: '#9c8e78' }}>
            Open Exhibitions
          </p>
          <p className="font-serif text-4xl font-light" style={{ color: '#2c2416' }}>
            {openExhibitions.length}
          </p>
        </div>
      </div>

      {/* Active booking alert */}
      {activeBooking && (
        <div
          className="mb-10 p-6 border flex items-center justify-between"
          style={{ backgroundColor: '#f0f4ea', borderColor: '#a0b880' }}
        >
          <div>
            <p className="text-xs tracking-widest uppercase mb-1" style={{ color: '#5a7a3a' }}>
              Active Booking
            </p>
            <p className="font-serif text-xl" style={{ color: '#2c2416' }}>
              {activeBooking.exhibition?.title}
            </p>
            <p className="text-sm mt-1" style={{ color: '#9c8e78' }}>
              Stall {activeBooking.stall?.stallNumber} · {activeBooking.stall?.zone || 'no zone'} · ₹{activeBooking.payment?.amount?.toLocaleString('en-IN')}
            </p>
          </div>
          <button
            onClick={() => navigate(`/exhibitor/ticket/${activeBooking._id}`)}
            className="px-6 py-3 text-xs tracking-widest uppercase transition-all"
            style={{ backgroundColor: '#2c2416', color: '#f5f0e8' }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = '#7a8c5c')}
            onMouseLeave={(e) => (e.target.style.backgroundColor = '#2c2416')}
          >
            View Ticket →
          </button>
        </div>
      )}

      {/* Pending booking alert */}
      {pendingBooking && !activeBooking && (
        <div
          className="mb-10 p-6 border"
          style={{ backgroundColor: '#f5f0e8', borderColor: '#c8b99a' }}
        >
          <p className="text-xs tracking-widest uppercase mb-1" style={{ color: '#9c8e78' }}>
            Pending Approval
          </p>
          <p className="font-serif text-xl" style={{ color: '#2c2416' }}>
            {pendingBooking.exhibition?.title}
          </p>
          <p className="text-sm mt-1" style={{ color: '#9c8e78' }}>
            Stall {pendingBooking.stall?.stallNumber} — awaiting admin confirmation
          </p>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Recent bookings */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl font-light" style={{ color: '#2c2416' }}>
              My Bookings
            </h2>
            <button
              onClick={() => navigate('/exhibitor/my-bookings')}
              className="text-xs tracking-widest uppercase transition-colors"
              style={{ color: '#9c8e78' }}
              onMouseEnter={(e) => (e.target.style.color = '#2c2416')}
              onMouseLeave={(e) => (e.target.style.color = '#9c8e78')}
            >
              View All →
            </button>
          </div>

          {bookings.length === 0 ? (
            <div
              className="p-10 border text-center"
              style={{ borderColor: '#c8b99a', backgroundColor: '#ede8de' }}
            >
              <p className="font-serif text-xl mb-2" style={{ color: '#2c2416' }}>No bookings yet</p>
              <p className="text-xs tracking-widest uppercase mb-6" style={{ color: '#9c8e78' }}>
                Browse exhibitions to book a stall
              </p>
              <button
                onClick={() => navigate('/exhibitor/exhibitions')}
                className="px-6 py-3 text-xs tracking-widest uppercase"
                style={{ backgroundColor: '#2c2416', color: '#f5f0e8' }}
              >
                Browse Exhibitions →
              </button>
            </div>
          ) : (
            <div className="border" style={{ borderColor: '#c8b99a' }}>
              {bookings.slice(0, 4).map((bk) => (
                <div
                  key={bk._id}
                  className="px-6 py-4 border-b flex items-center justify-between transition-colors cursor-pointer"
                  style={{ borderColor: '#c8b99a' }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#ede8de')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                  onClick={() => navigate('/exhibitor/my-bookings')}
                >
                  <div>
                    <p className="text-sm font-medium" style={{ color: '#2c2416' }}>
                      {bk.exhibition?.title}
                    </p>
                    <p className="text-xs mt-1" style={{ color: '#9c8e78' }}>
                      Stall {bk.stall?.stallNumber} · ₹{bk.payment?.amount?.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <StatusBadge status={bk.status} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Open exhibitions */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl font-light" style={{ color: '#2c2416' }}>
              Open Exhibitions
            </h2>
            <button
              onClick={() => navigate('/exhibitor/exhibitions')}
              className="text-xs tracking-widest uppercase transition-colors"
              style={{ color: '#9c8e78' }}
              onMouseEnter={(e) => (e.target.style.color = '#2c2416')}
              onMouseLeave={(e) => (e.target.style.color = '#9c8e78')}
            >
              View All →
            </button>
          </div>

          {openExhibitions.length === 0 ? (
            <div
              className="p-10 border text-center"
              style={{ borderColor: '#c8b99a', backgroundColor: '#ede8de' }}
            >
              <p className="font-serif text-xl" style={{ color: '#2c2416' }}>
                No open exhibitions
              </p>
              <p className="text-xs tracking-widest uppercase mt-2" style={{ color: '#9c8e78' }}>
                Check back soon
              </p>
            </div>
          ) : (
            <div className="border" style={{ borderColor: '#c8b99a' }}>
              {openExhibitions.slice(0, 4).map((ex) => (
                <div
                  key={ex._id}
                  className="px-6 py-4 border-b flex items-center justify-between transition-colors cursor-pointer"
                  style={{ borderColor: '#c8b99a' }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#ede8de')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                  onClick={() => navigate('/exhibitor/exhibitions')}
                >
                  <div>
                    <p className="text-sm font-medium" style={{ color: '#2c2416' }}>{ex.title}</p>
                    <p className="text-xs mt-1" style={{ color: '#9c8e78' }}>
                      {ex.venue} · {new Date(ex.startDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                  <span
                    className="text-xs tracking-widest uppercase"
                    style={{ color: ex.status === 'ongoing' ? '#5a7a3a' : '#9c8e78' }}
                  >
                    {ex.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ExhibitorDashboard