'use client'

import Link from 'next/link'
import { Link2, ArrowRight, Zap, BarChart3, Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/header'
import { ShortenForm } from '@/components/shorten-form'
import { UrlsTable } from '@/components/urls-table'
import { DashboardStats } from '@/components/dashboard-stats'
import { useAuth } from '@/lib/auth-context'

function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      
      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative overflow-hidden py-20 sm:py-32">
          <div className="mx-auto max-w-7xl px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
                Shorten your links,{' '}
                <span className="text-primary">amplify your reach</span>
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
                Create short, memorable links in seconds. Track clicks, manage campaigns, 
                and grow your audience with powerful analytics.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link href="/register">
                  <Button size="lg" className="h-12 gap-2 px-8">
                    Get started free
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button variant="outline" size="lg" className="h-12 px-8">
                    Sign in
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="border-t border-border bg-card py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                Everything you need to manage your links
              </h2>
              <p className="mt-4 text-muted-foreground">
                Powerful features to help you create, track, and optimize your links.
              </p>
            </div>
            <div className="mt-16 grid gap-8 sm:grid-cols-3">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                  <Zap className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-foreground">Lightning Fast</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Create short links in seconds with our simple and intuitive interface.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                  <BarChart3 className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-foreground">Detailed Analytics</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Track clicks, monitor performance, and understand your audience.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                  <Shield className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-foreground">Secure & Reliable</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Enterprise-grade security with 99.9% uptime guarantee.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4">
            <div className="rounded-2xl bg-primary px-6 py-16 text-center sm:px-16">
              <h2 className="text-3xl font-bold tracking-tight text-primary-foreground">
                Ready to get started?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-primary-foreground/90">
                Join thousands of marketers, creators, and businesses who trust Linkly to power their links.
              </p>
              <Link href="/register">
                <Button variant="secondary" size="lg" className="mt-8 h-12 gap-2 px-8">
                  Create your free account
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Link2 className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-semibold text-foreground">Linkly</span>
            </div>
            <p className="text-sm text-muted-foreground">
              2024 Linkly. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function Dashboard() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      
      <main className="flex-1 py-8">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
            <p className="mt-1 text-muted-foreground">
              Create and manage your shortened links
            </p>
          </div>

          <div className="space-y-8">
            <DashboardStats />
            <ShortenForm />
            <UrlsTable />
          </div>
        </div>
      </main>
    </div>
  )
}

export default function Page() {
  const { user } = useAuth()

  if (user) {
    return <Dashboard />
  }

  return <LandingPage />
}
