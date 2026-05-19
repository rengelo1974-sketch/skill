export function Badge({ children, variant = 'default' }) {
  const variants = {
    default: 'bg-brand-grey text-brand-charcoal',
    black: 'bg-brand-black text-brand-white',
    outline: 'border border-brand-black text-brand-black',
    sold: 'bg-brand-midgrey text-brand-white',
  }

  return (
    <span className={`inline-block px-2.5 py-1 text-[9px] font-display font-500 tracking-widest uppercase ${variants[variant]}`}>
      {children}
    </span>
  )
}
