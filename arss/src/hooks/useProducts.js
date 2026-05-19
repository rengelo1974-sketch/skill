import { useState, useEffect } from 'react'
import { getProducts, getProductByHandle } from '@/lib/shopify'

export function useProducts(options = {}) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    getProducts(options)
      .then(data => { if (!cancelled) setProducts(data) })
      .catch(err => { if (!cancelled) setError(err.message) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [options.query, options.first])

  return { products, loading, error }
}

export function useProduct(handle) {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!handle) return
    let cancelled = false
    setLoading(true)
    getProductByHandle(handle)
      .then(data => { if (!cancelled) setProduct(data) })
      .catch(err => { if (!cancelled) setError(err.message) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [handle])

  return { product, loading, error }
}
