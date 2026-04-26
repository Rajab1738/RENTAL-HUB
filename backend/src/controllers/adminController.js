import asyncHandler from 'express-async-handler'
import User from '../models/User.js'
import Property from '../models/Property.js'

export const listPendingUsers = asyncHandler(async (req, res) => {
    const users = await User.find({ approved: false }).select('-password')
    res.json(users)
})

export const approveUser = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id)
    if (!user) {
        res.status(404)
        throw new Error('User not found')
    }
    user.approved = true
    await user.save()
    res.json(user)
})

export const listPendingProperties = asyncHandler(async (req, res) => {
    const properties = await Property.find({ status: 'pending' }).populate('owner', 'name email')
    res.json(properties)
})

export const reviewProperty = asyncHandler(async (req, res) => {
    const property = await Property.findById(req.params.id)
    if (!property) {
        res.status(404)
        throw new Error('Property not found')
    }
    property.status = req.body.status
    property.approvedBy = req.user._id
    await property.save()
    res.json(property)
})
