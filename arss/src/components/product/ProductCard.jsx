import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/Badge'

export default function ProductCard({ product, index = 0 }) {
  const [hovered, setHovered] = useState(false)
  const hasSecondImage = product.images.length > 1
  const isLimitedStock = product.availableSizes.length <= 2

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <Link to={`/products/${product.handle}`} className="group block">
        <div
          className="relative overflow-hidden bg-brand-offwhite aspect-[3/4]"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <motion.img
            src={product.featuredImage?.url}
            alt={product.featuredImage?.altText || product.title}
            className="absolute inset-0 w-full h-full object-cover"
            animate={{ scale: hovered && !hasSecondImage ? 1.04 : 1 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          />

          {hasSecondImage && (
            <motion.img
              src={product.images[1]?.url}
              alt={product.images[1]?.altText || product.title}
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: hovered ? 1 : 0 }}
              transition={{ duration: 0.5 }}
            />
          )}

          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {isLimitedStock && <Badge variant="black">Low Stock</Badge>}
            {product.tags.includes('drop-01') && <Badge>Drop 01</Badge>}
          </div>

          <motion.div
            className="absolute bottom-0 left-0 right-0 bg-brand-black/90 backdrop-blur-sm py-3.5 text-center"
            initial={{ y: '100%' }}
            animate={{ y: hovered ? 0 : '100%' }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <p className="font-display text-[10px] text-brand-white tracking-widest uppercase">View Product</p>
          </motion.div>
        </div>

        <div className="mt-3.5">
          <div className="flex justify-between items-start">
            <p className="font-display font-500 text-sm leading-snug">{product.title}</p>
            <p className="font-display font-500 text-sm ml-4 flex-shrink-0">£{product.price.toFixed(2)}</p>
          </div>
          <p className="font-display text-[10px] tracking-widest uppercase text-brand-midgrey mt-1">
            {product.availableSizes.join(' / ')}
          </p>
        </div>
      </Link>
    </motion.div>
  )
}
