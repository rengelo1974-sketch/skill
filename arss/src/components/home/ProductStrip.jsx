import { Link } from 'react-router-dom'
import { useProducts } from '@/hooks/useProducts'
import ProductCard from '@/components/product/ProductCard'
import { Button } from '@/components/ui/Button'

export default function ProductStrip() {
  const { products, loading } = useProducts({ first: 4 })

  return (
    <section className="py-20 md:py-28 px-5 md:px-8 bg-brand-white">
      <div className="max-w-screen-xl mx-auto">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="section-label mb-2">Drop 01</p>
            <h2 className="font-display font-600 text-2xl md:text-3xl tracking-tight">The Collection</h2>
          </div>
          <Link to="/shop" className="hidden md:block">
            <Button variant="ghost">View All →</Button>
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {Array(4).fill(null).map((_, i) => (
              <div key={i} className="aspect-[3/4] bg-brand-grey animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}

        <div className="mt-8 text-center md:hidden">
          <Link to="/shop">
            <Button variant="outline">View All Products</Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
