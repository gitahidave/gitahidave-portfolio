import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true },
        description: { type: String, default: '' },
        tags: [{ type: String, trim: true }],
        image: { type: String, required: true },
        liveUrl: { type: String, default: '' },
        repoUrl: { type: String, default: '' },
        featured: { type: Boolean, default: false },
    },
    { timestamps: true }
);

export default mongoose.model('Project', projectSchema);