import { motion } from 'framer-motion'

export default function SizeSelector({ sizes, allSizes, selectedSize, onSelect }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <p className="font-display text-[10px] tracking-widest uppercase">Select Size</p>
        <button className="font-display text-[10px] tracking-widest uppercase text-brand-midgrey hover:text-brand-black underline underline-offset-4 transition-colors">
          Size Guide
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {allSizes.map(size => {
          const available = sizes.includes(size)
          const selected = selectedSize === size

          return (
            <motion.button
              key={size}
              whileTap={{ scale: 0.95 }}
              onClick={() => available && onSelect(size)}
              disabled={!available}
              className={[
                'relative w-12 h-12 font-display text-xs tracking-wide border transition-all duration-200',
                selected ? 'bg-brand-black text-brand-white border-brand-black' : '',
                !selected && available ? 'border-brand-grey hover:border-brand-black bg-brand-white' : '',
                !available ? 'border-brand-grey text-brand-midgrey cursor-not-allowed' : '',
              ].join(' ')}
            >
              {size}
              {!available && (
                <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="absolute w-px h-8 bg-brand-grey rotate-45" />
                </span>
              )}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
