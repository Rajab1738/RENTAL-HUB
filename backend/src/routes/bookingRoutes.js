import express from 'express'
import { createBooking, listBookings, updateBooking } from '../controllers/bookingController.js'
import { authenticate, authorize } from '../middleware/auth.js'
const router = express.Router()

router.use(authenticate)
router.post('/', authorize('tenant'), createBooking)
router.get('/', listBookings)
router.put('/:id', authorize('landlord', 'tenant', 'admin'), updateBooking)

export default router
