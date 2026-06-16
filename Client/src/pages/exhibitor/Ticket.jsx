import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getTicketApi } from '../../api/bookingApi'

const ExhibitorTicket = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [ticket, setTicket]   = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getTicketApi(id)
        setTicket(res.data.ticket)
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load ticket.')
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [id])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>Loading ticket...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <p className="text-xs tracking-widest uppercase" style={{ color: '#9c4a30' }}>{error}</p>
        <button
          onClick={() => navigate('/exhibitor/my-bookings')}
          className="text-xs tracking-widest uppercase"
          style={{ color: '#9c8e78' }}
        >
          ← Back to Bookings
        </button>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <p className="text-xs tracking-widest uppercase mb-2" style={{ color: '#9c8e78' }}>
            Your Ticket
          </p>
          <h1 className="font-serif text-4xl font-light" style={{ color: '#2c2416' }}>
            {ticket.ticketNumber}
          </h1>
        </div>
        <button
          onClick={() => navigate('/exhibitor/my-bookings')}
          className="text-xs tracking-widest uppercase transition-colors"
          style={{ color: '#9c8e78' }}
          onMouseEnter={(e) => (e.target.style.color = '#2c2416')}
          onMouseLeave={(e) => (e.target.style.color = '#9c8e78')}
        >
          ← Back
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">

        {/* Left — QR Code */}
        <div
          className="flex flex-col items-center justify-center p-10 border"
          style={{ borderColor: '#c8b99a', backgroundColor: '#ede8de' }}
        >
          <p className="text-xs tracking-widest uppercase mb-6" style={{ color: '#9c8e78' }}>
            Scan at Entry
          </p>

          {ticket.qrImage ? (
            <img
              src={ticket.qrImage}
              alt="QR Code"
              style={{ width: '200px', height: '200px', imageRendering: 'pixelated' }}
            />
          ) : (
            <div
              className="w-48 h-48 flex items-center justify-center"
              style={{ border: '1px solid #c8b99a', backgroundColor: '#f5f0e8' }}
            >
              <p className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>
                No QR
              </p>
            </div>
          )}

          <p className="font-serif text-xl mt-6" style={{ color: '#2c2416' }}>
            {ticket.ticketNumber}
          </p>
          <p className="text-xs tracking-widest uppercase mt-1" style={{ color: '#9c8e78' }}>
            {ticket.exhibition?.title}
          </p>
        </div>

        {/* Right — Ticket Details */}
        <div>
          {/* Exhibition info */}
          <div className="mb-6 p-6 border" style={{ borderColor: '#c8b99a', backgroundColor: '#ede8de' }}>
            <p className="text-xs tracking-widest uppercase mb-3" style={{ color: '#9c8e78' }}>Exhibition</p>
            <p className="font-serif text-2xl font-light mb-1" style={{ color: '#2c2416' }}>
              {ticket.exhibition?.title}
            </p>
            <p className="text-sm" style={{ color: '#9c8e78' }}>{ticket.exhibition?.venue}</p>
            <p className="text-xs mt-2" style={{ color: '#9c8e78' }}>
              {new Date(ticket.exhibition?.startDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
              {' — '}
              {new Date(ticket.exhibition?.endDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>

          {/* Detail rows */}
          <div className="border" style={{ borderColor: '#c8b99a' }}>
            {[
              { label: 'Exhibitor',   value: ticket.exhibitor?.name },
              { label: 'Company',     value: ticket.exhibitor?.companyName || '—' },
              { label: 'Stall No.',   value: ticket.stall?.stallNumber },
              { label: 'Zone',        value: ticket.stall?.zone || '—' },
              { label: 'Size',        value: ticket.stall?.size },
              { label: 'Amount Paid', value: `₹${ticket.payment?.amount?.toLocaleString('en-IN')}` },
              { label: 'Payment Ref', value: ticket.payment?.transactionId || '—' },
              { label: 'Booked On',   value: new Date(ticket.bookedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="flex justify-between px-6 py-3 border-b"
                style={{ borderColor: '#c8b99a' }}
              >
                <p className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>{label}</p>
                <p className="text-sm capitalize" style={{ color: '#2c2416' }}>{value}</p>
              </div>
            ))}
          </div>

          {/* Print hint */}
          <p className="text-xs tracking-widest uppercase mt-4 text-center" style={{ color: '#9c8e78' }}>
            Present this QR code at the exhibition entrance
          </p>
        </div>
      </div>
    </div>
  )
}

export default ExhibitorTicket