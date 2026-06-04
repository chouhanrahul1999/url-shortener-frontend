'use client'

import { useState } from 'react'
import { format } from 'date-fns'
import { Copy, Check, ExternalLink, Trash2, MousePointerClick, Link2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { useUrls } from '@/lib/urls-context'
import { generateShortUrl } from '@/lib/mock-data'

export function UrlsTable() {
  const { urls, deleteUrl } = useUrls()
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = async (shortCode: string, id: string) => {
    const shortUrl = generateShortUrl(shortCode)
    await navigator.clipboard.writeText(shortUrl)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const isExpired = (expiresAt: Date | null) => {
    if (!expiresAt) return false
    return new Date(expiresAt) < new Date()
  }

  const getExpiryStatus = (expiresAt: Date | null) => {
    if (!expiresAt) return { label: 'Never', variant: 'secondary' as const }
    if (isExpired(expiresAt)) return { label: 'Expired', variant: 'destructive' as const }
    return { label: format(expiresAt, 'MMM d, yyyy'), variant: 'outline' as const }
  }

  if (urls.length === 0) {
    return (
      <Card className="border-border shadow-sm">
        <CardContent className="flex flex-col items-center justify-center py-16">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <Link2 className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-foreground">No links yet</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Create your first short link using the form above
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">Your Links</CardTitle>
        <CardDescription>
          {urls.length} {urls.length === 1 ? 'link' : 'links'} created
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        {/* Desktop table view */}
        <div className="hidden overflow-x-auto md:block">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-[200px]">Short Link</TableHead>
                <TableHead>Original URL</TableHead>
                <TableHead className="w-[100px] text-center">Clicks</TableHead>
                <TableHead className="w-[130px]">Expires</TableHead>
                <TableHead className="w-[100px] text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {urls.map((url) => {
                const expiryStatus = getExpiryStatus(url.expiresAt)
                const shortUrl = generateShortUrl(url.shortCode)
                
                return (
                  <TableRow key={url.id} className="group">
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <a href={shortUrl} target="_blank" rel="noopener noreferrer">
                          <code className="rounded bg-muted px-2 py-1 text-sm text-primary hover:underline">
                            {shortUrl}
                          </code>
                        </a>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="max-w-[300px] truncate text-sm text-muted-foreground">
                          {url.originalUrl}
                        </span>
                        <a
                          href={url.originalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="opacity-0 transition-opacity group-hover:opacity-100"
                        >
                          <ExternalLink className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                        </a>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex items-center justify-center gap-1 text-sm">
                        <MousePointerClick className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">{url.clicks.toLocaleString()}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={expiryStatus.variant} className="font-normal">
                        {expiryStatus.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleCopy(url.shortCode, url.id)}
                        >
                          {copiedId === url.id ? (
                            <Check className="h-4 w-4 text-green-500" />
                          ) : (
                            <Copy className="h-4 w-4 text-muted-foreground" />
                          )}
                          <span className="sr-only">Copy short URL</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          onClick={() => deleteUrl(url.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">Delete link</span>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>

        {/* Mobile card view */}
        <div className="divide-y divide-border md:hidden">
          {urls.map((url) => {
            const expiryStatus = getExpiryStatus(url.expiresAt)
            
            return (
              <div key={url.id} className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <a href={generateShortUrl(url.shortCode)} target="_blank" rel="noopener noreferrer">
                  <code className="rounded bg-muted px-2 py-1 text-sm text-primary font-medium hover:underline">
                    {generateShortUrl(url.shortCode)}
                  </code>
                </a>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleCopy(url.shortCode, url.id)}
                    >
                      {copiedId === url.id ? (
                        <Check className="h-4 w-4 text-green-500" />
                      ) : (
                        <Copy className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      onClick={() => deleteUrl(url.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground truncate">
                  {url.originalUrl}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MousePointerClick className="h-4 w-4" />
                    <span className="font-medium text-foreground">{url.clicks.toLocaleString()}</span>
                    <span>clicks</span>
                  </div>
                  <Badge variant={expiryStatus.variant} className="font-normal">
                    {expiryStatus.label}
                  </Badge>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
