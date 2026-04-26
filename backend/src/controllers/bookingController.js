import asyncHandler from 'express-async-handler'
import Booking from '../models/Booking.js'
import Property from '../models/Property.js'

export const createBooking = asyncHandler(async (req, res) => {
    const { propertyId, viewingDate, message } = req.body
    const property = await Property.findById(propertyId)
    if (!property) {
        res.status(404)
        throw new Error('Property not found')
    }

    const booking = await Booking.create({
        property: propertyId,
        tenant: req.user._id,
        viewingDate,
        message
    })
    res.status(201).json(booking)
})

export const listBookings = asyncHandler(async (req, res) => {
    const query = req.user.role === 'tenant' ? { tenant: req.user._id } : {}
    let bookings = await Booking.find(query).populate('property', 'title address owner').populate('tenant', 'name email')

    if (req.user.role === 'landlord') {
        bookings = bookings.filter((booking) => booking.property?.owner?.equals(req.user._id))
    }

    res.json(bookings)
})

export const updateBooking = asyncHandler(async (req, res) => {
    const booking = await Booking.findById(req.params.id)
    if (!booking) {
        res.status(404)
        throw new Error('Booking not found')
    }
    booking.status = req.body.status || booking.status
    await booking.save()
    res.json(booking)
})
