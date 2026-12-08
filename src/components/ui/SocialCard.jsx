import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { safeExternalUrl } from '../../lib/assets'
import { useLanguage } from '../../i18n/LanguageProvider'
import SocialIcon from './SocialIcon'
export default function SocialCard({ social }) {
  const { ui } = useLanguage()
  const [status, setStatus] = useState('')
  const url = safeExternalUrl(social.url)
  if (social.id === 'discord' && social.username) return <div className="discord-social"><button className="social-card" onClick={async () => { try { await navigator.clipboard.writeText(social.username); setStatus('copied') } catch { setStatus('copyError') } }} aria-label={`${ui.copyDiscord}: ${social.username}`}><SocialIcon platform={social.id}/><span>{social.label}</span>{status === 'copied' ? <Check size={17}/> : <Copy size={17}/>}</button><span className="discord-name">{social.username}</span><span className="social-status" role="status">{status ? ui[status] : ''}</span></div>
  return url ? <a className="social-card" href={url} target="_blank" rel="noreferrer"><SocialIcon platform={social.id}/><span>{social.label}</span></a> : null
}
