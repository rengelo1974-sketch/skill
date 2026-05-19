import { motion } from 'framer-motion'

export function Marquee({ text, speed = 40, className = '' }) {
  const items = Array(8).fill(text)

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div
        className="inline-flex"
        animate={{ x: [0, '-50%'] }}
        transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
      >
        {items.concat(items).map((item, i) => (
          <span key={i} className="inline-block px-6 font-display text-xs tracking-ultrawide uppercase">
            {item} <span className="opacity-30 mx-2">★</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
