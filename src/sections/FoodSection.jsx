import { useLanguage } from '../i18n/LanguageProvider'
import SectionTitle from '../components/ui/SectionTitle'
import { Chicken, Tea, NapCorner, Star } from '../components/decorations/Illustrations'

export default function FoodSection() {
  const { food } = useLanguage()
  return <section id="food" className="food-section section-space" tabIndex={-1} aria-label={food.title}><div className="container"><SectionTitle {...food}/><p className="section-intro">{food.intro}</p><div className="snack-menu">{food.menu.map(item => <article key={item.id} className={`snack-item snack-${item.id}`}><div className="snack-illustration">{item.id === 'tea' ? <Tea/> : <Chicken/>}<span className="handwritten">{item.note}</span></div><div className="snack-copy"><p className="eyebrow">{item.label}</p><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div><div className="snack-bottom"><div className="food-stickers">{food.stickers.map((sticker, i) => <span className={`food-sticker sticker-${i}`} key={sticker}><Star/>{sticker}</span>)}</div><div className="nap-corner"><NapCorner/><div><h3 className="handwritten">{food.sleepTitle}</h3><p>{food.sleepText}</p></div></div></div></div></section>
}
