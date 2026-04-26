import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'

const ProfilePage = () => {
    const { user, logout } = useAuth()
    const [form, setForm] = useState({ name: user?.name || '', phone: '', avatar: '' })
    const [message, setMessage] = useState('')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSave = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setMessage('Profile saved locally. Connect to backend for real updates.')
    }

    return (
        <div className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
            <div className="mx-auto max-w-4xl space-y-6">
                <header className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-glow">
                    <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">Profile</p>
                    <h1 className="mt-2 text-3xl font-semibold text-white">{user?.name}</h1>
                    <p className="text-slate-400">{user?.email} • {user?.role}</p>
                </header>
                <form onSubmit={handleSave} className="grid gap-6 rounded-3xl border border-slate-800 bg-slate-900/90 p-8 shadow-glow">
                    <div className="grid gap-4 md:grid-cols-2">
                        <label className="space-y-2 text-sm text-slate-300">
                            Name
                            <input name="name" value={form.name} onChange={handleChange} className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400" />
                        </label>
                        <label className="space-y-2 text-sm text-slate-300">
                            Phone
                            <input name="phone" value={form.phone} onChange={handleChange} className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400" />
                        </label>
                    </div>
                    <label className="space-y-2 text-sm text-slate-300">
                        Avatar URL
                        <input name="avatar" value={form.avatar} onChange={handleChange} className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400" />
                    </label>
                    {message && <p className="rounded-3xl bg-emerald-500/10 p-4 text-sm text-emerald-200">{message}</p>}
                    <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
                        <button type="submit" className="rounded-3xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
                            Save profile
                        </button>
                        <button type="button" onClick={logout} className="rounded-3xl border border-slate-800 bg-slate-900/80 px-6 py-3 text-sm text-slate-300 transition hover:border-emerald-400">
                            Logout
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default ProfilePage
