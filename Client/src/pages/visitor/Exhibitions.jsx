import { useState, useEffect } from 'react'
import { getExhibitionsApi, getStallsByExhibitionApi } from '../../api/exhibitionApi'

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

const Badge = ({ value, colorMap, className = "" }) => {
  const c = colorMap[value] || colorMap.small || colorMap.available
  return (
    <span
      className={`px-2 py-0.5 md:px-3 md:py-1 text-[10px] md:text-xs tracking-widest uppercase border inline-block ${className}`}
      style={{ backgroundColor: c.bg, color: c.text, borderColor: c.border }}
    >
      {value}
    </span>
  )
}

const VisitorExhibitions = () => {
  const [exhibitions, setExhibitions]     = useState([])
  const [loading, setLoading]             = useState(true)
  const [expandedId, setExpandedId]       = useState(null)
  const [stalls, setStalls]               = useState({})
  const [stallsLoading, setStallsLoading] = useState(false)
  const [filterStatus, setFilterStatus]   = useState('')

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
    if (expandedId === exId) { setExpandedId(null); return }
    setExpandedId(exId)
    if (stalls[exId]) return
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

  const filtered = filterStatus
    ? exhibitions.filter((e) => e.status === filterStatus)
    : exhibitions

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <div className="w-8 h-8 border-2 border-t-transparent animate-spin mb-4" style={{ borderColor: '#9c8e78', borderTopColor: 'transparent' }}></div>
        <p className="text-xs tracking-widest uppercase italic" style={{ color: '#9c8e78' }}>Gathering data...</p>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="text-center md:text-left">
          <p className="text-[10px] md:text-xs tracking-[0.3em] uppercase mb-2" style={{ color: '#9c8e78' }}>The Collection</p>
          <h1 className="font-serif text-4xl md:text-5xl font-light" style={{ color: '#2c2416' }}>Exhibitions</h1>
        </div>

        {/* Live Counters */}
        <div className="flex justify-center md:justify-end gap-8 border-t md:border-t-0 pt-6 md:pt-0" style={{ borderColor: '#ede8de' }}>
          {['ongoing', 'published'].map((s) => (
            <div key={s} className="text-center md:text-right">
              <p className="font-serif text-3xl font-light leading-none mb-1" style={{ color: '#2c2416' }}>
                {exhibitions.filter((e) => e.status === s).length}
              </p>
              <p className="text-[10px] tracking-widest uppercase opacity-60" style={{ color: '#9c8e78' }}>{s}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex overflow-x-auto no-scrollbar gap-2 mb-10 pb-2 md:pb-0">
        {['', 'ongoing', 'published'].map((s) => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className="whitespace-nowrap px-6 py-2 text-[10px] tracking-widest uppercase border transition-all duration-300"
            style={{
              backgroundColor: filterStatus === s ? '#2c2416' : 'transparent',
              color:           filterStatus === s ? '#f5f0e8' : '#9c8e78',
              borderColor:     filterStatus === s ? '#2c2416' : '#c8b99a',
            }}
          >
            {s === '' ? 'All Collections' : `${s} events`}
          </button>
        ))}
      </div>

      {/* Main Content */}
      {filtered.length === 0 ? (
        <div className="p-20 border border-dashed text-center" style={{ borderColor: '#c8b99a', backgroundColor: '#fcfaf7' }}>
          <p className="font-serif text-2xl mb-2 italic" style={{ color: '#9c8e78' }}>No exhibitions found</p>
          <p className="text-xs tracking-widest uppercase opacity-50">Please refine your filter or check back later</p>
        </div>
      ) : (
        <div className="space-y-6">
          {filtered.map((ex) => {
            const isExpanded = expandedId === ex._id
            const exStalls   = stalls[ex._id] || []
            const available  = exStalls.filter((s) => s.status === 'available').length
            const booked     = exStalls.filter((s) => s.status === 'booked').length

            return (
              <div key={ex._id} 
                className="group border transition-all duration-500 overflow-hidden" 
                style={{ 
                  borderColor: isExpanded ? '#2c2416' : '#c8b99a',
                  backgroundColor: isExpanded ? '#fdfdfd' : 'transparent'
                }}>

                {/* Header Card */}
                <div
                  className="px-6 py-8 flex flex-col md:flex-row md:items-center justify-between cursor-pointer"
                  onClick={() => handleExpand(ex._id)}
                >
                  <div className="flex-1 mb-6 md:mb-0">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="font-serif text-2xl md:text-3xl font-light" style={{ color: '#2c2416' }}>{ex.title}</h3>
                      <Badge value={ex.status} colorMap={statusColors} />
                    </div>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs italic" style={{ color: '#9c8e78' }}>
                      <span>📍 {ex.venue}</span>
                      <span className="hidden sm:inline opacity-30">|</span>
                      <span>
                        {new Date(ex.startDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} — {new Date(ex.endDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-10">
                    {isExpanded && exStalls.length > 0 && (
                      <div className="flex gap-6">
                        <div className="text-center">
                          <p className="text-lg leading-none" style={{ color: '#5a7a3a' }}>{available}</p>
                          <p className="text-[10px] tracking-tighter uppercase opacity-60">Free</p>
                        </div>
                        <div className="text-center">
                          <p className="text-lg leading-none" style={{ color: '#7a3a3a' }}>{booked}</p>
                          <p className="text-[10px] tracking-tighter uppercase opacity-60">Taken</p>
                        </div>
                      </div>
                    )}
                    <div className="text-[10px] tracking-widest uppercase font-semibold underline underline-offset-4 decoration-1">
                      {isExpanded ? 'Close' : 'View Floor Plan'}
                    </div>
                  </div>
                </div>

                {/* Stalls Panel */}
                {isExpanded && (
                  <div className="border-t animate-in fade-in slide-in-from-top-2 duration-300" style={{ borderColor: '#c8b99a' }}>
                    {stallsLoading && !stalls[ex._id] ? (
                      <div className="p-16 text-center italic text-xs tracking-widest uppercase opacity-60">Loading map...</div>
                    ) : exStalls.length === 0 ? (
                      <div className="p-10 text-center italic text-sm opacity-50">Stall information not available for this venue yet.</div>
                    ) : (
                      <div className="overflow-x-auto">
                        {/* Mobile Header (Hidden on Desktop) */}
                        <div className="md:hidden px-6 py-2 text-[10px] tracking-widest uppercase bg-[#f5f0e8] text-[#9c8e78]">
                          Stall Details
                        </div>

                        {/* Stall Grid/List */}
                        <div className="divide-y divide-[#ede8de]">
                          {/* Desktop Header */}
                          <div className="hidden md:grid grid-cols-5 px-8 py-3 text-[10px] tracking-widest uppercase" style={{ backgroundColor: '#f9f6f1', color: '#9c8e78' }}>
                            <span>Stall</span>
                            <span>Zone</span>
                            <span>Size</span>
                            <span>Investment</span>
                            <span className="text-right">Current Status</span>
                          </div>

                          {exStalls.map((stall) => (
                            <div key={stall._id} 
                              className="grid grid-cols-1 md:grid-cols-5 px-6 md:px-8 py-5 md:py-4 items-center gap-4 md:gap-0 hover:bg-[#fcfaf7] transition-colors"
                              style={{ opacity: stall.status !== 'available' ? 0.7 : 1 }}>
                              
                              <div className="flex justify-between items-center md:block">
                                <span className="md:hidden text-[10px] uppercase tracking-tighter text-gray-400">Stall</span>
                                <p className="text-sm font-medium">{stall.stallNumber}</p>
                              </div>

                              <div className="flex justify-between items-center md:block">
                                <span className="md:hidden text-[10px] uppercase tracking-tighter text-gray-400">Zone</span>
                                <p className="text-sm opacity-80">{stall.zone || 'General'}</p>
                              </div>

                              <div className="flex justify-between items-center md:block">
                                <span className="md:hidden text-[10px] uppercase tracking-tighter text-gray-400">Format</span>
                                <Badge value={stall.size} colorMap={sizeColors} />
                              </div>

                              <div className="flex justify-between items-center md:block">
                                <span className="md:hidden text-[10px] uppercase tracking-tighter text-gray-400">Price</span>
                                <p className="text-sm font-serif">₹{stall.price.toLocaleString('en-IN')}</p>
                              </div>

                              <div className="flex justify-between items-center md:justify-end">
                                <span className="md:hidden text-[10px] uppercase tracking-tighter text-gray-400">Availability</span>
                                <Badge value={stall.status} colorMap={stallStatusColors} />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default VisitorExhibitions