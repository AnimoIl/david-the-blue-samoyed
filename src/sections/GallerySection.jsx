import { useState } from 'react'
import { Heart, Image as ImageIcon } from 'lucide-react'
import { gallery } from '../data/gallery'
import { useLanguage } from '../i18n/LanguageProvider'
import { localizedText } from '../i18n/content'
import { safeExternalUrl } from '../lib/assets'
import SectionTitle from '../components/ui/SectionTitle'
import SafeImage from '../components/ui/SafeImage'
import GalleryLightbox from '../components/ui/GalleryLightbox'
import { Paw, Star } from '../components/decorations/Illustrations'

export default function GallerySection() {
  const { galleryCopy: copy, ui, language } = useLanguage()
  const [category, setCategory] = useState('all')
  const [selected, setSelected] = useState(null)
  const filtered = gallery.filter(item => item.image && (category === 'all' || item.category === category)).map(item => ({ ...item, title: localizedText(item.title, language), alt: localizedText(item.alt, language), description: localizedText(item.description, language) }))
  return <section id="gallery" className="gallery-section section-space" tabIndex={-1} aria-label={copy.title}><div className="container"><SectionTitle {...copy}/><div className="gallery-filters" role="group" aria-label={copy.title}>{['all', ...copy.categories].map(item => <button className={`filter-button ${category === item ? 'selected' : ''}`} aria-pressed={category === item} key={item} onClick={() => { setCategory(item); setSelected(null) }}>{item === 'all' ? copy.all : copy.categoryLabels?.[item] || item}</button>)}</div>
    {filtered.length ? <div className="gallery-grid">{filtered.map((item, index) => <figure className="gallery-polaroid" key={item.id}><span className="tape" aria-hidden="true"/><button onClick={() => setSelected(index)} aria-label={item.title}><SafeImage src={item.image} alt={item.alt || item.title} fallback={<div className="gallery-image-missing"><ImageIcon/><span>{ui.imageMissing}</span></div>}/></button><figcaption><h3>{item.title}</h3>{item.artistName && <p>{copy.credit} {safeExternalUrl(item.artistUrl) ? <a href={safeExternalUrl(item.artistUrl)} target="_blank" rel="noreferrer">{item.artistName}</a> : item.artistName}</p>}</figcaption></figure>)}</div> : <div className="gallery-empty"><div className="empty-memory-wall" aria-hidden="true"><div className="empty-frame frame-left"><Star/></div><div className="empty-frame frame-main"><span className="tape tape-pink"/><Paw/><Heart size={23}/></div><div className="empty-frame frame-right"><Heart/></div></div><h3>{copy.emptyTitle}</h3><p role="status">{category === 'all' ? copy.emptyText : copy.filteredEmpty}</p><span className="handwritten">{copy.emptyNote}</span></div>}
    {selected !== null && filtered[selected] && <GalleryLightbox items={filtered} index={selected} onChange={setSelected} onClose={() => setSelected(null)}/>}
  </div></section>
}
