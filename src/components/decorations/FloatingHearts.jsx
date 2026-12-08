import { Heart } from 'lucide-react'
export default function FloatingHearts({ burst }) {
  return <div className="heart-particles" aria-hidden="true" key={burst}>{burst > 0 && [0, 1, 2, 3, 4].map(i => <Heart key={i} fill="currentColor" style={{ '--i': i, '--drift': `${(i - 2) * 35}px` }}/>)}</div>
}
