import { useEffect, useRef, useState } from 'react'
import { io, Socket } from 'socket.io-client'
import { useAuth } from '../hooks/useAuth'

interface Message {
    _id: string
    sender: { name: string; role: string }
    content: string
    createdAt: string
}

interface ChatProps {
    roomId: string
    onClose: () => void
}

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api'

const Chat = ({ roomId, onClose }: ChatProps) => {
    const { user, token } = useAuth()
    const [messages, setMessages] = useState<Message[]>([])
    const [newMessage, setNewMessage] = useState('')
    const [loading, setLoading] = useState(true)
    const socketRef = useRef<Socket | null>(null)
    const messagesEndRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const loadMessages = async () => {
            try {
                const response = await fetch(`${API_BASE}/chat?roomId=${roomId}`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await response.json()
                setMessages(data)
            } catch (error) {
                console.error('Failed to load messages:', error)
            } finally {
                setLoading(false)
            }
        }

        loadMessages()

        socketRef.current = io('http://localhost:5000', {
            auth: { token }
        })

        socketRef.current.emit('join-room', { roomId })

        socketRef.current.on('receive-message', (message: Message) => {
            setMessages(prev => [...prev, message])
        })

        return () => {
            socketRef.current?.disconnect()
        }
    }, [roomId, token])

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    const sendMessage = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!newMessage.trim()) return

        try {
            const response = await fetch(`${API_BASE}/chat`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ roomId, content: newMessage })
            })

            if (response.ok) {
                setNewMessage('')
            }
        } catch (error) {
            console.error('Failed to send message:', error)
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="flex h-[600px] w-full max-w-2xl flex-col rounded-3xl border border-slate-800 bg-slate-900/95 shadow-glow">
                <div className="flex items-center justify-between border-b border-slate-800 p-6">
                    <h2 className="text-xl font-semibold text-white">Chat Room</h2>
                    <button
                        onClick={onClose}
                        className="rounded-full border border-slate-800 bg-slate-800/80 p-2 text-slate-400 transition hover:border-emerald-400 hover:text-emerald-300"
                    >
                        ✕
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6">
                    {loading ? (
                        <div className="text-center text-slate-400">Loading messages...</div>
                    ) : messages.length === 0 ? (
                        <div className="text-center text-slate-400">No messages yet. Start the conversation!</div>
                    ) : (
                        <div className="space-y-4">
                            {messages.map((message) => (
                                <div
                                    key={message._id}
                                    className={`flex ${message.sender.name === user?.name ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-xs rounded-3xl px-4 py-2 ${message.sender.name === user?.name
                                                ? 'bg-emerald-500 text-slate-950'
                                                : 'bg-slate-800 text-slate-100'
                                            }`}
                                    >
                                        <div className="text-xs text-slate-400 mb-1">
                                            {message.sender.name} ({message.sender.role})
                                        </div>
                                        <div>{message.content}</div>
                                        <div className="text-xs opacity-70 mt-1">
                                            {new Date(message.createdAt).toLocaleTimeString()}
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>
                    )}
                </div>

                <form onSubmit={sendMessage} className="border-t border-slate-800 p-6">
                    <div className="flex gap-3">
                        <input
                            type="text"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            placeholder="Type a message..."
                            className="flex-1 rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-emerald-400"
                        />
                        <button
                            type="submit"
                            className="rounded-3xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                        >
                            Send
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Chat