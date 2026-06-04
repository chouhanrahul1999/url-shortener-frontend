'use client'

import { AuthProvider } from '@/lib/auth-context'
import { UrlsProvider } from '@/lib/urls-context'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <UrlsProvider>
        {children}
      </UrlsProvider>
    </AuthProvider>
  )
}
