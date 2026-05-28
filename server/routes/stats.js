import express from 'express'
import FileNode from '../models/filenode.js'

const router = express.Router()

router.get('/:id', async (req, res) => {
    try {
        const nodes = await FileNode.find({ scanId: req.params.id })

        const byCategory = nodes
            .filter(n => n.type === 'file')
            .reduce((acc, n) => {
                acc[n.category] = (acc[n.category] || 0) + n.size
                return acc
            }, {})

        const topFiles = nodes
            .filter(n => n.type === 'file')
            .sort((a, b) => b.size - a.size)
            .slice(0, 20)

        const tree = nodes.filter(n => n.depth === 0)

        res.json({ byCategory, topFiles, tree, all: nodes })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

export default router