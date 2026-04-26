import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        password: { type: String, required: true },
        role: {
            type: String,
            enum: ['tenant', 'landlord', 'agent', 'caretaker', 'admin'],
            default: 'tenant'
        },
        phone: { type: String },
        avatar: { type: String },
        favoriteProperties: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Property' }],
        savedListings: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Property' }],
        approved: { type: Boolean, default: false }
    },
    { timestamps: true }
)

export default mongoose.model('User', userSchema)
