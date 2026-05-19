import { motion } from 'framer-motion'
import useCartStore from '@/store/cartStore'
import { formatPrice } from '@/lib/shopify'

export default function CartItem({ item }) {
  const { removeItem, updateQuantity } = useCartStore()

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex gap-4 py-5 border-b border-brand-grey last:border-0"
    >
      {item.image && (
        <div className="w-20 h-24 bg-brand-offwhite overflow-hidden flex-shrink-0">
          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
        </div>
      )}
      {!item.image && (
        <div className="w-20 h-24 bg-brand-grey flex-shrink-0 flex items-center justify-center">
          <span className="font-display text-xs text-brand-midgrey">ArSs</span>
        </div>
      )}

      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start">
          <div>
            <p className="font-display font-500 text-sm leading-tight">{item.title}</p>
            <p className="font-display text-[10px] tracking-widest uppercase text-brand-midgrey mt-1">{item.size}</p>
          </div>
          <button
            onClick={() => removeItem(item.variantId)}
            className="text-brand-midgrey hover:text-brand-black transition-colors ml-2 flex-shrink-0"
            aria-label="Remove item"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center border border-brand-grey">
            <button
              onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
              className="w-7 h-7 flex items-center justify-center hover:bg-brand-grey transition-colors"
            >
              <span className="text-sm leading-none">−</span>
            </button>
            <span className="w-8 text-center font-display text-xs">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
              className="w-7 h-7 flex items-center justify-center hover:bg-brand-grey transition-colors"
            >
              <span className="text-sm leading-none">+</span>
            </button>
          </div>
          <p className="font-display font-500 text-sm">
            {formatPrice(item.price * item.quantity, item.currency)}
          </p>
        </div>
      </div>
    </motion.div>
  )
}
