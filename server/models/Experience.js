import mongoose from 'mongoose';

const experienceSchema = new mongoose.Schema(
    {
        period: { type: String, required: true, trim: true },
        role: { type: String, required: true, trim: true },
        description: { type: String, default: '' },
        highlights: [{ type: String, trim: true }],
    },
    { timestamps: true }
);

export default mongoose.model('Experience', experienceSchema);
