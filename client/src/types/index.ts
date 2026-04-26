export type Role = 'tenant' | 'landlord' | 'agent' | 'caretaker' | 'admin'

export interface UserProfile {
    id: string
    name: string
    email: string
    role: Role
    approved: boolean
    phone?: string
    avatar?: string
}

export interface PropertyCardData {
    _id: string
    title: string
    description: string
    type: string
    address: string
    rent: number
    bedrooms: number
    bathrooms: number
    area?: number
    images: string[]
    owner: { name: string; role: Role }
}
