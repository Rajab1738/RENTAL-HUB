import type { UserProfile } from '../types'

interface TopbarProps {
    user: UserProfile
    onLogout: () => void
}

const Topbar = ({ user, onLogout }: TopbarProps) => {
    return (
        <header className="flex items-center justify-between rounded-3xl border border-slate-800 bg-slate-900/90 px-6 py-5 shadow-lg backdrop-blur-xl text-slate-100">
            <div>
                <p className="text-sm uppercase tracking-[0.24em] text-emerald-400">Welcome back</p>
                <h1 className="mt-2 text-2xl font-semibold">{user.name}</h1>
                <p className="text-sm text-slate-400">{user.role} dashboard</p>
            </div>
            <button
                onClick={onLogout}
                className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-200 transition hover:bg-emerald-500/20"
            >
                Logout
            </button>
        </header>
    )
}

export default Topbar
