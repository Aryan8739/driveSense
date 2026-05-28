import mongoose from 'mongoose'

const fileNodeSchema = new mongoose.Schema({
    scanId: { type: mongoose.Schema.Types.ObjectId, ref: 'Scan', required: true },
    name: { type: String, required: true },
    path: { type: String, required: true },
    size: { type: Number, default: 0 },
    type: { type: String, enum: ['file', 'folder'], required: true },
    extension: { type: String, default: '' },
    category: {
        type: String,
        enum: ['video', 'image', 'document', 'audio', 'archive', 'app', 'code', 'other'],
        default: 'other'
    },
    depth: { type: Number, default: 0 },
    parentPath: { type: String, default: '' },
    lastModified: { type: Date },
})

export default mongoose.model('FileNode', fileNodeSchema)