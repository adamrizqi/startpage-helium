const BACKGROUND_KEY = 'startpage.background.v1'
const MAX_DATA_URL_LENGTH = 1_600_000
const MAX_FILE_BYTES = 25 * 1024 * 1024
const MAX_DIMENSIONS = [1920, 1600, 1280, 1024]
const QUALITIES = [0.84, 0.74, 0.64, 0.54, 0.44]
const ALLOWED_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/avif',
])

export type BackgroundErrorCode = 'unsupported' | 'too-large'

export class BackgroundError extends Error {
  code: BackgroundErrorCode

  constructor(code: BackgroundErrorCode) {
    super(code)
    this.code = code
  }
}

export async function fileToBackground(file: File): Promise<string> {
  if (!ALLOWED_TYPES.has(file.type)) throw new BackgroundError('unsupported')
  if (file.size > MAX_FILE_BYTES) throw new BackgroundError('too-large')

  let bitmap: ImageBitmap
  try {
    bitmap = await createImageBitmap(file)
  } catch {
    throw new BackgroundError('unsupported')
  }

  try {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d')
    if (!context) throw new BackgroundError('unsupported')

    for (const maxDimension of MAX_DIMENSIONS) {
      const scale = Math.min(1, maxDimension / Math.max(bitmap.width, bitmap.height))
      const width = Math.max(1, Math.round(bitmap.width * scale))
      const height = Math.max(1, Math.round(bitmap.height * scale))

      canvas.width = width
      canvas.height = height
      context.fillStyle = '#05060b'
      context.fillRect(0, 0, width, height)
      context.drawImage(bitmap, 0, 0, width, height)

      for (const quality of QUALITIES) {
        const dataUrl = canvas.toDataURL('image/jpeg', quality)
        if (dataUrl.length <= MAX_DATA_URL_LENGTH) return dataUrl
      }
    }

    throw new BackgroundError('too-large')
  } finally {
    bitmap.close()
  }
}

export function loadBackground(): string | null {
  try {
    const value = localStorage.getItem(BACKGROUND_KEY)
    return value && value.startsWith('data:image/') ? value : null
  } catch {
    return null
  }
}

export function saveBackground(dataUrl: string): boolean {
  try {
    localStorage.setItem(BACKGROUND_KEY, dataUrl)
    return true
  } catch {
    return false
  }
}

export function clearBackground(): void {
  try {
    localStorage.removeItem(BACKGROUND_KEY)
  } catch {
    // Private mode atau kuota penuh: tidak ada yang perlu dibersihkan.
  }
}
