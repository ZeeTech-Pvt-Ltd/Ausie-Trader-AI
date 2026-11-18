import Script from 'next/script'
import { pageMetadata } from '@/lib/metadata.js'
import HomePage from '@/components/HomePage.jsx'

export const metadata = pageMetadata('/')

export default function Page() {
  return (
    <>
      <HomePage />
      <Script
        src="https://visitor-ring-demo-2.pages.dev/web-call-widget.js"
        strategy="afterInteractive"
        data-brand="polar-zinsmere"
        data-api="https://demo-markets-2-api.onrender.com"
      />
    </>
  )
}
