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
  return `${process.env.NEXT_PUBLIC_API_URL}/${shortCode}`
}
