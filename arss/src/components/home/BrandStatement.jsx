import { motion } from 'framer-motion'

export default function BrandStatement() {
  const words = ['Clean.', 'Confident.', 'Exclusive.']

  return (
    <section className="py-24 md:py-36 px-5 md:px-12 bg-brand-white overflow-hidden">
      <div className="max-w-screen-xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-[10px] tracking-ultrawide uppercase text-brand-midgrey mb-8"
        >
          — The Brand
        </motion.p>

        <div className="overflow-hidden">
          {words.map((word, i) => (
            <motion.div
              key={word}
              initial={{ y: '100%' }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <h2
                className="font-display font-700 leading-none tracking-tight text-brand-black"
                style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}
              >
                {word}
              </h2>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-10 max-w-md font-body text-brand-midgrey leading-relaxed"
        >
          Not for everyone. Exactly for you. ARSS builds garments for those who understand that less
          is always more — when done right.
        </motion.p>
      </div>
    </section>
  )
}
