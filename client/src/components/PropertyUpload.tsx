import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api'

const PropertyUpload = ({ onClose }: { onClose: () => void }) => {
    const { user, token } = useAuth()
    const [form, setForm] = useState({
        title: '',
        description: '',
        type: 'house',
        address: '',
        lat: '',
        lng: '',
        rent: '',
        bedrooms: '1',
        bathrooms: '1',
        area: '',
        amenities: '',
        images: [] as File[]
    })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || [])
        setForm({ ...form, images: files })
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        try {
            // For now, we'll use placeholder image URLs
            // In production, implement proper Cloudinary upload
            const imageUrls = form.images.length > 0
                ? form.images.map((_, i) => `https://via.placeholder.com/640x420?text=Image+${i + 1}`)
                : ['https://via.placeholder.com/640x420']

            const propertyData = {
                title: form.title,
                description: form.description,
                type: form.type,
                address: form.address,
                rent: Number(form.rent),
                bedrooms: Number(form.bedrooms),
                bathrooms: Number(form.bathrooms),
                area: form.area ? Number(form.area) : undefined,
                location: { lat: Number(form.lat), lng: Number(form.lng) },
                amenities: form.amenities.split(',').map(a => a.trim()).filter(Boolean),
                images: imageUrls
            }

            const response = await fetch(`${API_BASE}/properties`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(propertyData)
            })

            if (!response.ok) {
                const data = await response.json()
                throw new Error(data.message || 'Property upload failed')
            }

            alert('Property uploaded successfully!')
            onClose()
        } catch (err: any) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="h-[80vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-glow">
                <h2 className="text-xl font-semibold text-white">Upload Property</h2>
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm text-slate-300">Title</label>
                            <input name="title" value={form.title} onChange={handleChange} className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400" required />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm text-slate-300">Type</label>
                            <select name="type" value={form.type} onChange={handleChange} className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400">
                                <option value="house">House</option>
                                <option value="apartment">Apartment</option>
                                <option value="office">Office</option>
                                <option value="shop">Shop</option>
                                <option value="bnb">BNB</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Description</label>
                        <textarea name="description" value={form.description} onChange={handleChange} rows={3} className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400" required />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Address</label>
                        <input name="address" value={form.address} onChange={handleChange} className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400" required />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm text-slate-300">Latitude</label>
                            <input name="lat" type="number" step="any" value={form.lat} onChange={handleChange} className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400" required />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm text-slate-300">Longitude</label>
                            <input name="lng" type="number" step="any" value={form.lng} onChange={handleChange} className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400" required />
                        </div>
                    </div>

                    <div className="grid gap-4 md:grid-cols-4">
                        <div>
                            <label className="mb-2 block text-sm text-slate-300">Rent ($)</label>
                            <input name="rent" type="number" value={form.rent} onChange={handleChange} className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400" required />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm text-slate-300">Bedrooms</label>
                            <input name="bedrooms" type="number" value={form.bedrooms} onChange={handleChange} className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400" />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm text-slate-300">Bathrooms</label>
                            <input name="bathrooms" type="number" value={form.bathrooms} onChange={handleChange} className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400" />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm text-slate-300">Area (m²)</label>
                            <input name="area" type="number" value={form.area} onChange={handleChange} className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400" />
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Amenities (comma-separated)</label>
                        <input name="amenities" value={form.amenities} onChange={handleChange} placeholder="WiFi, Parking, Pool..." className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400" />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Images</label>
                        <input type="file" multiple accept="image/*" onChange={handleFileChange} className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400" />
                    </div>

                    {error && <p className="rounded-3xl bg-rose-500/10 p-4 text-sm text-rose-200">{error}</p>}

                    <div className="flex gap-3">
                        <button type="button" onClick={onClose} className="flex-1 rounded-3xl border border-slate-800 bg-slate-800/80 px-4 py-3 text-sm text-slate-300 transition hover:border-emerald-400">
                            Cancel
                        </button>
                        <button type="submit" disabled={loading} className="flex-1 rounded-3xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-50">
                            {loading ? 'Uploading...' : 'Upload Property'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default PropertyUpload