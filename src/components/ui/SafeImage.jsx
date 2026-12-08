import { useState } from 'react'
import { assetUrl } from '../../lib/assets'
export default function SafeImage({ src, alt, fallback, eager = false, ...props }) {
  const [failedSrc, setFailedSrc] = useState(null)
  if (!src || failedSrc === src) return fallback
  return <img src={assetUrl(src)} alt={alt} onError={() => setFailedSrc(src)} loading={eager ? 'eager' : 'lazy'} decoding="async" {...props}/>
}
