'use client'

import { useEffect, useRef } from 'react'

const WIDGET_CONFIG = {
  symbolsGroups: [
    {
      name: 'Crypto',
      originalName: 'Crypto',
      symbols: [
        { name: 'COINBASE:BTCUSD', displayName: 'Bitcoin' },
        { name: 'COINBASE:ETHUSD', displayName: 'Ethereum' },
        { name: 'COINBASE:SOLUSD', displayName: 'Solana' },
        { name: 'COINBASE:XRPUSD', displayName: 'XRP' },
      ],
    },
  ],
  width: '100%',
  height: 240,
  locale: 'en',
  colorTheme: 'light',
  isTransparent: true,
  showSymbolLogo: true,
}

export default function LiveMarkets() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let started = false

    const loadWidget = () => {
      if (started) return
      started = true
      container.innerHTML = ''

      const widget = document.createElement('div')
      widget.className = 'tradingview-widget-container__widget'
      container.appendChild(widget)

      const script = document.createElement('script')
      script.src =
        'https://s3.tradingview.com/external-embedding/embed-widget-market-quotes.js'
      script.type = 'text/javascript'
      script.async = true
      script.innerHTML = JSON.stringify(WIDGET_CONFIG)
      container.appendChild(script)
    }

    if (!('IntersectionObserver' in window)) {
      loadWidget()
      return () => {
        container.innerHTML = ''
      }
    }

    // The prices panel sits well below the fold. Load the third-party widget
    // only when the visitor is about to reach it, so it stays off the initial
    // main thread and network path.
    const target = container.parentElement || container
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect()
          loadWidget()
        }
      },
      { rootMargin: '200px 0px' }
    )
    observer.observe(target)

    return () => {
      observer.disconnect()
      container.innerHTML = ''
    }
  }, [])

  return (
    <div className="showcase__live">
      <div className="showcase__live-head">
        <span className="showcase__live-badge">
          <i aria-hidden="true" />
          Live Market Prices
        </span>
        <span className="showcase__live-source">Source: TradingView</span>
      </div>

      <div className="showcase__live-widget" ref={containerRef} />
    </div>
  )
}
