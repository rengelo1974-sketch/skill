import { motion } from 'framer-motion'

export function Button({ children, variant = 'primary', size = 'md', onClick, disabled, className = '', ...props }) {
  const base = 'inline-flex items-center justify-center font-display font-medium tracking-widest uppercase transition-all duration-300 active:scale-[0.97] disabled:opacity-40 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-brand-black text-brand-white hover:bg-brand-darkgrey',
    outline: 'border border-brand-black text-brand-black hover:bg-brand-black hover:text-brand-white',
    ghost: 'text-brand-black hover:opacity-50',
    white: 'bg-brand-white text-brand-black hover:bg-brand-grey',
  }

  const sizes = {
    sm: 'px-5 py-2.5 text-[10px]',
    md: 'px-8 py-3.5 text-xs',
    lg: 'px-10 py-4 text-xs',
  }

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}
