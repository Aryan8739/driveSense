import express from 'express'
import { scanDirectory } from '../services/scanner.js'

const router = express.Router()

router.post('/', async (req, res) => {
    const { dirPath } = req.body
    if (!dirPath) return res.status(400).json({ error: 'dirPath is required' })

    try {
        const result = await scanDirectory(dirPath)
        res.json(result)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

export default router