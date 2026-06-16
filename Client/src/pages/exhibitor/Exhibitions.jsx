import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getExhibitionsApi, getStallsByExhibitionApi } from '../../api/exhibitionApi'
import { createBookingApi } from '../../api/bookingApi'

const statusColors = {
  published: { bg: '#f0f4ea', text: '#5a7a3a', border: '#a0b880' },
  ongoing:   { bg: '#eaf0f8', text: '#3a5a7a', border: '#80a0c8' },
}

const stallStatusColors = {
  available:   { bg: '#f0f4ea', text: '#5a7a3a', border: '#a0b880' },
  booked:      { bg: '#faf0f0', text: '#7a3a3a', border: '#c88080' },
  reserved:    { bg: '#eaf0f8', text: '#3a5a7a', border: '#80a0c8' },
  unavailable: { bg: '#f5f0e8', text: '#9c8e78', border: '#c8b99a' },
}

const sizeColors = {
  small:  { bg: '#f5f0e8', text: '#9c8e78', border: '#c8b99a' },
  medium: { bg: '#eaf0f8', text: '#3a5a7a', border: '#80a0c8' },
  large:  { bg: '#f0eaf8', text: '#5a3a7a', border: '#a080c8' },
}

const Badge = ({ value, colorMap }) => {
  const c = colorMap[value] || colorMap.small || colorMap.available
  return (
    <span
      className="px-3 py-1 text-xs tracking-widest uppercase border"
      style={{ backgroundColor: c.bg, color: c.text, borderColor: c.border }}
    >
      {value}
    </span>
  )
}

const ExhibitorExhibitions = () => {
  const navigate = useNavigate()

  const [exhibitions, setExhibitions]   = useState([])
  const [loading, setLoading]           = useState(true)
  const [expandedId, setExpandedId]     = useState(null)
  const [stalls, setStalls]             = useState({})
  const [stallsLoading, setStallsLoading] = useState(false)
  const [bookingTarget, setBookingTarget] = useState(null) // stall to confirm
  const [bookingLoading, setBookingLoading] = useState(false)
  const [bookingError, setBookingError] = useState('')
  const [bookingSuccess, setBookingSuccess] = useState(null) // booking result

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getExhibitionsApi()
        setExhibitions(res.data.exhibitions || [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  const handleExpand = async (exId) => {
    if (expandedId === exId) {
      setExpandedId(null)
      return
    }
    setExpandedId(exId)
    if (stalls[exId]) return // already loaded

    setStallsLoading(true)
    try {
      const res = await getStallsByExhibitionApi(exId)
      setStalls((prev) => ({ ...prev, [exId]: res.data.stalls || [] }))
    } catch (err) {
      console.error(err)
    } finally {
      setStallsLoading(false)
    }
  }

  const handleBook = async () => {
    if (!bookingTarget) return
    setBookingError('')
    setBookingLoading(true)
    try {
      const res = await createBookingApi({ stallId: bookingTarget._id })
      setBookingSuccess(res.data.booking)
      setBookingTarget(null)
      // Refresh stalls for this exhibition
      const exId = bookingTarget.exhibition
      const updated = await getStallsByExhibitionApi(exId)
      setStalls((prev) => ({ ...prev, [exId]: updated.data.stalls || [] }))
    } catch (err) {
      setBookingError(err.response?.data?.message || 'Booking failed. Please try again.')
    } finally {
      setBookingLoading(false)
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
        <p className="text-xs tracking-widest uppercase mb-2" style={{ color: '#9c8e78' }}>Browse</p>
        <h1 className="font-serif text-4xl font-light" style={{ color: '#2c2416' }}>Exhibitions</h1>
      </div>

      {exhibitions.length === 0 ? (
        <div
          className="p-16 border text-center"
          style={{ borderColor: '#c8b99a', backgroundColor: '#ede8de' }}
        >
          <p className="font-serif text-2xl mb-2" style={{ color: '#2c2416' }}>No exhibitions available</p>
          <p className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>
            Check back soon for upcoming exhibitions
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {exhibitions.map((ex) => {
            const isExpanded = expandedId === ex._id
            const exStalls   = stalls[ex._id] || []
            const available  = exStalls.filter((s) => s.status === 'available').length

            return (
              <div
                key={ex._id}
                className="border"
                style={{ borderColor: '#c8b99a' }}
              >
                {/* Exhibition header row */}
                <div
                  className="px-6 py-5 flex items-center justify-between cursor-pointer transition-colors"
                  style={{ backgroundColor: isExpanded ? '#ede8de' : 'transparent' }}
                  onMouseEnter={(e) => !isExpanded && (e.currentTarget.style.backgroundColor = '#ede8de')}
                  onMouseLeave={(e) => !isExpanded && (e.currentTarget.style.backgroundColor = 'transparent')}
                  onClick={() => handleExpand(ex._id)}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-1">
                      <p className="font-serif text-xl" style={{ color: '#2c2416' }}>{ex.title}</p>
                      <Badge value={ex.status} colorMap={statusColors} />
                    </div>
                    <p className="text-xs" style={{ color: '#9c8e78' }}>
                      {ex.venue} · {new Date(ex.startDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                      {' → '}
                      {new Date(ex.endDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </p>
                    {ex.description && (
                      <p className="text-sm mt-2" style={{ color: '#9c8e78' }}>{ex.description}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-6 ml-6">
                    {isExpanded && exStalls.length > 0 && (
                      <p className="text-xs tracking-widest uppercase" style={{ color: '#5a7a3a' }}>
                        {available} available
                      </p>
                    )}
                    <span
                      className="text-xs tracking-widest uppercase transition-colors"
                      style={{ color: '#9c8e78' }}
                    >
                      {isExpanded ? 'Collapse ↑' : 'View Stalls ↓'}
                    </span>
                  </div>
                </div>

                {/* Stalls panel */}
                {isExpanded && (
                  <div className="border-t" style={{ borderColor: '#c8b99a' }}>
                    {stallsLoading && !stalls[ex._id] ? (
                      <div className="flex items-center justify-center py-10">
                        <p className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>
                          Loading stalls...
                        </p>
                      </div>
                    ) : exStalls.length === 0 ? (
                      <div className="px-6 py-10 text-center">
                        <p className="font-serif text-xl mb-1" style={{ color: '#2c2416' }}>No stalls added yet</p>
                        <p className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>
                          The organiser hasn't added stalls to this exhibition
                        </p>
                      </div>
                    ) : (
                      <>
                        {/* Stall table header */}
                        <div
                          className="grid px-6 py-3 text-xs tracking-widest uppercase border-b"
                          style={{
                            gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr',
                            borderColor: '#c8b99a',
                            backgroundColor: '#f5f0e8',
                            color: '#9c8e78',
                          }}
                        >
                          <span>Stall No.</span>
                          <span>Zone</span>
                          <span>Size</span>
                          <span>Price</span>
                          <span>Action</span>
                        </div>

                        {exStalls.map((stall) => (
                          <div
                            key={stall._id}
                            className="grid px-6 py-4 border-b items-center transition-colors"
                            style={{
                              gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr',
                              borderColor: '#c8b99a',
                              opacity: stall.status !== 'available' ? 0.6 : 1,
                            }}
                            onMouseEnter={(e) => stall.status === 'available' && (e.currentTarget.style.backgroundColor = '#ede8de')}
                            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                          >
                            <div>
                              <p className="text-sm font-medium" style={{ color: '#2c2416' }}>
                                {stall.stallNumber}
                              </p>
                              <Badge value={stall.status} colorMap={stallStatusColors} />
                            </div>
                            <p className="text-sm" style={{ color: '#9c8e78' }}>
                              {stall.zone || '—'}
                            </p>
                            <Badge value={stall.size} colorMap={sizeColors} />
                            <p className="text-sm font-medium" style={{ color: '#2c2416' }}>
                              ₹{stall.price.toLocaleString('en-IN')}
                            </p>
                            <div>
                              {stall.status === 'available' ? (
                                <button
                                  onClick={() => { setBookingTarget({ ...stall, exhibition: ex._id }); setBookingError('') }}
                                  className="px-4 py-2 text-xs tracking-widest uppercase transition-all"
                                  style={{ backgroundColor: '#2c2416', color: '#f5f0e8' }}
                                  onMouseEnter={(e) => (e.target.style.backgroundColor = '#7a8c5c')}
                                  onMouseLeave={(e) => (e.target.style.backgroundColor = '#2c2416')}
                                >
                                  Book →
                                </button>
                              ) : (
                                <span className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>
                                  {stall.status}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* ── Booking Confirm Modal ── */}
      {bookingTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(44,36,22,0.5)' }}>
          <div className="w-full max-w-md mx-4 p-10" style={{ backgroundColor: '#f5f0e8' }}>
            <h2 className="font-serif text-2xl font-light mb-2" style={{ color: '#2c2416' }}>
              Confirm Booking
            </h2>
            <p className="text-xs tracking-widest uppercase mb-8" style={{ color: '#9c8e78' }}>
              Review details before confirming
            </p>

            {[
              { label: 'Stall',  value: bookingTarget.stallNumber },
              { label: 'Zone',   value: bookingTarget.zone || '—' },
              { label: 'Size',   value: bookingTarget.size },
              { label: 'Price',  value: `₹${bookingTarget.price?.toLocaleString('en-IN')}` },
              { label: 'Payment', value: 'Virtual (instant)' },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between py-3 border-b"
                style={{ borderColor: '#c8b99a' }}>
                <p className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>{label}</p>
                <p className="text-sm capitalize" style={{ color: '#2c2416' }}>{value}</p>
              </div>
            ))}

            {bookingError && (
              <div className="mt-6 px-4 py-3 text-sm border"
                style={{ backgroundColor: '#fdf3f0', borderColor: '#d4846a', color: '#9c4a30' }}>
                {bookingError}
              </div>
            )}

            <div className="flex gap-3 mt-8">
              <button
                onClick={() => { setBookingTarget(null); setBookingError('') }}
                disabled={bookingLoading}
                className="flex-1 py-4 text-xs tracking-widest uppercase border"
                style={{ borderColor: '#c8b99a', color: '#9c8e78' }}
              >
                Cancel
              </button>
              <button
                onClick={handleBook}
                disabled={bookingLoading}
                className="flex-1 py-4 text-xs tracking-widest uppercase font-medium disabled:opacity-50 transition-all"
                style={{ backgroundColor: '#2c2416', color: '#f5f0e8' }}
                onMouseEnter={(e) => !bookingLoading && (e.target.style.backgroundColor = '#7a8c5c')}
                onMouseLeave={(e) => (e.target.style.backgroundColor = '#2c2416')}
              >
                {bookingLoading ? 'Processing...' : 'Confirm & Pay →'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Booking Success Modal ── */}
      {bookingSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(44,36,22,0.5)' }}>
          <div className="w-full max-w-md mx-4 p-10 text-center" style={{ backgroundColor: '#f5f0e8' }}>
            <div
              className="w-16 h-16 flex items-center justify-center text-2xl mx-auto mb-6"
              style={{ backgroundColor: '#f0f4ea', border: '1px solid #a0b880' }}
            >
              ✓
            </div>
            <h2 className="font-serif text-2xl font-light mb-2" style={{ color: '#2c2416' }}>
              Booking Confirmed
            </h2>
            <p className="text-xs tracking-widest uppercase mb-6" style={{ color: '#9c8e78' }}>
              {bookingSuccess.ticketNumber}
            </p>
            <p className="text-sm mb-8" style={{ color: '#9c8e78' }}>
              Your stall <strong style={{ color: '#2c2416' }}>{bookingSuccess.stall?.stallNumber}</strong> at{' '}
              <strong style={{ color: '#2c2416' }}>{bookingSuccess.exhibition?.title}</strong> is confirmed.
              Your QR ticket is ready.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setBookingSuccess(null)}
                className="flex-1 py-4 text-xs tracking-widest uppercase border"
                style={{ borderColor: '#c8b99a', color: '#9c8e78' }}
              >
                Close
              </button>
              <button
                onClick={() => {
                  setBookingSuccess(null)
                  navigate(`/exhibitor/ticket/${bookingSuccess._id}`)
                }}
                className="flex-1 py-4 text-xs tracking-widest uppercase font-medium transition-all"
                style={{ backgroundColor: '#2c2416', color: '#f5f0e8' }}
                onMouseEnter={(e) => (e.target.style.backgroundColor = '#7a8c5c')}
                onMouseLeave={(e) => (e.target.style.backgroundColor = '#2c2416')}
              >
                View Ticket →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ExhibitorExhibitions