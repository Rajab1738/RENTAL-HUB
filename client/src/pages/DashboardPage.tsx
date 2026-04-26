import { useMemo, useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import PropertyUpload from '../components/PropertyUpload'

const DashboardPage = () => {
    const { user, logout } = useAuth()
    const [showUpload, setShowUpload] = useState(false)
    const metrics = useMemo(
        () => [
            { title: 'Active Listings', value: 18 },
            { title: 'Bookings', value: 7 },
            { title: 'Messages', value: 15 },
            { title: 'Saved Properties', value: 12 }
        ],
        []
    )

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100">
            <div className="grid min-h-screen grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
                {user && <Sidebar role={user.role} />}
                <div className="space-y-6 p-6 lg:p-10">
                    {user && <Topbar user={user} onLogout={logout} />}
                    <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                        {metrics.map((metric) => (
                            <div key={metric.title} className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-glow">
                                <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">{metric.title}</p>
                                <p className="mt-4 text-4xl font-semibold text-white">{metric.value}</p>
                            </div>
                        ))}
                    </section>
                    <section className="grid gap-6 xl:grid-cols-3">
                        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-glow">
                            <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">Portfolio</p>
                            <h2 className="mt-3 text-xl font-semibold text-white">Quick insights</h2>
                            <p className="mt-3 text-slate-400">Manage rentals, view applications, and approve property viewings from your personalized dashboard.</p>
                            {user?.role === 'landlord' && (
                                <button
                                    onClick={() => setShowUpload(true)}
                                    className="mt-4 w-full rounded-3xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                                >
                                    Upload Property
                                </button>
                            )}
                        </div>
                        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-glow">
                            <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">Bookings</p>
                            <h2 className="mt-3 text-xl font-semibold text-white">Upcoming property viewings</h2>
                            <p className="mt-3 text-slate-400">Review your next viewing requests and keep track of tenant-approved schedules.</p>
                        </div>
                    </section>
                </div>
            </div>
            {showUpload && <PropertyUpload onClose={() => setShowUpload(false)} />}
        </div>
    )
}

export default DashboardPage
