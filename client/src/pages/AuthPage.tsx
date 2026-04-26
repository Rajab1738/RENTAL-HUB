import { ChangeEvent, FormEvent, useState } from 'react'
import { useAuth } from '../hooks/useAuth'

const roles = [
    { value: 'tenant', label: 'Tenant' },
    { value: 'landlord', label: 'Landlord' },
    { value: 'agent', label: 'Realtor/Agent' },
    { value: 'caretaker', label: 'Caretaker' }
]

const AuthPage = () => {
    const { login, register } = useAuth()
    const [isLogin, setIsLogin] = useState(true)
    const [form, setForm] = useState({ name: '', email: '', password: '', role: 'tenant' })
    const [error, setError] = useState('')

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        try {
            setError('')
            if (isLogin) {
                await login(form.email, form.password)
            } else {
                await register(form)
            }
        } catch (err: any) {
            setError(err.message || 'Something went wrong')
        }
    }

    return (
        <div className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
            <div className="mx-auto flex max-w-5xl flex-col gap-10 rounded-[2rem] border border-slate-800 bg-slate-900/95 p-10 shadow-glow lg:flex-row">
                <section className="space-y-6 lg:w-1/2">
                    <div className="space-y-3">
                        <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">Secure access</p>
                        <h1 className="text-4xl font-semibold">{isLogin ? 'Sign in to your account' : 'Create a rental account'}</h1>
                        <p className="text-slate-400">Role-based access for tenants, landlords, agents, caretakers, and admins.</p>
                    </div>
                    <div className="grid gap-3 rounded-3xl bg-slate-950/80 p-6 text-slate-300">
                        <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">Why choose this platform</p>
                        <ul className="space-y-2 text-sm leading-6 text-slate-400">
                            <li>• Rental-only listings with admin approval</li>
                            <li>• Favorites, chat messages, and booking workflows</li>
                            <li>• Clean dashboard and responsive UI</li>
                        </ul>
                    </div>
                </section>
                <section className="lg:w-1/2">
                    <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl bg-slate-950/80 p-8 shadow-xl">
                        {!isLogin && (
                            <div>
                                <label className="mb-2 block text-sm text-slate-300">Full name</label>
                                <input name="name" value={form.name} onChange={handleChange} className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400" />
                            </div>
                        )}
                        <div>
                            <label className="mb-2 block text-sm text-slate-300">Email</label>
                            <input name="email" value={form.email} onChange={handleChange} type="email" className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400" />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm text-slate-300">Password</label>
                            <input name="password" value={form.password} onChange={handleChange} type="password" className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400" />
                        </div>
                        {!isLogin && (
                            <div>
                                <label className="mb-2 block text-sm text-slate-300">Account role</label>
                                <select name="role" value={form.role} onChange={handleChange} className="w-full rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400">
                                    {roles.map((role) => (
                                        <option key={role.value} value={role.value}>{role.label}</option>
                                    ))}
                                </select>
                            </div>
                        )}
                        {error && <p className="rounded-3xl bg-rose-500/10 p-4 text-sm text-rose-200">{error}</p>}
                        <button type="submit" className="w-full rounded-3xl bg-emerald-500 px-5 py-4 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400">
                            {isLogin ? 'Sign In' : 'Create Account'}
                        </button>
                        <button type="button" onClick={() => setIsLogin(!isLogin)} className="w-full rounded-3xl border border-slate-800 bg-slate-800/80 px-5 py-4 text-sm text-slate-300 transition hover:border-emerald-400">
                            {isLogin ? 'Create new account' : 'Already have an account? Sign in'}
                        </button>
                    </form>
                </section>
            </div>
        </div>
    )
}

export default AuthPage
