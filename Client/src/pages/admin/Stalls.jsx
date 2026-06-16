import { useState, useEffect } from 'react'
import { getExhibitionsApi } from '../../api/exhibitionApi.js'
import {
  getStallsByExhibitionApi,
  createStallApi,
  createBulkStallsApi,
} from '../../api/exhibitionApi.js'
import { updateStallApi, deleteStallApi, updateStallStatusApi } from '../../api/stallApi'

const sizeOptions   = ['small', 'medium', 'large']
const statusOptions = ['available', 'booked', 'reserved', 'unavailable']

const statusColors = {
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
  const c = colorMap[value] || colorMap.small
  return (
    <span
      className="px-3 py-1 text-xs tracking-widest uppercase border"
      style={{ backgroundColor: c.bg, color: c.text, borderColor: c.border }}
    >
      {value}
    </span>
  )
}

const emptyForm = {
  stallNumber: '',
  size: 'small',
  price: '',
  zone: '',
  description: '',
  gridRow: '',
  gridCol: '',
}

const AdminStalls = () => {
  const [exhibitions, setExhibitions]     = useState([])
  const [selectedExId, setSelectedExId]   = useState('')
  const [stalls, setStalls]               = useState([])
  const [loadingEx, setLoadingEx]         = useState(true)
  const [loadingStalls, setLoadingStalls] = useState(false)

  const [showModal, setShowModal]         = useState(false)
  const [editTarget, setEditTarget]       = useState(null)
  const [form, setForm]                   = useState(emptyForm)
  const [formError, setFormError]         = useState('')
  const [formLoading, setFormLoading]     = useState(false)

  const [showBulk, setShowBulk]           = useState(false)
  const [bulkText, setBulkText]           = useState('')
  const [bulkError, setBulkError]         = useState('')
  const [bulkLoading, setBulkLoading]     = useState(false)

  const [deleteTarget, setDeleteTarget]   = useState(null)
  const [statusTarget, setStatusTarget]   = useState(null)

  // Load exhibitions for selector
  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getExhibitionsApi()
        const list = res.data.exhibitions || []
        setExhibitions(list)
        if (list.length > 0) setSelectedExId(list[0]._id)
      } catch (err) {
        console.error(err)
      } finally {
        setLoadingEx(false)
      }
    }
    fetch()
  }, [])

  // Load stalls when exhibition changes
  useEffect(() => {
    if (!selectedExId) return
    const fetch = async () => {
      setLoadingStalls(true)
      try {
        const res = await getStallsByExhibitionApi(selectedExId)
        setStalls(res.data.stalls || [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoadingStalls(false)
      }
    }
    fetch()
  }, [selectedExId])

  const refetchStalls = async () => {
    const res = await getStallsByExhibitionApi(selectedExId)
    setStalls(res.data.stalls || [])
  }

  const openCreate = () => {
    setEditTarget(null)
    setForm(emptyForm)
    setFormError('')
    setShowModal(true)
  }

  const openEdit = (stall) => {
    setEditTarget(stall)
    setForm({
      stallNumber: stall.stallNumber,
      size:        stall.size,
      price:       stall.price,
      zone:        stall.zone || '',
      description: stall.description || '',
      gridRow:     stall.gridRow || '',
      gridCol:     stall.gridCol || '',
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
      const payload = {
        ...form,
        price:   Number(form.price),
        gridRow: form.gridRow ? Number(form.gridRow) : undefined,
        gridCol: form.gridCol ? Number(form.gridCol) : undefined,
      }
      if (editTarget) {
        await updateStallApi(editTarget._id, payload)
      } else {
        await createStallApi(selectedExId, payload)
      }
      await refetchStalls()
      closeModal()
    } catch (err) {
      setFormError(err.response?.data?.message || 'Something went wrong.')
    } finally {
      setFormLoading(false)
    }
  }

  const handleDelete = async () => {
    try {
      await deleteStallApi(deleteTarget._id)
      await refetchStalls()
      setDeleteTarget(null)
    } catch (err) {
      console.error(err)
    }
  }

  const handleStatusChange = async (id, status) => {
    try {
      await updateStallStatusApi(id, status)
      await refetchStalls()
      setStatusTarget(null)
    } catch (err) {
      console.error(err)
    }
  }

  // Bulk create — expects JSON array in textarea
  const handleBulkSubmit = async (e) => {
    e.preventDefault()
    setBulkError('')
    setBulkLoading(true)
    try {
      const parsed = JSON.parse(bulkText)
      if (!Array.isArray(parsed)) throw new Error('Must be a JSON array')
      await createBulkStallsApi(selectedExId, parsed)
      await refetchStalls()
      setShowBulk(false)
      setBulkText('')
    } catch (err) {
      setBulkError(err.response?.data?.message || err.message || 'Invalid JSON or server error.')
    } finally {
      setBulkLoading(false)
    }
  }

  const inputClass = "w-full px-0 py-3 bg-transparent border-0 border-b text-sm outline-none transition-colors"
  const inputStyle = { borderColor: '#c8b99a', color: '#2c2416' }
  const labelClass = "block text-xs tracking-widest uppercase mb-2"
  const labelStyle = { color: '#9c8e78' }

  if (loadingEx) {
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
          <h1 className="font-serif text-4xl font-light" style={{ color: '#2c2416' }}>Stalls</h1>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setShowBulk(true)}
            className="px-6 py-3 text-xs tracking-widest uppercase border transition-all"
            style={{ borderColor: '#c8b99a', color: '#9c8e78' }}
            onMouseEnter={(e) => (e.target.style.borderColor = '#2c2416')}
            onMouseLeave={(e) => (e.target.style.borderColor = '#c8b99a')}
          >
            Bulk Add
          </button>
          <button
            onClick={openCreate}
            disabled={!selectedExId}
            className="px-6 py-3 text-xs tracking-widest uppercase transition-all disabled:opacity-40"
            style={{ backgroundColor: '#2c2416', color: '#f5f0e8' }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = '#7a8c5c')}
            onMouseLeave={(e) => (e.target.style.backgroundColor = '#2c2416')}
          >
            + Add Stall
          </button>
        </div>
      </div>

      {/* Exhibition selector */}
      {exhibitions.length === 0 ? (
        <div
          className="p-16 border text-center"
          style={{ borderColor: '#c8b99a', backgroundColor: '#ede8de' }}
        >
          <p className="font-serif text-2xl mb-2" style={{ color: '#2c2416' }}>No exhibitions found</p>
          <p className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>
            Create an exhibition first before adding stalls
          </p>
        </div>
      ) : (
        <>
          {/* Exhibition tabs */}
          <div className="flex gap-2 mb-8 flex-wrap">
            {exhibitions.map((ex) => (
              <button
                key={ex._id}
                onClick={() => setSelectedExId(ex._id)}
                className="px-5 py-2 text-xs tracking-widest uppercase border transition-all"
                style={{
                  backgroundColor: selectedExId === ex._id ? '#2c2416' : 'transparent',
                  color:           selectedExId === ex._id ? '#f5f0e8' : '#9c8e78',
                  borderColor:     selectedExId === ex._id ? '#2c2416' : '#c8b99a',
                }}
              >
                {ex.title}
              </button>
            ))}
          </div>

          {/* Stalls summary */}
          {!loadingStalls && stalls.length > 0 && (
            <div className="grid grid-cols-4 gap-4 mb-8">
              {['available', 'booked', 'reserved', 'unavailable'].map((s) => (
                <div
                  key={s}
                  className="p-4 border"
                  style={{ backgroundColor: '#ede8de', borderColor: '#c8b99a' }}
                >
                  <p className="text-xs tracking-widest uppercase mb-1" style={{ color: '#9c8e78' }}>{s}</p>
                  <p className="font-serif text-3xl font-light" style={{ color: '#2c2416' }}>
                    {stalls.filter((st) => st.status === s).length}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Stalls table */}
          {loadingStalls ? (
            <div className="flex items-center justify-center h-32">
              <p className="text-xs tracking-widest uppercase" style={{ color: '#9c8e78' }}>Loading stalls...</p>
            </div>
          ) : stalls.length === 0 ? (
            <div
              className="p-16 border text-center"
              style={{ borderColor: '#c8b99a', backgroundColor: '#ede8de' }}
            >
              <p className="font-serif text-2xl mb-2" style={{ color: '#2c2416' }}>No stalls yet</p>
              <p className="text-xs tracking-widest uppercase mb-6" style={{ color: '#9c8e78' }}>
                Add individual stalls or use bulk add
              </p>
              <button
                onClick={openCreate}
                className="px-6 py-3 text-xs tracking-widest uppercase"
                style={{ backgroundColor: '#2c2416', color: '#f5f0e8' }}
              >
                Add First Stall →
              </button>
            </div>
          ) : (
            <div className="border" style={{ borderColor: '#c8b99a' }}>
              <div
                className="grid px-6 py-3 border-b text-xs tracking-widest uppercase"
                style={{
                  gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr 1fr',
                  borderColor: '#c8b99a',
                  backgroundColor: '#ede8de',
                  color: '#9c8e78',
                }}
              >
                <span>Stall No.</span>
                <span>Zone</span>
                <span>Size</span>
                <span>Price</span>
                <span>Status</span>
                <span>Actions</span>
              </div>

              {stalls.map((stall) => (
                <div
                  key={stall._id}
                  className="grid px-6 py-4 border-b items-center transition-colors"
                  style={{
                    gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr 1fr',
                    borderColor: '#c8b99a',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#ede8de')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  <p className="text-sm font-medium" style={{ color: '#2c2416' }}>
                    {stall.stallNumber}
                  </p>
                  <p className="text-sm" style={{ color: '#9c8e78' }}>
                    {stall.zone || '—'}
                  </p>
                  <Badge value={stall.size} colorMap={sizeColors} />
                  <p className="text-sm" style={{ color: '#2c2416' }}>
                    ₹{stall.price.toLocaleString('en-IN')}
                  </p>
                  <button onClick={() => setStatusTarget(stall)}>
                    <Badge value={stall.status} colorMap={statusColors} />
                  </button>
                  <div className="flex gap-4">
                    <button
                      onClick={() => openEdit(stall)}
                      className="text-xs tracking-widest uppercase transition-colors"
                      style={{ color: '#9c8e78' }}
                      onMouseEnter={(e) => (e.target.style.color = '#2c2416')}
                      onMouseLeave={(e) => (e.target.style.color = '#9c8e78')}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => setDeleteTarget(stall)}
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
        </>
      )}

      {/* ── Create / Edit Modal ── */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(44,36,22,0.5)' }}>
          <div className="w-full max-w-lg mx-4 p-10 overflow-y-auto max-h-screen"
            style={{ backgroundColor: '#f5f0e8' }}>
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-serif text-2xl font-light" style={{ color: '#2c2416' }}>
                {editTarget ? 'Edit Stall' : 'New Stall'}
              </h2>
              <button onClick={closeModal} className="text-xs tracking-widest uppercase"
                style={{ color: '#9c8e78' }}>Close</button>
            </div>

            {formError && (
              <div className="mb-6 px-4 py-3 text-sm border"
                style={{ backgroundColor: '#fdf3f0', borderColor: '#d4846a', color: '#9c4a30' }}>
                {formError}
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className={labelClass} style={labelStyle}>Stall Number *</label>
                  <input name="stallNumber" value={form.stallNumber} onChange={handleFormChange}
                    required className={inputClass} style={inputStyle} placeholder="e.g. A1"
                    onFocus={(e) => (e.target.style.borderColor = '#7a8c5c')}
                    onBlur={(e) => (e.target.style.borderColor = '#c8b99a')} />
                </div>
                <div>
                  <label className={labelClass} style={labelStyle}>Zone</label>
                  <input name="zone" value={form.zone} onChange={handleFormChange}
                    className={inputClass} style={inputStyle} placeholder="e.g. A, Food Court"
                    onFocus={(e) => (e.target.style.borderColor = '#7a8c5c')}
                    onBlur={(e) => (e.target.style.borderColor = '#c8b99a')} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className={labelClass} style={labelStyle}>Size *</label>
                  <select name="size" value={form.size} onChange={handleFormChange}
                    className={inputClass} style={inputStyle}>
                    {sizeOptions.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass} style={labelStyle}>Price (₹) *</label>
                  <input type="number" name="price" value={form.price} onChange={handleFormChange}
                    required className={inputClass} style={inputStyle} placeholder="5000"
                    onFocus={(e) => (e.target.style.borderColor = '#7a8c5c')}
                    onBlur={(e) => (e.target.style.borderColor = '#c8b99a')} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className={labelClass} style={labelStyle}>Grid Row</label>
                  <input type="number" name="gridRow" value={form.gridRow} onChange={handleFormChange}
                    className={inputClass} style={inputStyle} placeholder="1"
                    onFocus={(e) => (e.target.style.borderColor = '#7a8c5c')}
                    onBlur={(e) => (e.target.style.borderColor = '#c8b99a')} />
                </div>
                <div>
                  <label className={labelClass} style={labelStyle}>Grid Col</label>
                  <input type="number" name="gridCol" value={form.gridCol} onChange={handleFormChange}
                    className={inputClass} style={inputStyle} placeholder="1"
                    onFocus={(e) => (e.target.style.borderColor = '#7a8c5c')}
                    onBlur={(e) => (e.target.style.borderColor = '#c8b99a')} />
                </div>
              </div>

              <div>
                <label className={labelClass} style={labelStyle}>Description</label>
                <textarea name="description" value={form.description} onChange={handleFormChange}
                  rows={2} className={`${inputClass} resize-none`} style={inputStyle}
                  placeholder="Optional notes"
                  onFocus={(e) => (e.target.style.borderColor = '#7a8c5c')}
                  onBlur={(e) => (e.target.style.borderColor = '#c8b99a')} />
              </div>

              <div className="flex gap-3 pt-4">
                <button type="button" onClick={closeModal}
                  className="flex-1 py-4 text-xs tracking-widest uppercase border"
                  style={{ borderColor: '#c8b99a', color: '#9c8e78' }}>
                  Cancel
                </button>
                <button type="submit" disabled={formLoading}
                  className="flex-1 py-4 text-xs tracking-widest uppercase font-medium disabled:opacity-50"
                  style={{ backgroundColor: '#2c2416', color: '#f5f0e8' }}
                  onMouseEnter={(e) => !formLoading && (e.target.style.backgroundColor = '#7a8c5c')}
                  onMouseLeave={(e) => (e.target.style.backgroundColor = '#2c2416')}>
                  {formLoading ? 'Saving...' : editTarget ? 'Save Changes →' : 'Create →'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Bulk Add Modal ── */}
      {showBulk && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(44,36,22,0.5)' }}>
          <div className="w-full max-w-lg mx-4 p-10" style={{ backgroundColor: '#f5f0e8' }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-2xl font-light" style={{ color: '#2c2416' }}>Bulk Add Stalls</h2>
              <button onClick={() => setShowBulk(false)} className="text-xs tracking-widest uppercase"
                style={{ color: '#9c8e78' }}>Close</button>
            </div>
            <p className="text-xs mb-6" style={{ color: '#9c8e78' }}>
              Paste a JSON array of stall objects. Each needs stallNumber, size, price.
            </p>
            <div
              className="mb-4 p-3 text-xs font-mono"
              style={{ backgroundColor: '#ede8de', color: '#9c8e78' }}
            >
              {`[{"stallNumber":"A1","size":"small","price":3000,"zone":"A"},{"stallNumber":"A2","size":"medium","price":5000,"zone":"A"}]`}
            </div>

            {bulkError && (
              <div className="mb-4 px-4 py-3 text-sm border"
                style={{ backgroundColor: '#fdf3f0', borderColor: '#d4846a', color: '#9c4a30' }}>
                {bulkError}
              </div>
            )}

            <form onSubmit={handleBulkSubmit}>
              <textarea
                value={bulkText}
                onChange={(e) => setBulkText(e.target.value)}
                rows={6}
                className="w-full p-3 text-xs font-mono border outline-none resize-none mb-6"
                style={{ borderColor: '#c8b99a', backgroundColor: 'transparent', color: '#2c2416' }}
                placeholder="Paste JSON array here..."
              />
              <div className="flex gap-3">
                <button type="button" onClick={() => setShowBulk(false)}
                  className="flex-1 py-4 text-xs tracking-widest uppercase border"
                  style={{ borderColor: '#c8b99a', color: '#9c8e78' }}>
                  Cancel
                </button>
                <button type="submit" disabled={bulkLoading}
                  className="flex-1 py-4 text-xs tracking-widest uppercase font-medium disabled:opacity-50"
                  style={{ backgroundColor: '#2c2416', color: '#f5f0e8' }}>
                  {bulkLoading ? 'Adding...' : 'Add Stalls →'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Delete Confirm ── */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(44,36,22,0.5)' }}>
          <div className="w-full max-w-md mx-4 p-10" style={{ backgroundColor: '#f5f0e8' }}>
            <h2 className="font-serif text-2xl font-light mb-3" style={{ color: '#2c2416' }}>Delete Stall?</h2>
            <p className="text-sm mb-8" style={{ color: '#9c8e78' }}>
              Stall <strong style={{ color: '#2c2416' }}>{deleteTarget.stallNumber}</strong> will be permanently deleted.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteTarget(null)}
                className="flex-1 py-4 text-xs tracking-widest uppercase border"
                style={{ borderColor: '#c8b99a', color: '#9c8e78' }}>Cancel</button>
              <button onClick={handleDelete}
                className="flex-1 py-4 text-xs tracking-widest uppercase font-medium"
                style={{ backgroundColor: '#9c4a30', color: '#f5f0e8' }}>Delete →</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Status Change ── */}
      {statusTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: 'rgba(44,36,22,0.5)' }}>
          <div className="w-full max-w-sm mx-4 p-10" style={{ backgroundColor: '#f5f0e8' }}>
            <h2 className="font-serif text-2xl font-light mb-2" style={{ color: '#2c2416' }}>Change Status</h2>
            <p className="text-xs tracking-widest uppercase mb-6" style={{ color: '#9c8e78' }}>
              Stall {statusTarget.stallNumber}
            </p>
            <div className="space-y-2">
              {statusOptions.map((s) => (
                <button key={s} onClick={() => handleStatusChange(statusTarget._id, s)}
                  className="w-full px-4 py-3 text-xs tracking-widest uppercase border text-left transition-all"
                  style={{
                    backgroundColor: statusTarget.status === s ? '#2c2416' : 'transparent',
                    color: statusTarget.status === s ? '#f5f0e8' : '#9c8e78',
                    borderColor: '#c8b99a',
                  }}>
                  {s} {statusTarget.status === s ? '✓' : ''}
                </button>
              ))}
            </div>
            <button onClick={() => setStatusTarget(null)}
              className="w-full mt-4 py-3 text-xs tracking-widest uppercase"
              style={{ color: '#9c8e78' }}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminStalls