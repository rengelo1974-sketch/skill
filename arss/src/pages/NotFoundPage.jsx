import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'

export default function NotFoundPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex flex-col items-center justify-center text-center px-5 pt-20"
    >
      <p className="section-label mb-6">404</p>
      <h1 className="font-display font-700 text-5xl md:text-7xl tracking-tight mb-4">Not Found</h1>
      <p className="font-body text-brand-midgrey mb-10 max-w-xs">
        This page doesn't exist. But the drop does.
      </p>
      <Link to="/">
        <Button variant="primary">Back to Home</Button>
      </Link>
    </motion.div>
  )
}
