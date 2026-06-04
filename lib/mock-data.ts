export interface ShortenedUrl {
  id: string
  shortCode: string
  originalUrl: string
  clicks: number
  createdAt: Date
  expiresAt: Date | null
}

export interface User {
  email: string
  token: string
}

export function generateShortUrl(shortCode: string): string {
  return `http://3.85.14.227/${shortCode}`
}
