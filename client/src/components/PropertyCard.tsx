import { Link } from 'react-router-dom'
import { useState } from 'react'
import type { PropertyCardData } from '../types'

const PropertyCard = ({ _id, title, description, rent, type, address, bedrooms, bathrooms, images, owner }: PropertyCardData) => {
    const [isFavorited, setIsFavorited] = useState(false)

    const toggleFavorite = () => {
        setIsFavorited(!isFavorited)
        // In a real app, you'd call an API to save/remove favorite
    }

    return (
        <article className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/90 shadow-glow transition hover:-translate-y-1 hover:border-emerald-400/40">
            <div className="relative h-64 w-full overflow-hidden bg-slate-800">
                <img src={images?.[0] || 'https://via.placeholder.com/640x420'} alt={title} className="h-full w-full object-cover" />
                <span className="absolute left-4 top-4 rounded-full bg-emerald-500/90 px-3 py-1 text-xs uppercase tracking-[0.22em] text-slate-950">
                    {type}
                </span>
                <button
                    onClick={toggleFavorite}
                    className="absolute right-4 top-4 rounded-full bg-slate-900/80 p-2 text-slate-400 transition hover:text-emerald-400"
                >
                    {isFavorited ? '❤️' : '🤍'}
                </button>
            </div>
            <div className="space-y-3 p-6 text-slate-100">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">{title}</h2>
                    <p className="text-lg font-semibold text-emerald-300">${rent}/mo</p>
                </div>
                <p className="text-sm text-slate-400 line-clamp-2">{description}</p>
                <div className="grid grid-cols-3 gap-2 text-sm text-slate-400">
                    <span>{bedrooms} beds</span>
                    <span>{bathrooms} baths</span>
                    <span>{address}</span>
                </div>
                <div className="flex items-center justify-between">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Agent: {owner?.name}</p>
                    <Link to={`/listings/${_id}`} className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
                        View
                    </Link>
                </div>
            </div>
        </article>
    )
}

export default PropertyCard
