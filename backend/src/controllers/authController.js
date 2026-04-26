import asyncHandler from 'express-async-handler'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const createToken = (userId) => jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' })

export const register = asyncHandler(async (req, res) => {
    const { name, email, password, role, phone, avatar } = req.body
    const existing = await User.findOne({ email })
    if (existing) {
        res.status(400)
        throw new Error('Email already registered')
    }

    const hashed = await bcrypt.hash(password, 12)
    const needsApproval = role !== 'tenant'
    const user = await User.create({
        name,
        email,
        password: hashed,
        role,
        phone,
        avatar,
        approved: !needsApproval
    })
    res.status(201).json({
        user: { id: user._id, name: user.name, email: user.email, role: user.role, approved: user.approved },
        token: createToken(user._id)
    })
})

export const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user || !(await bcrypt.compare(password, user.password))) {
        res.status(401)
        throw new Error('Invalid credentials')
    }
    if (!user.approved) {
        res.status(403)
        throw new Error('Account pending approval')
    }

    res.json({
        user: { id: user._id, name: user.name, email: user.email, role: user.role, approved: user.approved },
        token: createToken(user._id)
    })
})

export const profile = asyncHandler(async (req, res) => {
    res.json(req.user)
})

export const updateProfile = asyncHandler(async (req, res) => {
    const user = req.user
    const updates = req.body
    Object.assign(user, updates)
    await user.save()
    res.json(user)
})
