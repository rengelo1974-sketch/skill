import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'

const pageVariants = {
  initial: { opacity: 0 },
  enter: { opacity: 1, transition: { duration: 0.6 } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
}

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

export default function AboutPage() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit">
      <div className="relative min-h-[70vh] flex items-end overflow-hidden bg-brand-black">
        <img
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1400&q=80"
          alt="ARSS About"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative max-w-screen-xl mx-auto px-5 md:px-12 pb-20 pt-32">
          <motion.p
            custom={0} variants={reveal} initial="hidden" animate="visible"
            className="font-display text-[10px] tracking-ultrawide uppercase text-white/40 mb-6"
          >
            — About ARSS
          </motion.p>
          <motion.h1
            custom={1} variants={reveal} initial="hidden" animate="visible"
            className="font-display font-700 text-white leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}
          >
            Built different.
          </motion.h1>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-5 md:px-12">
        <div className="py-20 md:py-28 grid md:grid-cols-2 gap-12 md:gap-24 items-center border-b border-brand-grey">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="section-label mb-4">01 — Origin</p>
            <h2 className="font-display font-700 text-3xl md:text-4xl tracking-tight leading-tight mb-6">
              Garments that earn their place in your wardrobe.
            </h2>
            <p className="font-body text-brand-midgrey leading-relaxed">
              ARSS started with a simple frustration: most streetwear either screams or whispers.
              We wanted something in between — pieces that communicate quality through fabric weight,
              through fit, through the silence of a logo that doesn't need to prove anything.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="aspect-[4/5] overflow-hidden bg-brand-offwhite"
          >
            <img
              src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80"
              alt="ARSS Garments detail"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
        </div>

        <div className="py-20 md:py-28 grid md:grid-cols-2 gap-12 md:gap-24 items-center border-b border-brand-grey">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="aspect-[4/5] overflow-hidden bg-brand-offwhite order-2 md:order-1"
          >
            <img
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80"
              alt="ARSS production process"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 md:order-2"
          >
            <p className="section-label mb-4">02 — Process</p>
            <h2 className="font-display font-700 text-3xl md:text-4xl tracking-tight leading-tight mb-6">
              Slow production. High standards.
            </h2>
            <p className="font-body text-brand-midgrey leading-relaxed">
              Every piece goes through multiple rounds of sampling before we're satisfied.
              We work with European manufacturers who share our obsession with detail.
              280gsm cotton. Garment-washed. Dropped seams. Boxy enough to wear with anything,
              structured enough to wear to anything.
            </p>
          </motion.div>
        </div>

        <div className="py-20 md:py-28 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="section-label mb-6"
          >
            ★★★ Drop 01
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display font-700 leading-none tracking-tight mb-8"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
          >
            Limited. Always.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-body text-brand-midgrey max-w-md mx-auto leading-relaxed mb-10"
          >
            We don't do restocks. Each drop is its own chapter.
            When it's gone, it's part of history. That's the point.
          </motion.p>
          <Link to="/shop">
            <Button variant="primary" size="lg">Shop Drop 01</Button>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
