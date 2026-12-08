import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        image: { type: String, default: '' },
    },
    { timestamps: true }
);

export default mongoose.model('Skill', skillSchema);
