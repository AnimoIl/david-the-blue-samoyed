import { MessageCircle, Link as LinkIcon } from 'lucide-react'

export default function SocialIcon({ platform }) {
  if (platform === 'facebook') return <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M14.2 22v-9h3l.5-3.5h-3.5V7.3c0-1 .3-1.8 1.8-1.8h1.9V2.4c-.3 0-1.4-.1-2.7-.1-2.8 0-4.7 1.7-4.7 4.8v2.4H7.4V13h3.1v9Z"/></svg>
  if (platform === 'instagram') return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
  return platform === 'discord' ? <MessageCircle size={20} aria-hidden="true"/> : <LinkIcon size={20} aria-hidden="true"/>
}
