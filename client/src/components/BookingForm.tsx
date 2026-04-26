import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'

interface BookingFormProps {
    propertyId: string
    onClose: () => void
}

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api'

const BookingForm = ({ propertyId, onClose }: BookingFormProps) => {
    const { user, token } = useAuth()
    const [form, setForm] = useState({ viewingDate: '', message: '' })
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        try {
            const response = await fetch(`${API_BASE}/bookings`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ propertyId, ...form })
            })

            if (!response.ok) {
                const data = await response.json()
                throw new Error(data.message || 'Booking failed')
            }

            alert('Viewing request submitted!')
            onClose()
        } catch (err: any) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/95 p-6 shadow-glow">
                <h2 className="text-xl font-semibold text-white">Request Property Viewing</h2>
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Viewing Date</label>
                        <input
                            name="viewingDate"
                            type="datetime-local"
                            value={form.viewingDate}
                            onChange={handleChange}
                            className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400"
                            required
                        />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm text-slate-300">Message (optional)</label>
                        <textarea
                            name="message"
                            value={form.message}
                            onChange={handleChange}
                            rows={3}
                            className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400"
                            placeholder="Any specific questions or requirements..."
                        />
                    </div>
                    {error && <p className="rounded-3xl bg-rose-500/10 p-4 text-sm text-rose-200">{error}</p>}
                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 rounded-3xl border border-slate-800 bg-slate-800/80 px-4 py-3 text-sm text-slate-300 transition hover:border-emerald-400"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 rounded-3xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-50"
                        >
                            {loading ? 'Submitting...' : 'Submit Request'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default BookingForm