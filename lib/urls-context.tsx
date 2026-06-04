'use client'

import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react'
import { useAuth } from './auth-context'

const API_URL = process.env.NEXT_PUBLIC_API_URL

export interface ShortenedUrl {
  id: string
  shortCode: string
  originalUrl: string
  clicks: number
  createdAt: Date
  expiresAt: Date | null
}

interface UrlsContextType {
  urls: ShortenedUrl[]
  isLoading: boolean
  createUrl: (originalUrl: string, customCode?: string, expiryDays?: number) => Promise<ShortenedUrl>
  deleteUrl: (id: string) => void
}

const UrlsContext = createContext<UrlsContextType | undefined>(undefined)

const STORAGE_KEY = 'shortened_urls'

export function UrlsProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [urls, setUrls] = useState<ShortenedUrl[]>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        return JSON.parse(stored).map((url: ShortenedUrl) => ({
          ...url,
          createdAt: new Date(url.createdAt),
          expiresAt: url.expiresAt ? new Date(url.expiresAt) : null,
        }))
      }
    }
    return []
  })
  const [isLoading, setIsLoading] = useState(false)

  // Save to localStorage whenever urls change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(urls))
  }, [urls])

  // Refresh click counts from backend when user is logged in
  useEffect(() => {
    if (!user || urls.length === 0) return
    const refreshClicks = async () => {
      const updated = await Promise.all(
        urls.map(async (url) => {
          try {
            const res = await fetch(`${API_URL}/analytics/${url.shortCode}`, {
              headers: { 'Authorization': `Bearer ${user.token}` },
            })
            const data = await res.json()
            if (res.ok) return { ...url, clicks: data.clicks }
          } catch {}
          return url
        })
      )
      setUrls(updated)
    }
    refreshClicks()
  }, [user])

  // Clear urls when user logs out
  useEffect(() => {
    if (!user) {
      setUrls([])
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [user])

  const createUrl = useCallback(async (originalUrl: string, customCode?: string, expiryDays?: number): Promise<ShortenedUrl> => {
    setIsLoading(true)
    try {
      const res = await fetch(`${API_URL}/shorten`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user?.token}`,
        },
        body: JSON.stringify({ url: originalUrl, customCode, expiresInDays: expiryDays }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)

      const shortCode = data.shortUrl.split('/').pop()
      const newUrl: ShortenedUrl = {
        id: Date.now().toString(),
        shortCode,
        originalUrl,
        clicks: 0,
        createdAt: new Date(),
        expiresAt: expiryDays ? new Date(Date.now() + expiryDays * 86_400_000) : null,
      }
      setUrls(prev => [newUrl, ...prev])
      return newUrl
    } finally {
      setIsLoading(false)
    }
  }, [user])

  const deleteUrl = useCallback((id: string) => {
    setUrls(prev => prev.filter(url => url.id !== id))
  }, [])

  return (
    <UrlsContext.Provider value={{ urls, isLoading, createUrl, deleteUrl }}>
      {children}
    </UrlsContext.Provider>
  )
}

export function useUrls() {
  const context = useContext(UrlsContext)
  if (context === undefined) throw new Error('useUrls must be used within a UrlsProvider')
  return context
}
