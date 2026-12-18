'use client'

import ReactDOM from 'react-dom'

// The hero shot is the LCP element on the homepage. Preload it with the same
// responsive candidates the <img> uses, so the browser starts the right file
// before the document has been fully parsed.
export function HeroPreload() {
  ReactDOM.preload('/herosection-720.avif', {
    as: 'image',
    type: 'image/avif',
    fetchPriority: 'high',
    imageSrcSet:
      '/herosection-480.avif 480w, /herosection-640.avif 640w, /herosection-720.avif 720w, /herosection.avif 1448w',
    imageSizes:
      '(max-width: 640px) calc(100vw - 40px), (max-width: 1080px) calc(100vw - 56px), 1374px',
  })
  return null
}
