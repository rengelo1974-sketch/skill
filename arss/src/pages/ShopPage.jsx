import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import ProductCard from '@/components/product/ProductCard'
import { useProducts } from '@/hooks/useProducts'
import { Marquee } from '@/components/ui/Marquee'

const FILTERS = ['All', 'Black', 'White', 'Grey', 'Charcoal']

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
}

export default function ShopPage() {
  const { products, loading } = useProducts()
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return products
    return products.filter(p => p.title.toLowerCase().includes(activeFilter.toLowerCase()))
  }, [products, activeFilter])

  return (
    <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit">
      <div className="pt-28 md:pt-36 pb-12 md:pb-16 px-5 md:px-8 bg-brand-offwhite">
        <div className="max-w-screen-xl mx-auto">
          <p className="section-label mb-3">★★★ Drop 01</p>
          <h1 className="font-display font-700 text-4xl md:text-6xl lg:text-7xl tracking-tight leading-none">
            Shop
          </h1>
        </div>
      </div>

      <Marquee
        text="ARSS GARMENTS — LIMITED STOCK — DROP 01 — BOXY TEE"
        speed={40}
        className="py-3 bg-brand-black text-white/30 text-xs"
      />

      <div className="sticky top-14 md:top-16 z-30 bg-brand-white border-b border-brand-grey">
        <div className="max-w-screen-xl mx-auto px-5 md:px-8 py-4 flex items-center gap-6 overflow-x-auto">
          <span className="font-display text-[10px] tracking-widest uppercase text-brand-midgrey flex-shrink-0 hidden md:block">
            Filter
          </span>
          <div className="flex gap-2">
            {FILTERS.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={[
                  'flex-shrink-0 px-4 py-2 font-display text-[10px] tracking-widest uppercase border transition-all duration-200',
                  activeFilter === filter
                    ? 'bg-brand-black text-brand-white border-brand-black'
                    : 'border-brand-grey hover:border-brand-black',
                ].join(' ')}
              >
                {filter}
              </button>
            ))}
          </div>
          <span className="font-display text-[10px] tracking-widest uppercase text-brand-midgrey ml-auto flex-shrink-0">
            {filtered.length} {filtered.length === 1 ? 'Product' : 'Products'}
          </span>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-5 md:px-8 py-12 md:py-16">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {Array(8).fill(null).map((_, i) => (
              <div key={i} className="aspect-[3/4] bg-brand-grey animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-display font-500 text-xl mb-2">No products found</p>
            <button
              onClick={() => setActiveFilter('All')}
              className="font-display text-xs tracking-widest uppercase underline underline-offset-4 text-brand-midgrey hover:text-brand-black transition-colors mt-2"
            >
              Clear filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}
