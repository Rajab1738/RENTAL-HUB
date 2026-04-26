import jwt from 'jsonwebtoken'
import asyncHandler from 'express-async-handler'
import User from '../models/User.js'

export const authenticate = asyncHandler(async (req, res, next) => {
    const header = req.headers.authorization || ''
    const token = header.startsWith('Bearer ') ? header.split(' ')[1] : null

    if (!token) {
        res.status(401)
        throw new Error('Authentication required')
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = await User.findById(decoded.id).select('-password')
    if (!req.user) {
        res.status(401)
        throw new Error('Invalid token')
    }
    next()
})

export const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            res.status(403)
            throw new Error('Forbidden: insufficient permissions')
        }
        next()
    }
}
