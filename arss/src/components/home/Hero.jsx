import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'

const STAGGER = {
  parent: { hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } } },
  child: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } },
  },
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col bg-brand-offwhite overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=1600&q=85"
          alt="ARSS Drop 01"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/60" />
      </div>

      <div className="relative flex-1 flex flex-col justify-end pb-16 md:pb-24 px-5 md:px-12">
        <motion.div
          variants={STAGGER.parent}
          initial="hidden"
          animate="visible"
          className="max-w-screen-xl mx-auto w-full"
        >
          <motion.p variants={STAGGER.child} className="font-display text-[10px] tracking-ultrawide uppercase text-white/60 mb-5">
            ★★★ Drop 01 — Now Available
          </motion.p>

          <motion.h1
            variants={STAGGER.child}
            className="font-display font-700 text-white leading-none tracking-tight mb-6"
            style={{ fontSize: 'clamp(3.5rem, 12vw, 9rem)' }}
          >
            ArSs
            <br />
            <span style={{ fontWeight: 300, fontStyle: 'italic', opacity: 0.7 }}>Garments</span>
          </motion.h1>

          <motion.div variants={STAGGER.child} className="flex flex-col sm:flex-row gap-3 mt-2">
            <Link to="/shop">
              <Button variant="white" size="lg">Shop Drop 01</Button>
            </Link>
            <Link to="/about">
              <Button
                variant="ghost"
                size="lg"
                className="text-white hover:opacity-60 border border-white/30 px-8 py-4"
              >
                Our Story
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-12 bg-white/40 mx-auto"
        />
      </motion.div>
    </section>
  )
}
