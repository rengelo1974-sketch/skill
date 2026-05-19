import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ProductGallery({ images, title }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [zoomed, setZoomed] = useState(false)

  if (!images || images.length === 0) {
    return (
      <div className="aspect-[3/4] bg-brand-grey flex items-center justify-center">
        <span className="font-display text-2xl text-brand-midgrey tracking-widest">ArSs</span>
      </div>
    )
  }

  return (
    <div className="flex flex-col-reverse md:flex-row gap-4">
      {images.length > 1 && (
        <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-y-auto md:w-16 pb-2 md:pb-0">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={[
                'flex-shrink-0 w-14 h-16 md:w-16 md:h-20 overflow-hidden border-2 transition-all duration-200',
                activeIndex === i ? 'border-brand-black' : 'border-transparent opacity-50 hover:opacity-100',
              ].join(' ')}
            >
              <img src={img.url} alt={img.altText || `${title} ${i + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}

      <div
        className="flex-1 relative overflow-hidden bg-brand-offwhite aspect-[3/4] cursor-zoom-in"
        onClick={() => setZoomed(!zoomed)}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={activeIndex}
            src={images[activeIndex]?.url}
            alt={images[activeIndex]?.altText || title}
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, scale: zoomed ? 1.5 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          />
        </AnimatePresence>
        <div className="absolute bottom-4 right-4 pointer-events-none">
          <span className="font-display text-[9px] tracking-widest uppercase bg-white/80 backdrop-blur-sm px-2 py-1 text-brand-charcoal">
            {zoomed ? 'Click to zoom out' : 'Click to zoom'}
          </span>
        </div>
      </div>
    </div>
  )
}
