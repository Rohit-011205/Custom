// import { useState, useEffect } from 'react'
// import { useNavigate } from 'react-router-dom'
// import useAuth from '../../hooks/useAuth'
// import { getExhibitionsApi } from '../../api/exhibitionApi'

// const statusColors = {
//   published: { bg: '#f0f4ea', text: '#5a7a3a', border: '#a0b880' },
//   ongoing:   { bg: '#eaf0f8', text: '#3a5a7a', border: '#80a0c8' },
// }

// const StatusBadge = ({ status }) => {
//   const c = statusColors[status] || statusColors.published
//   return (
//     <span
//       className="px-3 py-1 text-xs tracking-widest uppercase border"
//       style={{ backgroundColor: c.bg, color: c.text, borderColor: c.border }}
//     >
//       {status}
//     </span>
//   )
// }

// const VisitorDashboard = () => {
//   const { user } = useAuth()
//   const navigate = useNavigate()

//   const [exhibitions, setExhibitions] = useState([])
//   const [loading, setLoading]         = useState(true)

//   useEffect(() => {
//     const fetch = async () => {
//       try {
//         const res = await getExhibitionsApi()
//         setExhibitions(res.data.exhibitions || [])
//       } catch (err) {
//         console.error(err)
//       } finally {
//         setLoading(false)
//       }
//     }
//     fetch()
//   }, [])

//   const ongoing   = exhibitions.filter((e) => e.status === 'ongoing')
//   const published = exhibitions.filter((e) => e.status === 'published')

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-64">
//         <p className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>Loading...</p>
//       </div>
//     )
//   }

//   return (
//     <div>
//       {/* Greeting */}
//       <div className="mb-10">
//         <p className="text-xs tracking-widest uppercase mb-2" style={{ color: '#9c8e78' }}>
//           Visitor Access
//         </p>
//         <h1 className="font-serif text-4xl font-light" style={{ color: '#2c2416' }}>
//           Welcome, {user?.name?.split(' ')[0]}
//         </h1>
//       </div>

//       {/* Stat cards */}
//       <div className="grid grid-cols-3 gap-4 mb-12">
//         <div className="p-6 border" style={{ backgroundColor: '#ede8de', borderColor: '#c8b99a' }}>
//           <p className="text-xs tracking-widest uppercase mb-3" style={{ color: '#9c8e78' }}>
//             All Exhibitions
//           </p>
//           <p className="font-serif text-4xl font-light" style={{ color: '#2c2416' }}>
//             {exhibitions.length}
//           </p>
//         </div>
//         <div className="p-6 border" style={{ backgroundColor: '#ede8de', borderColor: '#c8b99a' }}>
//           <p className="text-xs tracking-widest uppercase mb-3" style={{ color: '#9c8e78' }}>
//             Ongoing Now
//           </p>
//           <p className="font-serif text-4xl font-light" style={{ color: '#2c2416' }}>
//             {ongoing.length}
//           </p>
//         </div>
//         <div className="p-6 border" style={{ backgroundColor: '#ede8de', borderColor: '#c8b99a' }}>
//           <p className="text-xs tracking-widest uppercase mb-3" style={{ color: '#9c8e78' }}>
//             Coming Soon
//           </p>
//           <p className="font-serif text-4xl font-light" style={{ color: '#2c2416' }}>
//             {published.length}
//           </p>
//         </div>
//       </div>

//       {/* Ongoing exhibitions highlight */}
//       {ongoing.length > 0 && (
//         <div className="mb-12">
//           <div className="flex items-center justify-between mb-6">
//             <h2 className="font-serif text-2xl font-light" style={{ color: '#2c2416' }}>
//               Happening Now
//             </h2>
//           </div>
//           <div className="grid lg:grid-cols-2 gap-4">
//             {ongoing.map((ex) => (
//               <div
//                 key={ex._id}
//                 className="p-6 border cursor-pointer transition-colors"
//                 style={{ borderColor: '#a0b880', backgroundColor: '#f0f4ea' }}
//                 onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#e8f0e0')}
//                 onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#f0f4ea')}
//                 onClick={() => navigate('/visitor/exhibitions')}
//               >
//                 <div className="flex items-start justify-between mb-3">
//                   <p className="font-serif text-xl" style={{ color: '#2c2416' }}>{ex.title}</p>
//                   <StatusBadge status={ex.status} />
//                 </div>
//                 <p className="text-sm mb-1" style={{ color: '#9c8e78' }}>{ex.venue}</p>
//                 <p className="text-xs" style={{ color: '#9c8e78' }}>
//                   {new Date(ex.startDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
//                   {' — '}
//                   {new Date(ex.endDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
//                 </p>
//                 {ex.description && (
//                   <p className="text-sm mt-3" style={{ color: '#9c8e78' }}>{ex.description}</p>
//                 )}
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* All exhibitions list */}
//       <div>
//         <div className="flex items-center justify-between mb-6">
//           <h2 className="font-serif text-2xl font-light" style={{ color: '#2c2416' }}>
//             All Exhibitions
//           </h2>
//           <button
//             onClick={() => navigate('/visitor/exhibitions')}
//             className="text-xs tracking-widest uppercase transition-colors"
//             style={{ color: '#9c8e78' }}
//             onMouseEnter={(e) => (e.target.style.color = '#2c2416')}
//             onMouseLeave={(e) => (e.target.style.color = '#9c8e78')}
//           >
//             View All →
//           </button>
//         </div>

//         {exhibitions.length === 0 ? (
//           <div
//             className="p-16 border text-center"
//             style={{ borderColor: '#c8b99a', backgroundColor: '#ede8de' }}
//           >
//             <p className="font-serif text-2xl mb-2" style={{ color: '#2c2416' }}>
//               No exhibitions yet
//             </p>
//             <p className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>
//               Check back soon for upcoming exhibitions
//             </p>
//           </div>
//         ) : (
//           <div className="border" style={{ borderColor: '#c8b99a' }}>
//             <div
//               className="grid px-6 py-3 border-b text-xs tracking-widest uppercase"
//               style={{
//                 gridTemplateColumns: '2fr 1fr 1fr 1fr',
//                 borderColor: '#c8b99a',
//                 backgroundColor: '#ede8de',
//                 color: '#9c8e78',
//               }}
//             >
//               <span>Exhibition</span>
//               <span>Venue</span>
//               <span>Dates</span>
//               <span>Status</span>
//             </div>

//             {exhibitions.map((ex) => (
//               <div
//                 key={ex._id}
//                 className="grid px-6 py-4 border-b items-center transition-colors cursor-pointer"
//                 style={{ gridTemplateColumns: '2fr 1fr 1fr 1fr', borderColor: '#c8b99a' }}
//                 onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#ede8de')}
//                 onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
//                 onClick={() => navigate('/visitor/exhibitions')}
//               >
//                 <div>
//                   <p className="text-sm font-medium" style={{ color: '#2c2416' }}>{ex.title}</p>
//                   {ex.description && (
//                     <p className="text-xs mt-1 truncate max-w-xs" style={{ color: '#9c8e78' }}>
//                       {ex.description}
//                     </p>
//                   )}
//                 </div>
//                 <p className="text-sm" style={{ color: '#9c8e78' }}>{ex.venue}</p>
//                 <div>
//                   <p className="text-xs" style={{ color: '#9c8e78' }}>
//                     {new Date(ex.startDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
//                   </p>
//                   <p className="text-xs" style={{ color: '#9c8e78' }}>
//                     → {new Date(ex.endDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
//                   </p>
//                 </div>
//                 <StatusBadge status={ex.status} />
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

// export default VisitorDashboard




import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'
import { getExhibitionsApi } from '../../api/exhibitionApi'

// Refined Palette
const theme = {
  textMain: '#1a1612',      // Deeper contrast
  textMuted: '#7a6f5d',     // Warm grey
  border: '#d1c5ae',        // Clay border
  bgSoft: '#f9f6f1',        // Parchment
  accent: '#c49a6c',        // Golden Ochre
  ongoingBg: '#f2f5ed',     // Sage tint
  ongoingText: '#4a5d33',
  ongoingBorder: '#bdc9ab'
}

const statusColors = {
  published: { bg: '#fdfcf0', text: '#8c7a30', border: '#e2d9b5' }, // Amber tint
  ongoing:   { bg: theme.ongoingBg, text: theme.ongoingText, border: theme.ongoingBorder },
}

const StatusBadge = ({ status }) => {
  const c = statusColors[status] || statusColors.published
  return (
    <span
      className="px-3 py-1 text-[10px] md:text-xs tracking-[0.2em] uppercase border font-medium"
      style={{ backgroundColor: c.bg, color: c.text, borderColor: c.border }}
    >
      {status}
    </span>
  )
}

const VisitorDashboard = () => {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [exhibitions, setExhibitions] = useState([])
  const [loading, setLoading]         = useState(true)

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

  const ongoing   = exhibitions.filter((e) => e.status === 'ongoing')
  const published = exhibitions.filter((e) => e.status === 'published')

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <div className="w-8 h-8 border-2 border-t-transparent animate-spin mb-4" style={{ borderColor: theme.accent, borderTopColor: 'transparent' }}></div>
        <p className="text-xs tracking-widest uppercase italic opacity-60">Curating Dashboard...</p>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Greeting */}
      <div className="mb-12 border-b pb-8" style={{ borderColor: theme.border }}>
        <p className="text-[10px] md:text-xs tracking-[0.4em] uppercase mb-3 font-semibold opacity-60" style={{ color: theme.textMuted }}>
          Private Access Portal
        </p>
        <h1 className="font-serif text-4xl md:text-5xl font-light" style={{ color: theme.textMain }}>
          Welcome back, <span className="italic" style={{ color: theme.accent }}>{user?.name?.split(' ')[0]}</span>
        </h1>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {[
          { label: 'Total Collections', val: exhibitions.length, color: '#fcfaf7' },
          { label: 'Live Now', val: ongoing.length, color: theme.ongoingBg },
          { label: 'Curated/Upcoming', val: published.length, color: '#f3f4f6' }
        ].map((stat, i) => (
          <div key={i} 
            className="p-8 border-l-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1" 
            style={{ backgroundColor: theme.bgSoft, borderColor: theme.accent }}>
            <p className="text-[10px] tracking-[0.2em] uppercase mb-4 font-bold" style={{ color: theme.textMuted }}>{stat.label}</p>
            <p className="font-serif text-5xl font-light" style={{ color: theme.textMain }}>{stat.val}</p>
          </div>
        ))}
      </div>

      {/* Ongoing exhibitions highlight */}
      {ongoing.length > 0 && (
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
             <div className="h-[1px] flex-1" style={{ backgroundColor: theme.ongoingBorder }}></div>
             <h2 className="font-serif text-2xl md:text-3xl font-light italic" style={{ color: theme.ongoingText }}>
               Live Happenings
             </h2>
             <div className="h-[1px] flex-1" style={{ backgroundColor: theme.ongoingBorder }}></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {ongoing.map((ex) => (
              <div
                key={ex._id}
                className="group p-8 border-2 cursor-pointer transition-all duration-500 hover:shadow-xl"
                style={{ borderColor: theme.ongoingBorder, backgroundColor: theme.ongoingBg }}
                onClick={() => navigate('/visitor/exhibitions')}
              >
                <div className="flex items-start justify-between mb-4">
                  <p className="font-serif text-2xl group-hover:text-amber-800 transition-colors" style={{ color: theme.textMain }}>{ex.title}</p>
                  <StatusBadge status={ex.status} />
                </div>
                <div className="flex items-center gap-2 mb-4 text-xs font-medium" style={{ color: theme.textMuted }}>
                   <span className="px-2 py-0.5 rounded" style={{ border: `1px solid ${theme.border}` }}>📍 {ex.venue}</span>
                </div>
                <p className="text-sm leading-relaxed opacity-80 mb-6" style={{ color: theme.textMain }}>{ex.description}</p>
                <div className="text-[10px] tracking-widest uppercase font-bold group-hover:translate-x-2 transition-transform" style={{ color: theme.accent }}>
                  Enter Exhibition →
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All exhibitions list */}
      <div>
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="font-serif text-3xl font-light" style={{ color: theme.textMain }}>The Directory</h2>
            <p className="text-xs italic opacity-60" style={{ color: theme.textMuted }}>Full list of upcoming and past showcases</p>
          </div>
          <button
            onClick={() => navigate('/visitor/exhibitions')}
            className="text-[10px] tracking-[0.3em] uppercase border-b-2 font-bold pb-1 transition-all hover:opacity-50"
            style={{ color: theme.textMain, borderColor: theme.accent }}
          >
            Explore All
          </button>
        </div>

        {exhibitions.length === 0 ? (
          <div className="p-20 border-2 border-dashed text-center rounded-lg" style={{ borderColor: theme.border, backgroundColor: theme.bgSoft }}>
            <p className="font-serif text-xl opacity-40">The gallery is currently empty.</p>
          </div>
        ) : (
          <div className="overflow-x-auto shadow-sm">
            <div className="min-w-[800px] border" style={{ borderColor: theme.border }}>
              {/* Header */}
              <div className="grid px-8 py-5 text-[10px] tracking-[0.2em] uppercase font-bold"
                style={{ 
                  gridTemplateColumns: '2fr 1fr 1fr 1fr', 
                  backgroundColor: theme.bgSoft,
                  color: theme.textMuted,
                  borderBottom: `1px solid ${theme.border}`
                }}>
                <span>Collection Name</span>
                <span>Location</span>
                <span>Schedule</span>
                <span className="text-right">Access Level</span>
              </div>

              {/* Rows */}
              <div className="divide-y" style={{ borderColor: theme.border }}>
                {exhibitions.map((ex) => (
                  <div
                    key={ex._id}
                    className="grid px-8 py-6 items-center transition-all duration-300 cursor-pointer hover:bg-white"
                    style={{ gridTemplateColumns: '2fr 1fr 1fr 1fr' }}
                    onClick={() => navigate('/visitor/exhibitions')}
                  >
                    <div>
                      <p className="text-sm font-semibold mb-1" style={{ color: theme.textMain }}>{ex.title}</p>
                      <p className="text-[10px] italic opacity-60 truncate max-w-[250px]" style={{ color: theme.textMuted }}>{ex.description}</p>
                    </div>
                    <p className="text-xs font-medium" style={{ color: theme.textMuted }}>{ex.venue}</p>
                    <div className="text-[10px] leading-relaxed" style={{ color: theme.textMuted }}>
                      <span className="block font-bold">{new Date(ex.startDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>
                      <span className="opacity-50">— {new Date(ex.endDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                    </div>
                    <div className="flex justify-end">
                      <StatusBadge status={ex.status} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default VisitorDashboard