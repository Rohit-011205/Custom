import { useState, useEffect } from 'react'
import axiosInstance from '../../api/axiosInstance'

const roleColors = {
  admin:     { bg: '#f0eaf8', text: '#5a3a7a', border: '#a080c8' },
  exhibitor: { bg: '#eaf0f8', text: '#3a5a7a', border: '#80a0c8' },
  visitor:   { bg: '#f5f0e8', text: '#9c8e78', border: '#c8b99a' },
}

const RoleBadge = ({ role }) => {
  const c = roleColors[role] || roleColors.visitor
  return (
    <span
      className="px-3 py-1 text-xs tracking-widest uppercase border"
      style={{ backgroundColor: c.bg, color: c.text, borderColor: c.border }}
    >
      {role}
    </span>
  )
}

const AdminUsers = () => {
  const [users, setUsers]           = useState([])
  const [loading, setLoading]       = useState(true)
  const [filterRole, setFilterRole] = useState('')
  const [detailTarget, setDetailTarget] = useState(null)
  const [showCreateAdmin, setShowCreateAdmin] = useState(false)
  const [adminForm, setAdminForm]   = useState({ name: '', email: '', password: '' })
  const [formError, setFormError]   = useState('')
  const [formLoading, setFormLoading] = useState(false)
  const [formSuccess, setFormSuccess] = useState('')

  const fetchUsers = async () => {
    try {
      const params = filterRole ? { role: filterRole } : {}
      const res = await axiosInstance.get('/auth/users', { params })
      setUsers(res.data.users || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchUsers() }, [filterRole])

  const handleToggleActive = async (user) => {
    try {
      await axiosInstance.patch(`/auth/users/${user._id}/toggle-active`)
      await fetchUsers()
      if (detailTarget?._id === user._id) {
        setDetailTarget((prev) => ({ ...prev, isActive: !prev.isActive }))
      }
    } catch (err) {
      console.error(err)
    }
  }

  const handleCreateAdmin = async (e) => {
    e.preventDefault()
    setFormError('')
    setFormSuccess('')
    setFormLoading(true)
    try {
      await axiosInstance.post('/auth/create-admin', adminForm)
      setFormSuccess('Admin account created successfully.')
      setAdminForm({ name: '', email: '', password: '' })
      await fetchUsers()
    } catch (err) {
      setFormError(err.response?.data?.message || 'Something went wrong.')
    } finally {
      setFormLoading(false)
    }
  }

  const roleFilters = ['', 'admin', 'exhibitor', 'visitor']

  const inputClass = "w-full px-0 py-3 bg-transparent border-0 border-b text-sm outline-none transition-colors"
  const inputStyle = { borderColor: '#c8b99a', color: '#2c2416' }
  const labelClass = "block text-xs tracking-widest uppercase mb-2"
  const labelStyle = { color: '#9c8e78' }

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
          <h1 className="font-serif text-4xl font-light" style={{ color: '#2c2416' }}>Users</h1>
        </div>

        <div className="flex items-center gap-4">
          {/* Role counts */}
          <div className="flex gap-4 mr-4">
            {['admin', 'exhibitor', 'visitor'].map((r) => (
              <div key={r} className="text-right">
                <p className="font-serif text-2xl font-light" style={{ color: '#2c2416' }}>
                  {users.filter((u) => u.role === r).length}
                </p>
                <p className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>{r}s</p>
              </div>
            ))}
          </div>

          <button
            onClick={() => { setShowCreateAdmin(true); setFormError(''); setFormSuccess('') }}
            className="px-6 py-3 text-xs tracking-widest uppercase transition-all"
            style={{ backgroundColor: '#2c2416', color: '#f5f0e8' }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = '#7a8c5c')}
            onMouseLeave={(e) => (e.target.style.backgroundColor = '#2c2416')}
          >
            + New Admin
          </button>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-8">
        {roleFilters.map((r) => (
          <button
            key={r}
            onClick={() => setFilterRole(r)}
            className="px-5 py-2 text-xs tracking-widest uppercase border transition-all"
            style={{
              backgroundColor: filterRole === r ? '#2c2416' : 'transparent',
              color:           filterRole === r ? '#f5f0e8' : '#9c8e78',
              borderColor:     filterRole === r ? '#2c2416' : '#c8b99a',
            }}
          >
            {r === '' ? 'All' : r + 's'}
          </button>
        ))}
      </div>

      {/* Table */}
      {users.length === 0 ? (
        <div
          className="p-16 border text-center"
          style={{ borderColor: '#c8b99a', backgroundColor: '#ede8de' }}
        >
          <p className="font-serif text-2xl" style={{ color: '#2c2416' }}>No users found</p>
        </div>
      ) : (
        <div className="border" style={{ borderColor: '#c8b99a' }}>
          <div
            className="grid px-6 py-3 border-b text-xs tracking-widest uppercase"
            style={{
              gridTemplateColumns: '2fr 2fr 1fr 1fr 1fr',
              borderColor: '#c8b99a',
              backgroundColor: '#ede8de',
              color: '#9c8e78',
            }}
          >
            <span>Name</span>
            <span>Email</span>
            <span>Role</span>
            <span>Status</span>
            <span>Actions</span>
          </div>

          {users.map((user) => (
            <div
              key={user._id}
              className="grid px-6 py-4 border-b items-center transition-colors"
              style={{
                gridTemplateColumns: '2fr 2fr 1fr 1fr 1fr',
                borderColor: '#c8b99a',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#ede8de')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              {/* Name */}
              <div>
                <p className="text-sm font-medium" style={{ color: '#2c2416' }}>{user.name}</p>
                {user.companyName && (
                  <p className="text-xs" style={{ color: '#9c8e78' }}>{user.companyName}</p>
                )}
              </div>

              {/* Email */}
              <p className="text-sm" style={{ color: '#9c8e78' }}>{user.email}</p>

              {/* Role */}
              <RoleBadge role={user.role} />

              {/* Active status */}
              <span
                className="text-xs tracking-widest uppercase"
                style={{ color: user.isActive ? '#5a7a3a' : '#7a3a3a' }}
              >
                {user.isActive ? 'Active' : 'Inactive'}
              </span>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => setDetailTarget(user)}
                  className="text-xs tracking-widest uppercase transition-colors"
                  style={{ color: '#9c8e78' }}
                  onMouseEnter={(e) => (e.target.style.color = '#2c2416')}
                  onMouseLeave={(e) => (e.target.style.color = '#9c8e78')}
                >
                  View
                </button>
                <button
                  onClick={() => handleToggleActive(user)}
                  className="text-xs tracking-widest uppercase transition-colors"
                  style={{ color: '#9c8e78' }}
                  onMouseEnter={(e) => (e.target.style.color = user.isActive ? '#9c4a30' : '#5a7a3a')}
                  onMouseLeave={(e) => (e.target.style.color = '#9c8e78')}
                >
                  {user.isActive ? 'Deactivate' : 'Activate'}
                </button>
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
                User Detail
              </h2>
              <button onClick={() => setDetailTarget(null)}
                className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>
                Close
              </button>
            </div>

            {/* Avatar initial */}
            <div className="flex items-center gap-4 mb-8">
              <div
                className="w-14 h-14 flex items-center justify-center text-xl font-serif"
                style={{ backgroundColor: '#2c2416', color: '#f5f0e8' }}
              >
                {detailTarget.name?.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-serif text-xl" style={{ color: '#2c2416' }}>{detailTarget.name}</p>
                <RoleBadge role={detailTarget.role} />
              </div>
            </div>

            {[
              { label: 'Email',       value: detailTarget.email },
              { label: 'Company',     value: detailTarget.companyName || '—' },
              { label: 'Phone',       value: detailTarget.phone || '—' },
              { label: 'Status',      value: detailTarget.isActive ? 'Active' : 'Inactive' },
              { label: 'Verified',    value: detailTarget.isVerified ? 'Yes' : 'No' },
              { label: 'Joined',      value: new Date(detailTarget.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between py-3 border-b"
                style={{ borderColor: '#c8b99a' }}>
                <p className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>{label}</p>
                <p className="text-sm" style={{ color: '#2c2416' }}>{value}</p>
              </div>
            ))}

            <button
              onClick={() => handleToggleActive(detailTarget)}
              className="w-full mt-6 py-4 text-xs tracking-widest uppercase transition-all"
              style={{
                backgroundColor: detailTarget.isActive ? '#9c4a30' : '#5a7a3a',
                color: '#f5f0e8',
              }}
            >
              {detailTarget.isActive ? 'Deactivate Account →' : 'Activate Account →'}
            </button>
          </div>
        </div>
      )}

      {/* ── Create Admin Modal ── */}
      {showCreateAdmin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(44,36,22,0.5)' }}>
          <div className="w-full max-w-md mx-4 p-10" style={{ backgroundColor: '#f5f0e8' }}>
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-serif text-2xl font-light" style={{ color: '#2c2416' }}>
                New Admin Account
              </h2>
              <button
                onClick={() => setShowCreateAdmin(false)}
                className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>
                Close
              </button>
            </div>

            {formError && (
              <div className="mb-6 px-4 py-3 text-sm border"
                style={{ backgroundColor: '#fdf3f0', borderColor: '#d4846a', color: '#9c4a30' }}>
                {formError}
              </div>
            )}
            {formSuccess && (
              <div className="mb-6 px-4 py-3 text-sm border"
                style={{ backgroundColor: '#f0f4ea', borderColor: '#a0b880', color: '#5a7a3a' }}>
                {formSuccess}
              </div>
            )}

            <form onSubmit={handleCreateAdmin} className="space-y-6">
              <div>
                <label className={labelClass} style={labelStyle}>Full Name *</label>
                <input
                  type="text" value={adminForm.name} required
                  onChange={(e) => setAdminForm((p) => ({ ...p, name: e.target.value }))}
                  className={inputClass} style={inputStyle} placeholder="Admin name"
                  onFocus={(e) => (e.target.style.borderColor = '#7a8c5c')}
                  onBlur={(e) => (e.target.style.borderColor = '#c8b99a')}
                />
              </div>
              <div>
                <label className={labelClass} style={labelStyle}>Email *</label>
                <input
                  type="email" value={adminForm.email} required
                  onChange={(e) => setAdminForm((p) => ({ ...p, email: e.target.value }))}
                  className={inputClass} style={inputStyle} placeholder="admin@example.com"
                  onFocus={(e) => (e.target.style.borderColor = '#7a8c5c')}
                  onBlur={(e) => (e.target.style.borderColor = '#c8b99a')}
                />
              </div>
              <div>
                <label className={labelClass} style={labelStyle}>Password *</label>
                <input
                  type="password" value={adminForm.password} required
                  onChange={(e) => setAdminForm((p) => ({ ...p, password: e.target.value }))}
                  className={inputClass} style={inputStyle} placeholder="Min. 6 characters"
                  onFocus={(e) => (e.target.style.borderColor = '#7a8c5c')}
                  onBlur={(e) => (e.target.style.borderColor = '#c8b99a')}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setShowCreateAdmin(false)}
                  className="flex-1 py-4 text-xs tracking-widest uppercase border"
                  style={{ borderColor: '#c8b99a', color: '#9c8e78' }}>
                  Cancel
                </button>
                <button type="submit" disabled={formLoading}
                  className="flex-1 py-4 text-xs tracking-widest uppercase font-medium disabled:opacity-50"
                  style={{ backgroundColor: '#2c2416', color: '#f5f0e8' }}
                  onMouseEnter={(e) => !formLoading && (e.target.style.backgroundColor = '#7a8c5c')}
                  onMouseLeave={(e) => (e.target.style.backgroundColor = '#2c2416')}>
                  {formLoading ? 'Creating...' : 'Create Admin →'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminUsers