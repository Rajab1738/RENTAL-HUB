import http from 'http'
import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import { Server } from 'socket.io'
import connectDB from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import propertyRoutes from './routes/propertyRoutes.js'
import bookingRoutes from './routes/bookingRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import chatRoutes from './routes/chatRoutes.js'
import reviewRoutes from './routes/reviewRoutes.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'

dotenv.config()
connectDB()

const app = express()
const server = http.createServer(app)

app.use(cors())
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

app.use('/api/auth', authRoutes)
app.use('/api/properties', propertyRoutes)
app.use('/api/bookings', bookingRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/chat', chatRoutes)
app.use('/api/reviews', reviewRoutes)

app.use(notFound)
app.use(errorHandler)

const io = new Server(server, {
    cors: { origin: process.env.CLIENT_URL || 'http://localhost:5173' }
})

io.on('connection', (socket) => {
    socket.on('join-room', ({ roomId }) => socket.join(roomId))
    socket.on('send-message', (message) => io.to(message.roomId).emit('receive-message', message))
    socket.on('disconnect', () => { })
})

const PORT = process.env.PORT || 5000
server.listen(PORT, () => console.log(`Backend running on port ${PORT}`))
