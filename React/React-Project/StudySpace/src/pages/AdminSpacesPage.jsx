import { useState } from 'react'
import { FiEdit2, FiMapPin, FiPlus, FiTrash2 } from 'react-icons/fi'
import Modal from '../components/Modal'
import { useStudy } from '../context/StudyContext'
import { useToast } from '../context/ToastContext'
import { ALL_FACILITIES, formatCurrency } from '../data/seedData'

const EMPTY_FORM = {
  name: '',
  category: 'Silent Library',
  area: '',
  address: '',
  latitude: 13.0604,
  longitude: 80.2496,
  totalSeats: 24,
  availableSeats: 20,
  pricePerHour: 45,
  pricePerDay: 280,
  pricePerMonth: 2800,
  openingHours: '06:00 AM – 10:00 PM',
  imageUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=85',
  description: '',
  facilities: ['Free Wi-Fi', 'Air Conditioning', 'Charging Points', 'Silent Zone'],
}

export default function AdminSpacesPage() {
  const { spaces, addSpace, updateSpace, deleteSpace } = useStudy()
  const { showToast } = useToast()

  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [error, setError] = useState('')

  const openAdd = () => {
    setEditingId(null)
    setForm(EMPTY_FORM)
    setError('')
    setModalOpen(true)
  }

  const openEdit = (space) => {
    setEditingId(space._id)
    setForm({
      name: space.name,
      category: space.category || 'Silent Library',
      area: space.area || '',
      address: space.address,
      latitude: space.latitude,
      longitude: space.longitude,
      totalSeats: space.totalSeats,
      availableSeats: space.availableSeats,
      pricePerHour: space.pricePerHour,
      pricePerDay: space.pricePerDay || space.pricePerHour * 7,
      pricePerMonth: space.pricePerMonth || space.pricePerHour * 70,
      openingHours: space.openingHours,
      imageUrl: space.images?.[0] || EMPTY_FORM.imageUrl,
      description: space.description || '',
      facilities: space.facilities || [],
    })
    setError('')
    setModalOpen(true)
  }

  const toggleFacility = (facility) => {
    setForm((prev) => ({
      ...prev,
      facilities: prev.facilities.includes(facility)
        ? prev.facilities.filter((f) => f !== facility)
        : [...prev.facilities, facility],
    }))
  }

  const handleSave = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.address.trim()) {
      setError('Library name and full address are required.')
      return
    }
    if (Number(form.availableSeats) > Number(form.totalSeats)) {
      setError('Available seats cannot exceed total seats.')
      return
    }

    const payload = {
      name: form.name.trim(),
      category: form.category,
      area: form.area.trim() || 'Chennai',
      city: 'Chennai',
      address: form.address.trim(),
      latitude: Number(form.latitude),
      longitude: Number(form.longitude),
      totalSeats: Number(form.totalSeats),
      availableSeats: Number(form.availableSeats),
      pricePerHour: Number(form.pricePerHour),
      pricePerDay: Number(form.pricePerDay),
      pricePerMonth: Number(form.pricePerMonth),
      openingHours: form.openingHours.trim(),
      description: form.description.trim() || 'Quiet, distraction-free study space with modern amenities.',
      facilities: form.facilities,
      images: [form.imageUrl.trim() || EMPTY_FORM.imageUrl],
    }

    if (editingId) {
      await updateSpace(editingId, payload)
      showToast('Study space updated successfully.', 'success')
    } else {
      await addSpace(payload)
      showToast('New study space added!', 'success')
    }
    setModalOpen(false)
  }

  const handleDelete = async (space) => {
    if (!window.confirm(`Delete "${space.name}"? This cannot be undone.`)) return
    await deleteSpace(space._id)
    showToast(`Deleted ${space.name}.`, 'info')
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl">Manage Study Spaces</h1>
          <p className="mt-1 text-sm text-slate-600">
            Add new libraries, update pricing and seat counts, or remove spaces.
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0B1F3A] to-[#6D28D9] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:opacity-95"
        >
          <FiPlus className="h-4 w-4" /> Add New Library
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {spaces.map((sp) => (
          <div
            key={sp._id}
            className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
          >
            <img src={sp.images?.[0]} alt={sp.name} className="h-40 w-full object-cover" />
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-[#0B1F3A]">{sp.name}</h3>
                <span className="shrink-0 rounded-lg bg-purple-50 px-2 py-0.5 text-xs font-extrabold text-[#6D28D9]">
                  {formatCurrency(sp.pricePerHour)}/h
                </span>
              </div>
              <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                <FiMapPin className="h-3.5 w-3.5 shrink-0 text-[#06B6D4]" />
                <span className="truncate">{sp.address}</span>
              </p>
              <div className="mt-3 flex items-center justify-between text-xs font-semibold text-slate-700">
                <span>{sp.category}</span>
                <span className={sp.availableSeats > 0 ? 'text-emerald-600' : 'text-rose-600'}>
                  {sp.availableSeats} / {sp.totalSeats} seats open
                </span>
              </div>

              <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3 mt-auto">
                <button
                  type="button"
                  onClick={() => openEdit(sp)}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2 text-xs font-bold text-[#0B1F3A] hover:bg-slate-50"
                >
                  <FiEdit2 className="h-3.5 w-3.5" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(sp)}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100"
                >
                  <FiTrash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Study Space' : 'Add New Study Space'}
        subtitle="Changes immediately reflect across Explore, Map, and Booking pages."
        size="lg"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-500">Library Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm focus:border-[#6D28D9] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-500">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
              >
                <option>Silent Library</option>
                <option>Reading Hall</option>
                <option>Co-Working Study</option>
                <option>24/7 Study Room</option>
                <option>Premium Library</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-500">Area / Neighborhood</label>
              <input
                type="text"
                value={form.area}
                onChange={(e) => setForm((p) => ({ ...p, area: e.target.value }))}
                placeholder="e.g. T. Nagar"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-bold uppercase text-slate-500">Full Address *</label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-500">Total Seats</label>
              <input
                type="number"
                min={1}
                value={form.totalSeats}
                onChange={(e) => setForm((p) => ({ ...p, totalSeats: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-500">Available</label>
              <input
                type="number"
                min={0}
                value={form.availableSeats}
                onChange={(e) => setForm((p) => ({ ...p, availableSeats: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-500">₹ / Hour</label>
              <input
                type="number"
                min={10}
                value={form.pricePerHour}
                onChange={(e) => setForm((p) => ({ ...p, pricePerHour: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-500">₹ / Month</label>
              <input
                type="number"
                min={500}
                value={form.pricePerMonth}
                onChange={(e) => setForm((p) => ({ ...p, pricePerMonth: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-500">Latitude</label>
              <input
                type="number"
                step="0.0001"
                value={form.latitude}
                onChange={(e) => setForm((p) => ({ ...p, latitude: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-500">Longitude</label>
              <input
                type="number"
                step="0.0001"
                value={form.longitude}
                onChange={(e) => setForm((p) => ({ ...p, longitude: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-500">Opening Hours</label>
              <input
                type="text"
                value={form.openingHours}
                onChange={(e) => setForm((p) => ({ ...p, openingHours: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-500">Cover Image URL</label>
            <input
              type="url"
              value={form.imageUrl}
              onChange={(e) => setForm((p) => ({ ...p, imageUrl: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-500">Description</label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold uppercase text-slate-500">Facilities</label>
            <div className="flex flex-wrap gap-2">
              {ALL_FACILITIES.map((f) => {
                const active = form.facilities.includes(f)
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => toggleFacility(f)}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                      active
                        ? 'border-[#6D28D9] bg-[#6D28D9] text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700'
                    }`}
                  >
                    {f}
                  </button>
                )
              })}
            </div>
          </div>

          {error && <p className="text-xs font-semibold text-rose-600">{error}</p>}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-[#0B1F3A] to-[#6D28D9] px-5 py-2 text-sm font-bold text-white"
            >
              {editingId ? 'Save Changes' : 'Create Study Space'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
