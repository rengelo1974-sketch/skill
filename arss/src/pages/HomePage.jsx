import { motion } from 'framer-motion'
import Hero from '@/components/home/Hero'
import BrandStatement from '@/components/home/BrandStatement'
import FeaturedDrop from '@/components/home/FeaturedDrop'
import ProductStrip from '@/components/home/ProductStrip'
import Newsletter from '@/components/home/Newsletter'

const pageVariants = {
  initial: { opacity: 0 },
  enter: { opacity: 1, transition: { duration: 0.5 } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
}

export default function HomePage() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="enter" exit="exit">
      <Hero />
      <BrandStatement />
      <FeaturedDrop />
      <ProductStrip />
      <Newsletter />
    </motion.div>
  )
}
