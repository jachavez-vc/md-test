import type { Metadata } from 'next'
import { FaviconSwitcher } from '@/components/FaviconSwitcher'

export const metadata: Metadata = {
  title: 'Virtual Cave',
  description: 'Virtual Cave - Soluciones innovadoras',
  icons: {
    icon: '/icon/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <FaviconSwitcher />
      {children}
    </>
  )
}
