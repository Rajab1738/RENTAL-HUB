import express from 'express'
import { getMessages, saveMessage } from '../controllers/chatController.js'
import { authenticate } from '../middleware/auth.js'
const router = express.Router()

router.use(authenticate)
router.get('/', getMessages)
router.post('/', saveMessage)

export default router
