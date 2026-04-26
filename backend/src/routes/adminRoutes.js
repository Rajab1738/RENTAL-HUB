import express from 'express'
import { listPendingUsers, approveUser, listPendingProperties, reviewProperty } from '../controllers/adminController.js'
import { authenticate, authorize } from '../middleware/auth.js'
const router = express.Router()

router.use(authenticate)
router.use(authorize('admin'))

router.get('/users/pending', listPendingUsers)
router.put('/users/:id/approve', approveUser)
router.get('/properties/pending', listPendingProperties)
router.put('/properties/:id/review', reviewProperty)

export default router
