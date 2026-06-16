import { useState, useEffect } from 'react'
import { getAllBookingsApi, updateBookingStatusApi } from '../../api/bookingApi'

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
      className="px-1 py-1 text-xs mr-6 tracking-tight uppercase"
      style={{ backgroundColor: c.bg, color: c.text, borderColor: c.border }}
    >
      {status}
    </span>
  )
}

const AdminBookings = () => {
  const [bookings, setBookings]         = useState([])
  const [loading, setLoading]           = useState(true)
  const [filterStatus, setFilterStatus] = useState('')
  const [statusTarget, setStatusTarget] = useState(null)
  const [notes, setNotes]               = useState('')
  const [actionLoading, setActionLoading] = useState(false)
  const [detailTarget, setDetailTarget] = useState(null)

  const fetchBookings = async () => {
    try {
      const params = {}
      if (filterStatus) params.status = filterStatus
      const res = await getAllBookingsApi(params)
      setBookings(res.data.bookings || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchBookings() }, [filterStatus])

  const handleStatusChange = async (newStatus) => {
    setActionLoading(true)
    try {
      await updateBookingStatusApi(statusTarget._id, newStatus, notes)
      await fetchBookings()
      setStatusTarget(null)
      setNotes('')
    } catch (err) {
      console.error(err)
    } finally {
      setActionLoading(false)
    }
  }

  const statusFilters = ['', 'pending', 'confirmed', 'cancelled', 'rejected']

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
      <div className="flex items-start justify-between mb-10">
        <div>
          <p className="text-xs tracking-widest uppercase mb-2" style={{ color: '#9c8e78' }}>Manage</p>
          <h1 className="font-serif text-4xl font-light" style={{ color: '#2c2416' }}>Bookings</h1>
        </div>

        {/* Summary counts */}
        <div className="flex gap-4">
          {['pending', 'confirmed', 'cancelled'].map((s) => (
            <div key={s} className="text-right">
              <p className="font-serif text-2xl font-light" style={{ color: '#2c2416' }}>
                {bookings.filter((b) => b.status === s).length}
              </p>
              <p className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>{s}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {statusFilters.map((s) => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className="px-5 py-2 text-xs tracking-widest uppercase border transition-all"
            style={{
              backgroundColor: filterStatus === s ? '#2c2416' : 'transparent',
              color:           filterStatus === s ? '#f5f0e8' : '#9c8e78',
              borderColor:     filterStatus === s ? '#2c2416' : '#c8b99a',
            }}
          >
            {s === '' ? 'All' : s}
          </button>
        ))}
      </div>

      {/* Table */}
      {bookings.length === 0 ? (
        <div
          className="p-16 border text-center"
          style={{ borderColor: '#c8b99a', backgroundColor: '#ede8de' }}
        >
          <p className="font-serif text-2xl mb-2" style={{ color: '#2c2416' }}>No bookings yet</p>
          <p className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>
            Bookings will appear here once exhibitors start booking stalls
          </p>
        </div>
      ) : (
        <div className="border" style={{ borderColor: '#c8b99a' }}>
          {/* Table head */}
          <div
            className="grid px-6 py-3 border-b text-xs tracking-widest uppercase"
            style={{
              gridTemplateColumns: '1.5fr 1.5fr 1fr 1fr 1fr 1fr',
              borderColor: '#c8b99a',
              backgroundColor: '#ede8de',
              color: '#9c8e78',
            }}
          >
            <span>Exhibitor</span>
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
                gridTemplateColumns: '1.5fr 1.5fr 1fr 1fr 1fr 1fr',
                borderColor: '#c8b99a',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#ede8de')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              {/* Exhibitor */}
              <div>
                <p className="text-sm font-medium" style={{ color: '#2c2416' }}>
                  {bk.exhibitor?.name}
                </p>
                <p className="text-xs" style={{ color: '#9c8e78' }}>
                  {bk.exhibitor?.companyName || bk.exhibitor?.email}
                </p>
              </div>

              {/* Exhibition */}
              <div>
                <p className="text-sm" style={{ color: '#2c2416' }}>{bk.exhibition?.title}</p>
                <p className="text-xs" style={{ color: '#9c8e78' }}>{bk.exhibition?.venue}</p>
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
              <div className="flex gap-3">
                <button
                  onClick={() => setDetailTarget(bk)}
                  className="text-xs tracking-widest uppercase transition-colors"
                  style={{ color: '#9c8e78' }}
                  onMouseEnter={(e) => (e.target.style.color = '#2c2416')}
                  onMouseLeave={(e) => (e.target.style.color = '#9c8e78')}
                >
                  View
                </button>
                {['pending', 'confirmed'].includes(bk.status) && (
                  <button
                    onClick={() => { setStatusTarget(bk); setNotes('') }}
                    className="text-xs tracking-widest uppercase transition-colors"
                    style={{ color: '#9c8e78' }}
                    onMouseEnter={(e) => (e.target.style.color = '#2c2416')}
                    onMouseLeave={(e) => (e.target.style.color = '#9c8e78')}
                  >
                    Update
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
          <div className="w-full max-w-lg mx-4 p-10 overflow-y-auto max-h-[90vh]"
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

            {/* Ticket number */}
            <div className="mb-6 px-4 py-3 border"
              style={{ borderColor: '#c8b99a', backgroundColor: '#ede8de' }}>
              <p className="text-xs tracking-widest uppercase mb-1" style={{ color: '#9c8e78' }}>
                Ticket Number
              </p>
              <p className="font-serif text-xl" style={{ color: '#2c2416' }}>
                {detailTarget.ticketNumber}
              </p>
            </div>

            {/* Info grid */}
            {[
              { label: 'Exhibitor',    value: detailTarget.exhibitor?.name },
              { label: 'Company',      value: detailTarget.exhibitor?.companyName || '—' },
              { label: 'Email',        value: detailTarget.exhibitor?.email },
              { label: 'Exhibition',   value: detailTarget.exhibition?.title },
              { label: 'Venue',        value: detailTarget.exhibition?.venue },
              { label: 'Stall',        value: `${detailTarget.stall?.stallNumber} · ${detailTarget.stall?.size}` },
              { label: 'Zone',         value: detailTarget.stall?.zone || '—' },
              { label: 'Amount',       value: `₹${detailTarget.payment?.amount?.toLocaleString('en-IN')}` },
              { label: 'Payment',      value: detailTarget.payment?.status },
              { label: 'Transaction',  value: detailTarget.payment?.transactionId || '—' },
              { label: 'Status',       value: detailTarget.status },
              { label: 'Booked On',    value: new Date(detailTarget.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between py-3 border-b"
                style={{ borderColor: '#c8b99a' }}>
                <p className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>{label}</p>
                <p className="text-sm" style={{ color: '#2c2416' }}>{value}</p>
              </div>
            ))}

            {detailTarget.notes && (
              <div className="mt-4 px-4 py-3 border"
                style={{ borderColor: '#c8b99a', backgroundColor: '#ede8de' }}>
                <p className="text-xs tracking-widest uppercase mb-1" style={{ color: '#9c8e78' }}>Admin Notes</p>
                <p className="text-sm" style={{ color: '#2c2416' }}>{detailTarget.notes}</p>
              </div>
            )}

            {/* Quick action from detail */}
            {['pending', 'confirmed'].includes(detailTarget.status) && (
              <button
                onClick={() => { setStatusTarget(detailTarget); setDetailTarget(null); setNotes('') }}
                className="w-full mt-6 py-4 text-xs tracking-widest uppercase transition-all"
                style={{ backgroundColor: '#2c2416', color: '#f5f0e8' }}
              >
                Update Status →
              </button>
            )}
          </div>
        </div>
      )}

      {/* ── Status Update Modal ── */}
      {statusTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(44,36,22,0.5)' }}>
          <div className="w-full max-w-sm mx-4 p-10" style={{ backgroundColor: '#f5f0e8' }}>
            <h2 className="font-serif text-2xl font-light mb-2" style={{ color: '#2c2416' }}>
              Update Booking
            </h2>
            <p className="text-xs tracking-widest uppercase mb-6" style={{ color: '#9c8e78' }}>
              {statusTarget.ticketNumber}
            </p>

            <div className="space-y-2 mb-6">
              {['confirmed', 'cancelled', 'rejected'].map((s) => (
                <button
                  key={s}
                  onClick={() => handleStatusChange(s)}
                  disabled={actionLoading}
                  className="w px-2 py-3 text-xs tracking-widest uppercase border text-left transition-all disabled:opacity-50"
                  style={{
                    backgroundColor: statusTarget.status === s ? '#2c2416' : 'transparent',
                    color: statusTarget.status === s ? '#f5f0e8' : '#9c8e78',
                    borderColor: '#c8b99a',
                  }}
                >
                  {s} {statusTarget.status === s ? '✓' : ''}
                </button>
              ))}
            </div>

            {/* Optional notes */}
            <div className="mb-6">
              <label className="block text-xs tracking-widest uppercase mb-2"
                style={{ color: '#9c8e78' }}>
                Notes (optional)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder="Reason for rejection or any notes..."
                className="w-full px-0 py-3 bg-transparent border-0 border-b text-sm outline-none resize-none"
                style={{ borderColor: '#c8b99a', color: '#2c2416' }}
              />
            </div>

            <button
              onClick={() => { setStatusTarget(null); setNotes('') }}
              className="w-full py-3 text-xs tracking-widest uppercase"
              style={{ color: '#9c8e78' }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminBookings