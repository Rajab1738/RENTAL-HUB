import asyncHandler from 'express-async-handler'
import Property from '../models/Property.js'
import cloudinary from '../utils/cloudinary.js'

export const createProperty = asyncHandler(async (req, res) => {
    const { title, description, type, address, location, rent, bedrooms, bathrooms, area, amenities, images } = req.body
    const uploadResults = []

    if (images && Array.isArray(images)) {
        for (const image of images) {
            const result = await cloudinary.uploader.upload(image, { folder: 'rental-marketplace' })
            uploadResults.push(result.secure_url)
        }
    }

    const property = await Property.create({
        title,
        description,
        type,
        address,
        location,
        rent,
        bedrooms,
        bathrooms,
        area,
        amenities,
        images: uploadResults,
        owner: req.user._id
    })

    res.status(201).json(property)
})

export const getProperties = asyncHandler(async (req, res) => {
    const { type, search, minRent, maxRent, owner, approved } = req.query
    const filter = { status: 'approved', available: true }

    if (type) filter.type = type
    if (approved === 'false') filter.status = { $ne: 'approved' }
    if (search) filter.$text = { $search: search }
    if (minRent) filter.rent = { ...filter.rent, $gte: Number(minRent) }
    if (maxRent) filter.rent = { ...filter.rent, $lte: Number(maxRent) }
    if (owner) filter.owner = owner

    const properties = await Property.find(filter).populate('owner', 'name email role')
    res.json(properties)
})

export const getPropertyById = asyncHandler(async (req, res) => {
    const property = await Property.findById(req.params.id).populate('owner', 'name email role')
    if (!property) {
        res.status(404)
        throw new Error('Property not found')
    }
    res.json(property)
})

export const updateProperty = asyncHandler(async (req, res) => {
    const property = await Property.findById(req.params.id)
    if (!property) {
        res.status(404)
        throw new Error('Property not found')
    }
    if (!property.owner.equals(req.user._id) && req.user.role !== 'admin') {
        res.status(403)
        throw new Error('Not authorized')
    }
    Object.assign(property, req.body)
    await property.save()
    res.json(property)
})

export const deleteProperty = asyncHandler(async (req, res) => {
    const property = await Property.findById(req.params.id)
    if (!property) {
        res.status(404)
        throw new Error('Property not found')
    }
    if (!property.owner.equals(req.user._id) && req.user.role !== 'admin') {
        res.status(403)
        throw new Error('Not authorized')
    }
    await property.remove()
    res.json({ message: 'Property removed' })
})
