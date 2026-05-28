import mongoose from 'mongoose'

const bookmarkSchema = new mongoose.Schema({
    path: { type: String, required: true, unique: true },
    label: { type: String, required: true },
    lastScanned: { type: Date },
    createdAt: { type: Date, default: Date.now },
})

export default mongoose.model('Bookmark', bookmarkSchema)