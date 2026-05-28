import mongoose from 'mongoose'

const scanSchema = new mongoose.Schema({
    path: { type: String, required: true },
    scannedAt: { type: Date, default: Date.now },
    totalSize: { type: Number, default: 0 },
    totalFiles: { type: Number, default: 0 },
    totalFolders: { type: Number, default: 0 },
    duration: { type: Number, default: 0 },
    platform: { type: String, default: process.platform },
})

export default mongoose.model('Scan', scanSchema)