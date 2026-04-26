import { Link } from 'react-router-dom'
import type { Role } from '../types'

const roleLinks: Record<Role, Array<{ label: string; path: string }>> = {
    tenant: [
        { label: 'Dashboard', path: '/dashboard' },
        { label: 'Browse Rentals', path: '/listings' },
        { label: 'Saved Listings', path: '/dashboard' },
        { label: 'Profile', path: '/profile' }
    ],
    landlord: [
        { label: 'Dashboard', path: '/dashboard' },
        { label: 'Upload Property', path: '/dashboard' },
        { label: 'My Listings', path: '/listings' },
        { label: 'Profile', path: '/profile' }
    ],
    agent: [
        { label: 'Dashboard', path: '/dashboard' },
        { label: 'Manage Listings', path: '/listings' },
        { label: 'Bookings', path: '/dashboard' },
        { label: 'Profile', path: '/profile' }
    ],
    caretaker: [
        { label: 'Dashboard', path: '/dashboard' },
        { label: 'Assigned Properties', path: '/dashboard' },
        { label: 'Reports', path: '/dashboard' },
        { label: 'Profile', path: '/profile' }
    ],
    admin: [
        { label: 'Admin Panel', path: '/admin' },
        { label: 'Pending Approvals', path: '/admin' },
        { label: 'Users', path: '/admin' },
        { label: 'Settings', path: '/profile' }
    ]
}

interface SidebarProps {
    role: Role
}

const Sidebar = ({ role }: SidebarProps) => {
    return (
        <aside className="w-72 min-h-screen rounded-3xl border border-slate-700 bg-slate-950/90 p-6 shadow-glow backdrop-blur-xl">
            <div className="mb-8 text-white">
                <p className="text-sm uppercase tracking-[0.24em] text-emerald-400">Role</p>
                <h2 className="mt-2 text-2xl font-semibold">{role.toUpperCase()}</h2>
            </div>
            <nav className="space-y-3">
                {roleLinks[role].map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className="block rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm font-medium text-slate-100 transition hover:border-emerald-400 hover:text-emerald-300"
                    >
                        {item.label}
                    </Link>
                ))}
            </nav>
        </aside>
    )
}

export default Sidebar
