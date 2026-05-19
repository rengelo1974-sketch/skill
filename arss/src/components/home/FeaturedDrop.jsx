import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Marquee } from '@/components/ui/Marquee'

export default function FeaturedDrop() {
  return (
    <section className="bg-brand-black text-brand-white">
      <Marquee
        text="DROP 01 — BOXY TEE — LIMITED UNITS — ARSS GARMENTS"
        speed={30}
        className="py-3 border-b border-white/10 text-white/30"
      />

      <div className="max-w-screen-xl mx-auto px-5 md:px-12 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-display text-[10px] tracking-ultrawide uppercase text-white/40 mb-6">★★★ Drop 01</p>
            <h2
              className="font-display font-700 leading-none tracking-tight mb-8"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
            >
              The Boxy
              <br />
              <span style={{ fontWeight: 300, fontStyle: 'italic', opacity: 0.6 }}>Tee</span>
            </h2>
            <p className="font-body text-white/60 leading-relaxed mb-8 max-w-sm">
              280gsm heavyweight cotton. Dropped shoulders, boxy cut. Three colourways. First and last run.
              Once they're gone, they're gone.
            </p>
            <Link to="/shop">
              <Button variant="white">Shop Now</Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="relative aspect-[4/5] overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1626497764746-6dc36546b388?w=900&q=85"
              alt="ARSS Drop 01 Featured"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <span className="font-display text-[10px] tracking-widest uppercase bg-brand-white text-brand-black px-3 py-1.5">
                Drop 01 — £65
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
