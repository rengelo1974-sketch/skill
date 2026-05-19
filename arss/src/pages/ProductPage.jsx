import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useProduct, useProducts } from '@/hooks/useProducts'
import ProductGallery from '@/components/product/ProductGallery'
import SizeSelector from '@/components/product/SizeSelector'
import ProductCard from '@/components/product/ProductCard'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import useCartStore from '@/store/cartStore'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
}

export default function ProductPage() {
  const { slug } = useParams()
  const { product, loading, error } = useProduct(slug)
  const { products } = useProducts({ first: 4 })
  const { addItem } = useCartStore()
  const [selectedSize, setSelectedSize] = useState(null)
  const [sizeError, setSizeError] = useState(false)
  const [addedFeedback, setAddedFeedback] = useState(false)

  const related = products.filter(p => p.handle !== slug).slice(0, 3)

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true)
      setTimeout(() => setSizeError(false), 2000)
      return
    }
    const variant = product.variants.find(v => v.title === selectedSize)
    if (!variant) return
    addItem(product, variant)
    setAddedFeedback(true)
    setTimeout(() => setAddedFeedback(false), 2000)
  }

  if (loading) {
    return (
      <div className="pt-28 min-h-screen">
        <div className="max-w-screen-xl mx-auto px-5 md:px-8 py-12">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="aspect-[3/4] bg-brand-grey animate-pulse" />
            <div className="space-y-4">
              {Array(5).fill(null).map((_, i) => (
                <div key={i} className="h-4 bg-brand-grey animate-pulse rounded" style={{ width: `${70 - i * 8}%` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="pt-28 min-h-screen flex flex-col items-center justify-center text-center px-5">
        <p className="section-label mb-4">404</p>
        <h1 className="font-display font-700 text-3xl mb-6">Product not found</h1>
        <Link to="/shop">
          <Button variant="primary">Back to Shop</Button>
        </Link>
      </div>
    )
  }

  return (
    <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit">
      <div className="pt-20 md:pt-24 px-5 md:px-8 pb-4">
        <div className="max-w-screen-xl mx-auto">
          <div className="flex items-center gap-2 font-display text-[10px] tracking-widest uppercase text-brand-midgrey">
            <Link to="/" className="hover:text-brand-black transition-colors">Home</Link>
            <span>/</span>
            <Link to="/shop" className="hover:text-brand-black transition-colors">Shop</Link>
            <span>/</span>
            <span className="text-brand-black">{product.title}</span>
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-5 md:px-8 py-6 md:py-10">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          <ProductGallery images={product.images} title={product.title} />

          <div className="flex flex-col">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="section-label mb-2">Drop 01</p>
                <h1 className="font-display font-600 text-2xl md:text-3xl tracking-tight">{product.title}</h1>
              </div>
              <p className="font-display font-600 text-xl ml-4">{product.priceFormatted}</p>
            </div>

            <div className="flex flex-wrap gap-2 mt-3 mb-6">
              {product.tags.map(tag => <Badge key={tag}>{tag}</Badge>)}
            </div>

            <div className="divider mb-6" />

            <div className={`mb-6 ${sizeError ? 'animate-pulse' : ''}`}>
              <SizeSelector
                sizes={product.availableSizes}
                allSizes={product.allSizes}
                selectedSize={selectedSize}
                onSelect={(size) => { setSelectedSize(size); setSizeError(false) }}
              />
              {sizeError && (
                <p className="font-display text-[10px] tracking-widest uppercase text-red-500 mt-2">
                  Please select a size
                </p>
              )}
            </div>

            <Button
              variant="primary"
              size="lg"
              className="w-full mb-3"
              onClick={handleAddToCart}
            >
              {addedFeedback ? 'Added to Cart ✓' : 'Add to Cart'}
            </Button>

            <div className="divider mb-6 mt-3" />

            <div className="mb-6">
              <p className="font-display text-[10px] tracking-ultrawide uppercase text-brand-midgrey mb-3">Description</p>
              <p className="font-body text-sm text-brand-charcoal leading-relaxed">{product.description}</p>
            </div>

            <DeliveryAccordion />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="max-w-screen-xl mx-auto px-5 md:px-8 py-16 border-t border-brand-grey mt-8">
          <p className="section-label mb-2">Complete the Look</p>
          <h2 className="font-display font-600 text-2xl tracking-tight mb-8">You Might Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      )}
    </motion.div>
  )
}

function AccordionItem({ label, content }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-t border-brand-grey">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center py-4 text-left"
      >
        <p className="font-display text-[10px] tracking-widest uppercase">{label}</p>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="font-display text-lg leading-none text-brand-midgrey"
        >
          +
        </motion.span>
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="overflow-hidden"
      >
        <p className="pb-4 font-body text-xs text-brand-midgrey leading-relaxed whitespace-pre-line">{content}</p>
      </motion.div>
    </div>
  )
}

function DeliveryAccordion() {
  const items = [
    {
      label: 'Shipping',
      content: 'UK Standard: 3-5 working days (£3.95)\nUK Express: 1-2 working days (£6.95)\nEU: 5-8 working days (£9.95)\nWorldwide: 7-14 working days (£14.95)',
    },
    {
      label: 'Returns',
      content: 'Free returns within 28 days. Items must be unworn, unwashed and with original tags attached. Sale items are final sale.',
    },
    {
      label: 'Care',
      content: '100% Heavyweight Cotton. Machine wash cold (30°C). Do not tumble dry. Iron inside out on low heat. Do not bleach.',
    },
  ]

  return (
    <div>
      {items.map(item => <AccordionItem key={item.label} label={item.label} content={item.content} />)}
    </div>
  )
}
