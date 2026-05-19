import { Link } from 'react-router-dom'
import { Marquee } from '@/components/ui/Marquee'

export default function Footer() {
  return (
    <footer className="bg-brand-black text-brand-white">
      <Marquee
        text="ARSS GARMENTS — DROP 01 — LIMITED EDITION"
        speed={35}
        className="py-3.5 border-b border-white/10 text-white/40"
      />

      <div className="max-w-screen-xl mx-auto px-5 md:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <p className="font-display font-700 text-2xl tracking-widest uppercase mb-3">ArSs</p>
            <p className="font-display text-[10px] tracking-ultrawide uppercase text-white/40 mb-1">★★★</p>
            <p className="font-display text-[10px] tracking-widest uppercase text-white/40">Garments</p>
          </div>

          <div>
            <p className="font-display text-[10px] tracking-ultrawide uppercase text-white/40 mb-5">Navigate</p>
            <ul className="space-y-3">
              {['Shop', 'About', 'Drop 01'].map(item => (
                <li key={item}>
                  <Link
                    to={item === 'Shop' ? '/shop' : item === 'About' ? '/about' : '/shop'}
                    className="font-display text-xs tracking-wide text-white/60 hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-[10px] tracking-ultrawide uppercase text-white/40 mb-5">Info</p>
            <ul className="space-y-3">
              {['Sizing Guide', 'Shipping & Returns', 'Contact', 'Stockists'].map(item => (
                <li key={item}>
                  <a href="#" className="font-display text-xs tracking-wide text-white/60 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display text-[10px] tracking-ultrawide uppercase text-white/40 mb-5">Follow</p>
            <ul className="space-y-3">
              {['Instagram', 'TikTok', 'Newsletter'].map(item => (
                <li key={item}>
                  <a href="#" className="font-display text-xs tracking-wide text-white/60 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="font-display text-[10px] tracking-wide text-white/30">
            © {new Date().getFullYear()} ARSS Garments. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms'].map(item => (
              <a key={item} href="#" className="font-display text-[10px] tracking-wide text-white/30 hover:text-white/60 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
