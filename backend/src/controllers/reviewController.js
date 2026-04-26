import asyncHandler from 'express-async-handler'
import Review from '../models/Review.js'

export const createReview = asyncHandler(async (req, res) => {
    const { propertyId, rating, comment } = req.body
    const review = await Review.create({ property: propertyId, author: req.user._id, rating, comment })
    res.status(201).json(review)
})

export const getReviews = asyncHandler(async (req, res) => {
    const reviews = await Review.find({ property: req.query.propertyId }).populate('author', 'name role')
    res.json(reviews)
})
