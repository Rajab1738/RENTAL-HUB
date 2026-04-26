import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import type { PropertyCardData } from '../types'
import BookingForm from '../components/BookingForm'
import Chat from '../components/Chat'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api'

const PropertyDetailsPage = () => {
    const { id } = useParams<{ id: string }>()
    const [property, setProperty] = useState<PropertyCardData | null>(null)
    const [loading, setLoading] = useState(true)
    const [showBookingForm, setShowBookingForm] = useState(false)
    const [showChat, setShowChat] = useState(false)

    useEffect(() => {
        const load = async () => {
            const response = await fetch(`${API_BASE}/properties/${id}`)
            const data = await response.json()
            setProperty(data)
            setLoading(false)
        }
        if (id) load()
    }, [id])

    if (loading) {
        return <div className="min-h-screen bg-slate-950 p-10 text-slate-100">Loading property…</div>
    }

    if (!property) {
        return <div className="min-h-screen bg-slate-950 p-10 text-slate-100">Property not found.</div>
    }

    return (
        <div className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
            <div className="mx-auto max-w-6xl space-y-8">
                <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
                    <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-glow">
                        <div className="mb-6 overflow-hidden rounded-3xl bg-slate-800">
                            <img src={property.images?.[0] || 'https://via.placeholder.com/960x540'} alt={property.title} className="h-[420px] w-full object-cover" />
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">{property.type}</p>
                                    <h1 className="mt-2 text-3xl font-semibold text-white">{property.title}</h1>
                                </div>
                                <p className="text-3xl font-semibold text-emerald-300">${property.rent}/mo</p>
                            </div>
                            <p className="text-slate-400">{property.description}</p>
                            <div className="grid gap-3 sm:grid-cols-3">
                                <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-4">
                                    <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Bedrooms</p>
                                    <p className="mt-2 text-lg font-semibold text-white">{property.bedrooms}</p>
                                </div>
                                <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-4">
                                    <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Bathrooms</p>
                                    <p className="mt-2 text-lg font-semibold text-white">{property.bathrooms}</p>
                                </div>
                                <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-4">
                                    <p className="text-sm uppercase tracking-[0.22em] text-slate-500">Area</p>
                                    <p className="mt-2 text-lg font-semibold text-white">{property.area || 'N/A'} m²</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <aside className="space-y-6">
                        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-glow">
                            <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">Location</p>
                            <p className="mt-4 text-slate-300">{property.address}</p>
                            <div className="mt-6 h-72 overflow-hidden rounded-3xl bg-slate-800">
                                <iframe
                                    title="Property map"
                                    src={`https://maps.google.com/maps?q=${encodeURIComponent(property.address)}&output=embed`}
                                    className="h-full w-full border-0"
                                />
                            </div>
                        </div>
                        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-glow">
                            <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">Owner</p>
                            <p className="mt-2 text-lg font-semibold text-white">{property.owner?.name}</p>
                            <p className="mt-1 text-slate-400">{property.owner?.role}</p>
                            <div className="mt-6 flex gap-3">
                                <button
                                    onClick={() => setShowBookingForm(true)}
                                    className="flex-1 rounded-3xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                                >
                                    Request viewing
                                </button>
                                <button
                                    onClick={() => setShowChat(true)}
                                    className="rounded-3xl border border-slate-800 bg-slate-800/80 px-4 py-3 text-sm text-slate-300 transition hover:border-emerald-400"
                                >
                                    💬 Chat
                                </button>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
            {showBookingForm && <BookingForm propertyId={property._id} onClose={() => setShowBookingForm(false)} />}
            {showChat && <Chat roomId={`property-${property._id}`} onClose={() => setShowChat(false)} />}
        </div>
    )
}

export default PropertyDetailsPage
