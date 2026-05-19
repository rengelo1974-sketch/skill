import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import useCartStore from '@/store/cartStore'
import CartItem from './CartItem'
import { Button } from '@/components/ui/Button'
import { formatPrice } from '@/lib/shopify'

export default function CartDrawer() {
  const { isOpen, closeCart, items } = useCartStore()
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0)
  const currency = items[0]?.currency || 'GBP'

  const handleCheckout = () => {
    alert('Connect Shopify Storefront API (VITE_SHOPIFY_STORE_DOMAIN + VITE_SHOPIFY_STOREFRONT_TOKEN) to enable checkout.')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-brand-white z-50 flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-brand-grey">
              <div>
                <p className="font-display font-600 text-base">Your Cart</p>
                {itemCount > 0 && (
                  <p className="font-display text-[10px] tracking-widest uppercase text-brand-midgrey mt-0.5">
                    {itemCount} {itemCount === 1 ? 'item' : 'items'}
                  </p>
                )}
              </div>
              <button onClick={closeCart} aria-label="Close cart" className="hover:opacity-50 transition-opacity">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6">
              <AnimatePresence>
                {items.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-full py-20 text-center"
                  >
                    <p className="font-display font-500 text-lg mb-2">Your cart is empty</p>
                    <p className="font-body text-sm text-brand-midgrey mb-8">Add something from the drop.</p>
                    <Link to="/shop" onClick={closeCart}>
                      <Button variant="outline">Browse Drop 01</Button>
                    </Link>
                  </motion.div>
                ) : (
                  items.map(item => <CartItem key={item.variantId} item={item} />)
                )}
              </AnimatePresence>
            </div>

            {items.length > 0 && (
              <div className="px-6 py-6 border-t border-brand-grey">
                <div className="flex justify-between items-center mb-1">
                  <p className="font-display text-xs tracking-widest uppercase text-brand-midgrey">Subtotal</p>
                  <p className="font-display font-600 text-base">{formatPrice(total, currency)}</p>
                </div>
                <p className="font-body text-xs text-brand-midgrey mb-5">Shipping calculated at checkout.</p>
                <Button variant="primary" className="w-full mb-3" onClick={handleCheckout}>
                  Checkout
                </Button>
                <button
                  onClick={closeCart}
                  className="w-full py-2.5 font-display text-xs tracking-widest uppercase text-brand-midgrey hover:text-brand-black transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
