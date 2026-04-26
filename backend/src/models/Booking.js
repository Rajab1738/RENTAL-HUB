import mongoose from 'mongoose'

const bookingSchema = new mongoose.Schema(
    {
        property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true },
        tenant: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        viewingDate: { type: Date, required: true },
        message: { type: String },
        status: { type: String, enum: ['requested', 'confirmed', 'cancelled'], default: 'requested' }
    },
    { timestamps: true }
)

export default mongoose.model('Booking', bookingSchema)
