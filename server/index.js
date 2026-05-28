import dotenv from 'dotenv'
dotenv.config();

import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import scanRoutes from './routes/scan.js'
import historyRoutes from './routes/history.js'
import statsRoutes from './routes/stats.js'
import bookmarkRoutes from './routes/bookmarks.js'


const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/scan', scanRoutes)
app.use('/api/history', historyRoutes)
app.use('/api/stats', statsRoutes)
app.use('/api/bookmarks', bookmarkRoutes)

export async function createServer() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || process.env.MONGODB_URL)
        console.log('MongoDB connected')
    } catch (err) {
        console.error('MongoDB connection failed:', err)
    }

    return new Promise((resolve) => {
        app.listen(3001, () => {
            console.log('Express running on port 3001')
            resolve()
        })
    })
}

export default app