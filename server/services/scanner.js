import fs from 'fs/promises'
import path from 'path'
import { categorise } from './categoriser.js'
import Scan from '../models/scan.js'
import FileNode from '../models/filenode.js'

async function walk(dirPath, scanId, depth = 0) {
    const nodes = []

    let entries
    try {
        entries = await fs.readdir(dirPath, { withFileTypes: true })
    } catch {
        return nodes // skip permission errors
    }

    for (const entry of entries) {
        const fullPath = path.join(dirPath, entry.name)
        const ext = path.extname(entry.name)

        if (entry.isDirectory()) {
            const children = await walk(fullPath, scanId, depth + 1)
            const folderSize = children.reduce((sum, n) => sum + n.size, 0)

            nodes.push({
                scanId,
                name: entry.name,
                path: fullPath,
                size: folderSize,
                type: 'folder',
                extension: '',
                category: 'other',
                depth,
                parentPath: dirPath,
                lastModified: (await fs.stat(fullPath)).mtime,
            })

            nodes.push(...children)
        } else {
            let stat
            try {
                stat = await fs.stat(fullPath)
            } catch {
                continue
            }

            nodes.push({
                scanId,
                name: entry.name,
                path: fullPath,
                size: stat.size,
                type: 'file',
                extension: ext,
                category: categorise(ext),
                depth,
                parentPath: dirPath,
                lastModified: stat.mtime,
            })
        }
    }

    return nodes
}

export async function scanDirectory(dirPath) {
    const startTime = Date.now()

    const scan = await Scan.create({ path: dirPath })

    const nodes = await walk(dirPath, scan._id)

    const files = nodes.filter(n => n.type === 'file')
    const folders = nodes.filter(n => n.type === 'folder')
    const totalSize = files.reduce((sum, n) => sum + n.size, 0)

    await FileNode.insertMany(nodes)

    await Scan.findByIdAndUpdate(scan._id, {
        totalSize,
        totalFiles: files.length,
        totalFolders: folders.length,
        duration: Date.now() - startTime,
    })

    return { scanId: scan._id, totalSize, totalFiles: files.length, totalFolders: folders.length }
}