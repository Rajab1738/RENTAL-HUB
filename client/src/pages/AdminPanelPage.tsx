import { useMemo } from 'react'
import { useAuth } from '../hooks/useAuth'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'

const AdminPanelPage = () => {
    const { user, logout } = useAuth()
    const overview = useMemo(
        () => [
            { label: 'Pending users', value: 24 },
            { label: 'Pending listings', value: 12 },
            { label: 'Reported issues', value: 3 }
        ],
        []
    )

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100">
            <div className="grid min-h-screen grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
                {user && <Sidebar role={user.role} />}
                <div className="space-y-6 p-6 lg:p-10">
                    {user && <Topbar user={user} onLogout={logout} />}
                    <section className="grid gap-6 xl:grid-cols-3">
                        {overview.map((item) => (
                            <div key={item.label} className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-glow">
                                <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">{item.label}</p>
                                <p className="mt-4 text-4xl font-semibold text-white">{item.value}</p>
                            </div>
                        ))}
                    </section>
                    <section className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-glow">
                        <h2 className="text-xl font-semibold text-white">Approval workflow</h2>
                        <p className="mt-3 text-slate-400">Approve new landlord and agent registrations, and review rental listings before they go live on the marketplace.</p>
                    </section>
                </div>
            </div>
        </div>
    )
}

export default AdminPanelPage
