const categories = {
    video: ['mp4', 'mov', 'avi', 'mkv', 'wmv', 'flv', 'webm', 'm4v'],
    image: ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'bmp', 'ico', 'tiff', 'raw'],
    document: ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'txt', 'md', 'csv'],
    audio: ['mp3', 'wav', 'flac', 'aac', 'ogg', 'm4a', 'wma'],
    archive: ['zip', 'tar', 'gz', 'rar', '7z', 'bz2', 'dmg', 'iso'],
    app: ['exe', 'app', 'msi', 'deb', 'rpm', 'apk'],
    code: ['js', 'ts', 'jsx', 'tsx', 'py', 'java', 'c', 'cpp', 'go', 'rs', 'rb', 'php', 'html', 'css', 'json'],
}

export function categorise(extension) {
    const ext = extension.replace('.', '').toLowerCase()
    for (const [category, exts] of Object.entries(categories)) {
        if (exts.includes(ext)) return category
    }
    return 'other'
}