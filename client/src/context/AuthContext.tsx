import { createContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import type { UserProfile } from '../types'

interface AuthContextType {
    user: UserProfile | null
    token: string | null
    loading: boolean
    login: (email: string, password: string) => Promise<void>
    register: (payload: Record<string, string>) => Promise<void>
    logout: () => void
}

export const AuthContext = createContext<AuthContextType | null>(null)

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api'

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<UserProfile | null>(null)
    const [token, setToken] = useState<string | null>(null)
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        const storedUser = localStorage.getItem('marketplace_user')
        const storedToken = localStorage.getItem('marketplace_token')
        if (storedUser && storedToken) {
            setUser(JSON.parse(storedUser))
            setToken(storedToken)
        }
        setLoading(false)
    }, [])

    const saveSession = (userProfile: UserProfile, jwtToken: string) => {
        setUser(userProfile)
        setToken(jwtToken)
        localStorage.setItem('marketplace_user', JSON.stringify(userProfile))
        localStorage.setItem('marketplace_token', jwtToken)
    }

    const login = async (email: string, password: string) => {
        const response = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        })
        const payload = await response.json()
        if (!response.ok) throw new Error(payload.message || 'Login failed')
        saveSession(payload.user, payload.token)
        navigate('/dashboard')
    }

    const register = async (payload: Record<string, string>) => {
        const response = await fetch(`${API_BASE}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        const data = await response.json()
        if (!response.ok) throw new Error(data.message || 'Registration failed')
        saveSession(data.user, data.token)
        navigate('/dashboard')
    }

    const logout = () => {
        setUser(null)
        setToken(null)
        localStorage.removeItem('marketplace_user')
        localStorage.removeItem('marketplace_token')
        navigate('/')
    }

    const value = useMemo(
        () => ({ user, token, login, register, logout, loading }),
        [user, token, loading]
    )

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
