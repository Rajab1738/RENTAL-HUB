import { Link } from 'react-router-dom'

const LandingPage = () => {
    return (
        <main className="min-h-screen bg-gradient-to-br from-[#020617] via-[#08132f] to-[#102246] text-slate-100">
            <section className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-12 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl space-y-6">
                    <p className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm uppercase tracking-[0.24em] text-emerald-300">
                        Rental marketplace for houses, offices, shops & BNBs
                    </p>
                    <h1 className="text-5xl font-semibold leading-tight text-white md:text-6xl">
                        Discover premium rental properties with transparent booking, chat, and approvals.
                    </h1>
                    <p className="max-w-xl text-sm text-slate-300 sm:text-base">
                        A modern platform built for tenants, landlords, agents, caretakers, and admins to manage rental-only listings with clean dashboards and role-based access.
                    </p>
                    <div className="flex flex-wrap gap-4 pt-4">
                        <Link
                            to="/auth"
                            className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                        >
                            Get Started
                        </Link>
                        <Link
                            to="/listings"
                            className="rounded-full border border-slate-700 bg-slate-900/80 px-6 py-3 text-sm text-slate-200 transition hover:border-emerald-400 hover:text-emerald-300"
                        >
                            Browse Listings
                        </Link>
                    </div>
                </div>
                <div className="mt-12 grid gap-6 lg:mt-0 lg:w-[45%]">
                    <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-6 shadow-glow">
                        <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">Featured analytics</p>
                        <h2 className="mt-4 text-2xl font-semibold text-white">Tenant activity overview</h2>
                        <p className="mt-3 text-slate-400">Track saved listings, booking requests and review status in a single dashboard.</p>
                    </div>
                    <div className="rounded-[2rem] border border-slate-800 bg-slate-950/90 p-6 shadow-glow">
                        <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">Admin approval</p>
                        <h2 className="mt-4 text-2xl font-semibold text-white">Listings & users reviewed instantly</h2>
                        <p className="mt-3 text-slate-400">Admins can approve new landlords, agents, and rental properties before publishing.</p>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default LandingPage
