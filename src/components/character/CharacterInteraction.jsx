import { Heart, Hand, RotateCcw } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageProvider'
export default function CharacterInteraction({ count, sleepy, onRub, onReset }) {
  const { character } = useLanguage()
  const copy = character.interaction
  return <div className="character-controls"><div className="affection-actions"><button className="btn btn-blue btn-small" onClick={onRub}><Hand size={17}/>{sleepy ? copy.rub : copy.cheek}</button></div><div className="affection-counter"><Heart size={13} fill="currentColor" aria-hidden="true"/><span><strong>{count}</strong> {copy.count}</span><button className="reset-counter" onClick={onReset} aria-label={copy.reset} title={copy.reset}><RotateCcw size={13}/></button></div></div>
}
