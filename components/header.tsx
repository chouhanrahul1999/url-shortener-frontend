'use client'

import Link from 'next/link'
import { Link2, LogOut, BarChart3 } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'

export function Header() {
  const { user, logout } = useAuth()

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Link2 className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold text-foreground">Linkly</span>
        </Link>

        <nav className="flex items-center gap-4">
          {user ? (
            <>
              <div className="hidden items-center gap-2 text-sm text-muted-foreground sm:flex">
                <BarChart3 className="h-4 w-4" />
                <span>Dashboard</span>
              </div>
              <div className="hidden h-6 w-px bg-border sm:block" />
              <div className="flex items-center gap-3">
                <span className="hidden text-sm font-medium text-foreground sm:inline">
                  {user.name}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={logout}
                  className="gap-2 text-muted-foreground hover:text-foreground"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Logout</span>
                </Button>
              </div>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Log in
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm">Sign up free</Button>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
