import express from 'express'
import { createReview, getReviews } from '../controllers/reviewController.js'
import { authenticate } from '../middleware/auth.js'
const router = express.Router()

router.get('/', getReviews)
router.post('/', authenticate, createReview)

export default router
