import express from 'express'
import Scan from '../models/scan.js'
import FileNode from '../models/filenode.js'

const router = express.Router()

router.get('/', async (req, res) => {
    try {
        const scans = await Scan.find().sort({ scannedAt: -1 })
        res.json(scans)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

router.delete('/:id', async (req, res) => {
    try {
        await Scan.findByIdAndDelete(req.params.id)
        await FileNode.deleteMany({ scanId: req.params.id })
        res.json({ success: true })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

export default router