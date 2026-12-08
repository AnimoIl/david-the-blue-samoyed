import { motion } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
export default function SectionTitle({ eyebrow, title, subtitle, light = false }) {
  const reduced = useReducedMotion()
  return <motion.header className={`section-title ${light ? 'light' : ''}`} initial={reduced ? false : { opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .5 }} transition={{ duration: reduced ? 0 : .45 }}><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{subtitle && <p className="section-subtitle">{subtitle}</p>}</motion.header>
}
