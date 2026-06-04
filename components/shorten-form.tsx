'use client'

import { useState } from 'react'
import { Plus, Link2, Calendar, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useUrls } from '@/lib/urls-context'

export function ShortenForm() {
  const { createUrl, isLoading } = useUrls()
  const [originalUrl, setOriginalUrl] = useState('')
  const [customCode, setCustomCode] = useState('')
  const [expiryDays, setExpiryDays] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!originalUrl) {
      setError('Please enter a URL to shorten')
      return
    }

    // Basic URL validation
    try {
      new URL(originalUrl)
    } catch {
      setError('Please enter a valid URL (include https://)')
      return
    }

    try {
      await createUrl(
        originalUrl,
        customCode || undefined,
        expiryDays ? parseInt(expiryDays) : undefined
      )
      setOriginalUrl('')
      setCustomCode('')
      setExpiryDays('')
    } catch {
      setError('Failed to create short URL')
    }
  }

  return (
    <Card className="border-border shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Plus className="h-5 w-5 text-primary" />
          Shorten a URL
        </CardTitle>
        <CardDescription>
          Enter a long URL to create a shorter, shareable link
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="original-url" className="flex items-center gap-2">
              <Link2 className="h-4 w-4 text-muted-foreground" />
              Long URL
            </Label>
            <Input
              id="original-url"
              type="url"
              placeholder="https://example.com/your-very-long-url-here"
              value={originalUrl}
              onChange={(e) => setOriginalUrl(e.target.value)}
              className="h-11"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="custom-code" className="text-muted-foreground">
                Custom back-half (optional)
              </Label>
              <Input
                id="custom-code"
                type="text"
                placeholder="my-custom-link"
                value={customCode}
                onChange={(e) => setCustomCode(e.target.value.replace(/\s/g, '-'))}
                className="h-11"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="expiry-days" className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                Expires in (days)
              </Label>
              <Input
                id="expiry-days"
                type="number"
                min="1"
                max="365"
                placeholder="Never expires"
                value={expiryDays}
                onChange={(e) => setExpiryDays(e.target.value)}
                className="h-11"
              />
            </div>
          </div>

          {error && (
            <p className="text-sm text-destructive">{error}</p>
          )}

          <Button type="submit" className="w-full h-11 gap-2" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Creating...
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Shorten URL
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
