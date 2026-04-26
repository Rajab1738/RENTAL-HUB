import mongoose from 'mongoose'

const propertySchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true },
        description: { type: String, required: true },
        type: {
            type: String,
            enum: ['house', 'shop', 'apartment', 'office', 'bnb'],
            required: true
        },
        address: { type: String, required: true },
        location: {
            lat: { type: Number, required: true },
            lng: { type: Number, required: true }
        },
        rent: { type: Number, required: true },
        bedrooms: { type: Number, default: 1 },
        bathrooms: { type: Number, default: 1 },
        area: { type: Number },
        images: [{ type: String }],
        amenities: [{ type: String }],
        status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
        owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        approvedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        available: { type: Boolean, default: true }
    },
    { timestamps: true }
)

propertySchema.index({ title: 'text', description: 'text', address: 'text' })

export default mongoose.model('Property', propertySchema)

