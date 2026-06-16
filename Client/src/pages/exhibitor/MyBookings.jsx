import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getMyBookingsApi, cancelBookingApi } from '../../api/bookingApi'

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

const ExhibitorMyBookings = () => {
  const navigate = useNavigate()

  const [bookings, setBookings]         = useState([])
  const [loading, setLoading]           = useState(true)
  const [cancelTarget, setCancelTarget] = useState(null)
  const [cancelLoading, setCancelLoading] = useState(false)
  const [cancelError, setCancelError]   = useState('')
  const [detailTarget, setDetailTarget] = useState(null)

  const fetchBookings = async () => {
    try {
      const res = await getMyBookingsApi()
      setBookings(res.data.bookings || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchBookings() }, [])

  const handleCancel = async () => {
    setCancelError('')
    setCancelLoading(true)
    try {
      await cancelBookingApi(cancelTarget._id)
      await fetchBookings()
      setCancelTarget(null)
    } catch (err) {
      setCancelError(err.response?.data?.message || 'Could not cancel booking.')
    } finally {
      setCancelLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>Loading...</p>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-10">
        <p className="text-xs tracking-widest uppercase mb-2" style={{ color: '#9c8e78' }}>My</p>
        <h1 className="font-serif text-4xl font-light" style={{ color: '#2c2416' }}>Bookings</h1>
      </div>

      {bookings.length === 0 ? (
        <div
          className="p-16 border text-center"
          style={{ borderColor: '#c8b99a', backgroundColor: '#ede8de' }}
        >
          <p className="font-serif text-2xl mb-2" style={{ color: '#2c2416' }}>No bookings yet</p>
          <p className="text-xs tracking-widest uppercase mb-6" style={{ color: '#9c8e78' }}>
            Browse exhibitions to book your first stall
          </p>
          <button
            onClick={() => navigate('/exhibitor/exhibitions')}
            className="px-6 py-3 text-xs tracking-widest uppercase transition-all"
            style={{ backgroundColor: '#2c2416', color: '#f5f0e8' }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = '#7a8c5c')}
            onMouseLeave={(e) => (e.target.style.backgroundColor = '#2c2416')}
          >
            Browse Exhibitions →
          </button>
        </div>
      ) : (
        <div className="border" style={{ borderColor: '#c8b99a' }}>
          {/* Table head */}
          <div
            className="grid px-6 py-3 border-b text-xs tracking-widest uppercase"
            style={{
              gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr',
              borderColor: '#c8b99a',
              backgroundColor: '#ede8de',
              color: '#9c8e78',
            }}
          >
            <span>Exhibition</span>
            <span>Stall</span>
            <span>Amount</span>
            <span>Status</span>
            <span>Actions</span>
          </div>

          {bookings.map((bk) => (
            <div
              key={bk._id}
              className="grid px-6 py-4 border-b items-center transition-colors"
              style={{
                gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr',
                borderColor: '#c8b99a',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#ede8de')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              {/* Exhibition */}
              <div>
                <p className="text-sm font-medium" style={{ color: '#2c2416' }}>
                  {bk.exhibition?.title}
                </p>
                <p className="text-xs mt-1" style={{ color: '#9c8e78' }}>
                  {bk.exhibition?.venue} · {new Date(bk.exhibition?.startDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                </p>
                <p className="text-xs mt-1" style={{ color: '#9c8e78' }}>
                  {bk.ticketNumber}
                </p>
              </div>

              {/* Stall */}
              <div>
                <p className="text-sm font-medium" style={{ color: '#2c2416' }}>
                  {bk.stall?.stallNumber}
                </p>
                <p className="text-xs capitalize" style={{ color: '#9c8e78' }}>
                  {bk.stall?.size} · {bk.stall?.zone || 'no zone'}
                </p>
              </div>

              {/* Amount */}
              <p className="text-sm" style={{ color: '#2c2416' }}>
                ₹{bk.payment?.amount?.toLocaleString('en-IN')}
              </p>

              {/* Status */}
              <StatusBadge status={bk.status} />

              {/* Actions */}
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => setDetailTarget(bk)}
                  className="text-xs tracking-widest uppercase transition-colors text-left"
                  style={{ color: '#9c8e78' }}
                  onMouseEnter={(e) => (e.target.style.color = '#2c2416')}
                  onMouseLeave={(e) => (e.target.style.color = '#9c8e78')}
                >
                  View
                </button>

                {bk.status === 'confirmed' && (
                  <button
                    onClick={() => navigate(`/exhibitor/ticket/${bk._id}`)}
                    className="text-xs tracking-widest uppercase transition-colors text-left"
                    style={{ color: '#5a7a3a' }}
                    onMouseEnter={(e) => (e.target.style.color = '#2c2416')}
                    onMouseLeave={(e) => (e.target.style.color = '#5a7a3a')}
                  >
                    Ticket
                  </button>
                )}

                {['pending', 'confirmed'].includes(bk.status) && (
                  <button
                    onClick={() => { setCancelTarget(bk); setCancelError('') }}
                    className="text-xs tracking-widest uppercase transition-colors text-left"
                    style={{ color: '#9c8e78' }}
                    onMouseEnter={(e) => (e.target.style.color = '#9c4a30')}
                    onMouseLeave={(e) => (e.target.style.color = '#9c8e78')}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Detail Modal ── */}
      {detailTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(44,36,22,0.5)' }}>
          <div className="w-full max-w-md mx-4 p-10 overflow-y-auto max-h-[90vh]"
            style={{ backgroundColor: '#f5f0e8' }}>
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-serif text-2xl font-light" style={{ color: '#2c2416' }}>
                Booking Detail
              </h2>
              <button onClick={() => setDetailTarget(null)}
                className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>
                Close
              </button>
            </div>

            <div className="mb-6 px-4 py-3 border"
              style={{ borderColor: '#c8b99a', backgroundColor: '#ede8de' }}>
              <p className="text-xs tracking-widest uppercase mb-1" style={{ color: '#9c8e78' }}>Ticket</p>
              <p className="font-serif text-xl" style={{ color: '#2c2416' }}>{detailTarget.ticketNumber}</p>
            </div>

            {[
              { label: 'Exhibition',  value: detailTarget.exhibition?.title },
              { label: 'Venue',       value: detailTarget.exhibition?.venue },
              { label: 'Stall',       value: `${detailTarget.stall?.stallNumber} · ${detailTarget.stall?.size}` },
              { label: 'Zone',        value: detailTarget.stall?.zone || '—' },
              { label: 'Amount',      value: `₹${detailTarget.payment?.amount?.toLocaleString('en-IN')}` },
              { label: 'Payment',     value: detailTarget.payment?.status },
              { label: 'Transaction', value: detailTarget.payment?.transactionId || '—' },
              { label: 'Status',      value: detailTarget.status },
              { label: 'Booked On',   value: new Date(detailTarget.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between py-3 border-b"
                style={{ borderColor: '#c8b99a' }}>
                <p className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>{label}</p>
                <p className="text-sm capitalize" style={{ color: '#2c2416' }}>{value}</p>
              </div>
            ))}

            {detailTarget.status === 'confirmed' && (
              <button
                onClick={() => { setDetailTarget(null); navigate(`/exhibitor/ticket/${detailTarget._id}`) }}
                className="w-full mt-6 py-4 text-xs tracking-widest uppercase transition-all"
                style={{ backgroundColor: '#2c2416', color: '#f5f0e8' }}
                onMouseEnter={(e) => (e.target.style.backgroundColor = '#7a8c5c')}
                onMouseLeave={(e) => (e.target.style.backgroundColor = '#2c2416')}
              >
                View QR Ticket →
              </button>
            )}
          </div>
        </div>
      )}

      {/* ── Cancel Confirm Modal ── */}
      {cancelTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(44,36,22,0.5)' }}>
          <div className="w-full max-w-md mx-4 p-10" style={{ backgroundColor: '#f5f0e8' }}>
            <h2 className="font-serif text-2xl font-light mb-3" style={{ color: '#2c2416' }}>
              Cancel Booking?
            </h2>
            <p className="text-sm mb-2" style={{ color: '#9c8e78' }}>
              You are about to cancel your booking for{' '}
              <strong style={{ color: '#2c2416' }}>{cancelTarget.exhibition?.title}</strong>,
              Stall <strong style={{ color: '#2c2416' }}>{cancelTarget.stall?.stallNumber}</strong>.
            </p>
            <p className="text-xs tracking-widest uppercase mb-8" style={{ color: '#9c4a30' }}>
              Payment will be marked as refunded.
            </p>

            {cancelError && (
              <div className="mb-6 px-4 py-3 text-sm border"
                style={{ backgroundColor: '#fdf3f0', borderColor: '#d4846a', color: '#9c4a30' }}>
                {cancelError}
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setCancelTarget(null)}
                disabled={cancelLoading}
                className="flex-1 py-4 text-xs tracking-widest uppercase border"
                style={{ borderColor: '#c8b99a', color: '#9c8e78' }}
              >
                Keep Booking
              </button>
              <button
                onClick={handleCancel}
                disabled={cancelLoading}
                className="flex-1 py-4 text-xs tracking-widest uppercase font-medium disabled:opacity-50"
                style={{ backgroundColor: '#9c4a30', color: '#f5f0e8' }}
              >
                {cancelLoading ? 'Cancelling...' : 'Cancel Booking →'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ExhibitorMyBookings