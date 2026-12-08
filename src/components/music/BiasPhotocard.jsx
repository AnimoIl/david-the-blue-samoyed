import { Heart } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageProvider'
import SafeImage from '../ui/SafeImage'
import { Star } from '../decorations/Illustrations'
export default function BiasPhotocard({ bias }) {
  const { music } = useLanguage()
  return <article className={`bias-photocard bias-${bias.color}`}><div className="bias-portrait"><SafeImage src={bias.image} alt={bias.name} fallback={<div className="bias-monogram" aria-hidden="true"><Star/><span>{bias.name.slice(0, 1)}</span><Heart size={19}/></div>}/><span className="bias-tag">{music.biasLabel}</span></div><h4>{bias.name}</h4>{bias.group && <p>{bias.group}</p>}<span className="photocard-heart" aria-hidden="true">♡</span></article>
}
