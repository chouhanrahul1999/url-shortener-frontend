'use client'

import { Link2, MousePointerClick, TrendingUp } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { useUrls } from '@/lib/urls-context'

export function DashboardStats() {
  const { urls } = useUrls()
  
  const totalLinks = urls.length
  const totalClicks = urls.reduce((sum, url) => sum + url.clicks, 0)
  const activeLinks = urls.filter(url => {
    if (!url.expiresAt) return true
    return new Date(url.expiresAt) > new Date()
  }).length

  const stats = [
    {
      label: 'Total Links',
      value: totalLinks,
      icon: Link2,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      label: 'Total Clicks',
      value: totalClicks.toLocaleString(),
      icon: MousePointerClick,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      label: 'Active Links',
      value: activeLinks,
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.label} className="border-border shadow-sm">
          <CardContent className="flex items-center gap-4 p-4">
            <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
