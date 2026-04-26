import { useEffect, useState } from 'react'
import PropertyCard from '../components/PropertyCard'
import type { PropertyCardData } from '../types'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api'

const ListingsPage = () => {
    const [listings, setListings] = useState<PropertyCardData[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const load = async () => {
            const response = await fetch(`${API_BASE}/properties`)
            const items = await response.json()
            setListings(items)
            setLoading(false)
        }
        load()
    }, [])

    return (
        <div className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
            <div className="mx-auto max-w-7xl space-y-8">
                <header className="flex flex-col gap-4 rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-glow sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">Rental listings</p>
                        <h1 className="mt-2 text-3xl font-semibold text-white">Book your next home, shop, office or BNB.</h1>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-3">
                        <input placeholder="Search properties" className="rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400" />
                        <select className="rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400">
                            <option value="">All types</option>
                            <option value="house">House</option>
                            <option value="apartment">Apartment</option>
                            <option value="office">Office</option>
                            <option value="shop">Shop</option>
                            <option value="bnb">BNB</option>
                        </select>
                    </div>
                </header>
                {loading ? (
                    <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-12 text-center text-slate-400 shadow-glow">Loading listings...</div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {listings.map((property) => (
                            <PropertyCard key={property._id} {...property} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default ListingsPage
