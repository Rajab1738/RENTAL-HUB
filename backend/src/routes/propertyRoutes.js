import express from 'express'
import {
    createProperty,
    getProperties,
    getPropertyById,
    updateProperty,
    deleteProperty
} from '../controllers/propertyController.js'
import { authenticate, authorize } from '../middleware/auth.js'
const router = express.Router()

router.get('/', getProperties)
router.get('/:id', getPropertyById)
router.post('/', authenticate, authorize('landlord', 'agent', 'admin'), createProperty)
router.put('/:id', authenticate, authorize('landlord', 'agent', 'admin'), updateProperty)
router.delete('/:id', authenticate, authorize('landlord', 'agent', 'admin'), deleteProperty)

export default router
