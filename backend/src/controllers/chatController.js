import asyncHandler from 'express-async-handler'
import Message from '../models/Message.js'

export const getMessages = asyncHandler(async (req, res) => {
    const { roomId } = req.query
    const messages = await Message.find({ roomId }).populate('sender', 'name role')
    res.json(messages)
})

export const saveMessage = asyncHandler(async (req, res) => {
    const message = await Message.create({
        roomId: req.body.roomId,
        sender: req.user._id,
        content: req.body.content
    })
    res.status(201).json(message)
})
