import './globals.css'
import { Providers } from '../src/providers'

export const metadata = {
  title: 'Pageant Management Platform'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
