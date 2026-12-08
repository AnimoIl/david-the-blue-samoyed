import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageProvider'
import { safeExternalUrl } from '../../lib/assets'
import SafeImage from './SafeImage'

export default function GalleryLightbox({ items, index, onChange, onClose }) {
  const { galleryCopy, ui } = useLanguage()
  const dialog = useRef(null)
  const item = items[index]
  useEffect(() => {
    const element = dialog.current
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    element.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      element.close()
      document.body.style.overflow = previousOverflow
      previousFocus?.focus({ preventScroll: true })
    }
  }, [])
  const change = direction => onChange((index + direction + items.length) % items.length)
  function handleKeys(event) {
    if (event.key === 'ArrowRight') { event.preventDefault(); change(1) }
    if (event.key === 'ArrowLeft') { event.preventDefault(); change(-1) }
    if (event.key === 'Tab') {
      const focusable = [...dialog.current.querySelectorAll('button:not(:disabled), a[href]')]
      const first = focusable[0]
      const last = focusable.at(-1)
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
  }
  const artistUrl = safeExternalUrl(item.artistUrl)
  return <dialog ref={dialog} className="gallery-lightbox" aria-labelledby="lightbox-title" aria-describedby="lightbox-description" onCancel={event => { event.preventDefault(); onClose() }} onClick={event => { if (event.target === event.currentTarget) onClose() }} onKeyDown={handleKeys}>
    <div className="lightbox-inner"><button autoFocus className="icon-button lightbox-close" onClick={onClose} aria-label={galleryCopy.close}><X/></button><div className="lightbox-image"><SafeImage src={item.image} alt={item.alt || item.title} eager fallback={<p>{ui.imageMissing}</p>}/></div><div className="lightbox-caption"><div><h3 id="lightbox-title">{item.title}</h3><p id="lightbox-description">{item.description || item.alt || item.title}</p>{item.artistName && <p>{galleryCopy.credit} {artistUrl ? <a href={artistUrl} target="_blank" rel="noreferrer">{item.artistName}</a> : item.artistName}</p>}</div><span>{index + 1} / {items.length}</span></div>{items.length > 1 && <div className="lightbox-controls"><button className="icon-button" aria-label={galleryCopy.previous} onClick={() => change(-1)}><ChevronLeft/></button><span>{galleryCopy.help}</span><button className="icon-button" aria-label={galleryCopy.next} onClick={() => change(1)}><ChevronRight/></button></div>}</div>
  </dialog>
}
