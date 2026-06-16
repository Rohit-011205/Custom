import { useState, useEffect } from 'react'
import {
  getExhibitionsApi,
  createExhibitionApi,
  updateExhibitionApi,
  deleteExhibitionApi,
  updateExhibitionStatusApi,
} from '../../api/exhibitionApi'

const statusOptions = ['draft', 'published', 'ongoing', 'completed', 'cancelled']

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
      className="px-3 py-1 text-xs tracking-widest uppercase border"
      style={{ backgroundColor: c.bg, color: c.text, borderColor: c.border }}
    >
      {status}
    </span>
  )
}

const emptyForm = {
  title: '',
  description: '',
  venue: '',
  startDate: '',
  endDate: '',
}

const AdminExhibitions = () => {
  const [exhibitions, setExhibitions] = useState([])
  const [loading, setLoading]         = useState(true)
  const [showModal, setShowModal]     = useState(false)
  const [editTarget, setEditTarget]   = useState(null) // null = create, obj = edit
  const [form, setForm]               = useState(emptyForm)
  const [formError, setFormError]     = useState('')
  const [formLoading, setFormLoading] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [statusTarget, setStatusTarget] = useState(null) // { id, current }

  const fetchExhibitions = async () => {
    try {
      const res = await getExhibitionsApi()
      setExhibitions(res.data.exhibitions || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchExhibitions() }, [])

  const openCreate = () => {
    setEditTarget(null)
    setForm(emptyForm)
    setFormError('')
    setShowModal(true)
  }

  const openEdit = (ex) => {
    setEditTarget(ex)
    setForm({
      title:       ex.title,
      description: ex.description || '',
      venue:       ex.venue,
      startDate:   ex.startDate?.slice(0, 10),
      endDate:     ex.endDate?.slice(0, 10),
    })
    setFormError('')
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setEditTarget(null)
    setForm(emptyForm)
    setFormError('')
  }

  const handleFormChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    setFormError('')
    setFormLoading(true)

    try {
      if (editTarget) {
        await updateExhibitionApi(editTarget._id, form)
      } else {
        await createExhibitionApi(form)
      }
      await fetchExhibitions()
      closeModal()
    } catch (err) {
      setFormError(err.response?.data?.message || 'Something went wrong.')
    } finally {
      setFormLoading(false)
    }
  }

  const handleDelete = async () => {
    try {
      await deleteExhibitionApi(deleteTarget._id)
      await fetchExhibitions()
      setDeleteTarget(null)
    } catch (err) {
      console.error(err)
    }
  }

  const handleStatusChange = async (id, status) => {
    try {
      await updateExhibitionStatusApi(id, status)
      await fetchExhibitions()
      setStatusTarget(null)
    } catch (err) {
      console.error(err)
    }
  }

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
          <h1 className="font-serif text-4xl font-light" style={{ color: '#2c2416' }}>Exhibitions</h1>
        </div>
        <button
          onClick={openCreate}
          className="px-6 py-3 text-xs tracking-widest uppercase transition-all duration-200"
          style={{ backgroundColor: '#2c2416', color: '#f5f0e8' }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = '#7a8c5c')}
          onMouseLeave={(e) => (e.target.style.backgroundColor = '#2c2416')}
        >
          + New Exhibition
        </button>
      </div>

      {/* Table */}
      {exhibitions.length === 0 ? (
        <div
          className="p-16 border text-center"
          style={{ borderColor: '#c8b99a', backgroundColor: '#ede8de' }}
        >
          <p className="font-serif text-2xl mb-2" style={{ color: '#2c2416' }}>No exhibitions yet</p>
          <p className="text-xs tracking-widest uppercase mb-6" style={{ color: '#9c8e78' }}>
            Create your first exhibition to get started
          </p>
          <button
            onClick={openCreate}
            className="px-6 py-3 text-xs tracking-widest uppercase"
            style={{ backgroundColor: '#2c2416', color: '#f5f0e8' }}
          >
            Create Exhibition →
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
            <span>Title</span>
            <span>Venue</span>
            <span>Dates</span>
            <span>Status</span>
            <span>Actions</span>
          </div>

          {exhibitions.map((ex) => (
            <div
              key={ex._id}
              className="grid px-6 py-4 border-b items-center transition-colors"
              style={{
                gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr',
                borderColor: '#c8b99a',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#ede8de')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
            >
              {/* Title */}
              <div>
                <p className="text-sm font-medium" style={{ color: '#2c2416' }}>{ex.title}</p>
                {ex.description && (
                  <p className="text-xs mt-1 truncate max-w-xs" style={{ color: '#9c8e78' }}>
                    {ex.description}
                  </p>
                )}
              </div>

              {/* Venue */}
              <p className="text-sm" style={{ color: '#9c8e78' }}>{ex.venue}</p>

              {/* Dates */}
              <div>
                <p className="text-xs" style={{ color: '#9c8e78' }}>
                  {new Date(ex.startDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                </p>
                <p className="text-xs" style={{ color: '#9c8e78' }}>
                  → {new Date(ex.endDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                </p>
              </div>

              {/* Status */}
              <div>
                <button onClick={() => setStatusTarget(ex)}>
                  <StatusBadge status={ex.status} />
                </button>
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                <button
                  onClick={() => openEdit(ex)}
                  className="text-xs tracking-widest uppercase transition-colors"
                  style={{ color: '#9c8e78' }}
                  onMouseEnter={(e) => (e.target.style.color = '#2c2416')}
                  onMouseLeave={(e) => (e.target.style.color = '#9c8e78')}
                >
                  Edit
                </button>
                <button
                  onClick={() => setDeleteTarget(ex)}
                  className="text-xs tracking-widest uppercase transition-colors"
                  style={{ color: '#9c8e78' }}
                  onMouseEnter={(e) => (e.target.style.color = '#9c4a30')}
                  onMouseLeave={(e) => (e.target.style.color = '#9c8e78')}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Create / Edit Modal ── */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(44,36,22,0.5)' }}>
          <div
            className="w-full max-w-lg mx-4 p-10"
            style={{ backgroundColor: '#f5f0e8' }}
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-serif text-2xl font-light" style={{ color: '#2c2416' }}>
                {editTarget ? 'Edit Exhibition' : 'New Exhibition'}
              </h2>
              <button
                onClick={closeModal}
                className="text-xs tracking-widest uppercase"
                style={{ color: '#9c8e78' }}
              >
                Close
              </button>
            </div>

            {formError && (
              <div className="mb-6 px-4 py-3 text-sm border"
                style={{ backgroundColor: '#fdf3f0', borderColor: '#d4846a', color: '#9c4a30' }}>
                {formError}
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div>
                <label className={labelClass} style={labelStyle}>Title *</label>
                <input
                  name="title" value={form.title} onChange={handleFormChange}
                  required className={inputClass} style={inputStyle}
                  placeholder="Exhibition title"
                  onFocus={(e) => (e.target.style.borderColor = '#7a8c5c')}
                  onBlur={(e) => (e.target.style.borderColor = '#c8b99a')}
                />
              </div>

              <div>
                <label className={labelClass} style={labelStyle}>Venue *</label>
                <input
                  name="venue" value={form.venue} onChange={handleFormChange}
                  required className={inputClass} style={inputStyle}
                  placeholder="Hall name or address"
                  onFocus={(e) => (e.target.style.borderColor = '#7a8c5c')}
                  onBlur={(e) => (e.target.style.borderColor = '#c8b99a')}
                />
              </div>

              <div>
                <label className={labelClass} style={labelStyle}>Description</label>
                <textarea
                  name="description" value={form.description} onChange={handleFormChange}
                  rows={3} className={`${inputClass} resize-none`} style={inputStyle}
                  placeholder="Brief description"
                  onFocus={(e) => (e.target.style.borderColor = '#7a8c5c')}
                  onBlur={(e) => (e.target.style.borderColor = '#c8b99a')}
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className={labelClass} style={labelStyle}>Start Date *</label>
                  <input
                    type="date" name="startDate" value={form.startDate} onChange={handleFormChange}
                    required className={inputClass} style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = '#7a8c5c')}
                    onBlur={(e) => (e.target.style.borderColor = '#c8b99a')}
                  />
                </div>
                <div>
                  <label className={labelClass} style={labelStyle}>End Date *</label>
                  <input
                    type="date" name="endDate" value={form.endDate} onChange={handleFormChange}
                    required className={inputClass} style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = '#7a8c5c')}
                    onBlur={(e) => (e.target.style.borderColor = '#c8b99a')}
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button" onClick={closeModal}
                  className="flex-1 py-4 text-xs tracking-widest uppercase border transition-all"
                  style={{ borderColor: '#c8b99a', color: '#9c8e78' }}
                >
                  Cancel
                </button>
                <button
                  type="submit" disabled={formLoading}
                  className="flex-1 py-4 text-xs tracking-widest uppercase font-medium transition-all disabled:opacity-50"
                  style={{ backgroundColor: '#2c2416', color: '#f5f0e8' }}
                  onMouseEnter={(e) => !formLoading && (e.target.style.backgroundColor = '#7a8c5c')}
                  onMouseLeave={(e) => (e.target.style.backgroundColor = '#2c2416')}
                >
                  {formLoading ? 'Saving...' : editTarget ? 'Save Changes →' : 'Create →'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Delete Confirm Modal ── */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(44,36,22,0.5)' }}>
          <div className="w-full max-w-md mx-4 p-10" style={{ backgroundColor: '#f5f0e8' }}>
            <h2 className="font-serif text-2xl font-light mb-3" style={{ color: '#2c2416' }}>
              Delete Exhibition?
            </h2>
            <p className="text-sm mb-2" style={{ color: '#9c8e78' }}>
              You are about to delete <strong style={{ color: '#2c2416' }}>{deleteTarget.title}</strong>.
            </p>
            <p className="text-xs tracking-widest uppercase mb-8" style={{ color: '#9c4a30' }}>
              This will also delete all stalls under this exhibition.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="flex-1 py-4 text-xs tracking-widest uppercase border"
                style={{ borderColor: '#c8b99a', color: '#9c8e78' }}
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 py-4 text-xs tracking-widest uppercase font-medium"
                style={{ backgroundColor: '#9c4a30', color: '#f5f0e8' }}
              >
                Delete →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Status Change Modal ── */}
      {statusTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(44,36,22,0.5)' }}>
          <div className="w-full max-w-sm mx-4 p-10" style={{ backgroundColor: '#f5f0e8' }}>
            <h2 className="font-serif text-2xl font-light mb-2" style={{ color: '#2c2416' }}>
              Change Status
            </h2>
            <p className="text-xs tracking-widest uppercase mb-6" style={{ color: '#9c8e78' }}>
              {statusTarget.title}
            </p>
            <div className="space-y-2">
              {statusOptions.map((s) => (
                <button
                  key={s}
                  onClick={() => handleStatusChange(statusTarget._id, s)}
                  className="w-full px-4 py-3 text-xs tracking-widest uppercase border text-left transition-all"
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
            <button
              onClick={() => setStatusTarget(null)}
              className="w-full mt-4 py-3 text-xs tracking-widest uppercase"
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

export default AdminExhibitions