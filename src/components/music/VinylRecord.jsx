import { useLanguage } from '../../i18n/LanguageProvider'
import { Heart } from 'lucide-react'
export default function VinylRecord() {
  const { music } = useLanguage()
  return <div className="vinyl-display" role="img" aria-label={music.vinylTitle}><div className="vinyl-disc"><div className="vinyl-label"><Heart fill="currentColor" size={25}/><span>{music.recordLabel[0]}<br/>{music.recordLabel[1]}</span><i/></div></div><div className="record-sleeve"><span className="eyebrow">{music.sleeveLabel}</span><span className="handwritten">{music.sleeveNote[0]}<br/>{music.sleeveNote[1]}</span><Heart size={30}/></div><span className="vinyl-note handwritten">{music.vinylNote}</span></div>
}
