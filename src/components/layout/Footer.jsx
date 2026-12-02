import { ExternalLink } from 'lucide-react'
import { LEGAL_LINKS } from '../../data/sanctumData'
import { useStore } from '../../context/useStore'
import { Container } from '../ui'

/**
 * Shared footer preserving the DeepCytes logo, legal links, and copyright.
 */
export function Footer() {
  const { navigate } = useStore()

  return (
    <footer className="mt-auto border-t border-dc-border bg-[#020305] py-10 text-sm">
      <Container className="flex flex-col items-center justify-between gap-8 md:flex-row">
        {/* Brand Logo */}
        <div className="flex flex-col items-center gap-2 md:items-start">
          <button
            type="button"
            onClick={() => navigate('/')}
            aria-label="Go to Sanctum Suite homepage"
            className="cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dc-cyan-bright"
          >
            <img
              src="/images/dclogoUK.png"
              alt="DeepCytes Cyber Labs UK | India | EU | UAE"
              className="h-11 w-auto object-contain"
            />
          </button>
          <p className="font-mono text-[11px] tracking-wider text-dc-text-subtle uppercase">
            Sanctum Suite · Mobile Defense Ecosystem
          </p>
        </div>

        {/* Navigation & Legal Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium tracking-wider text-dc-text-muted uppercase">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="cursor-pointer transition-colors hover:text-dc-cyan-bright"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => navigate('/why-sanctum')}
            className="cursor-pointer transition-colors hover:text-dc-cyan-bright"
          >
            Why Sanctum
          </button>
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="cursor-pointer transition-colors hover:text-dc-cyan-bright"
          >
            Our Products
          </button>
          <button
            type="button"
            onClick={() => navigate('/guardient')}
            className="cursor-pointer transition-colors hover:text-dc-cyan-bright"
          >
            Guardient
          </button>
          <a
            href={LEGAL_LINKS.privacy}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded transition-colors hover:text-dc-cyan-bright focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dc-cyan-bright"
          >
            <span>Privacy Policy</span>
            <ExternalLink className="h-3 w-3 opacity-60" />
          </a>
          <a
            href={LEGAL_LINKS.terms}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded transition-colors hover:text-dc-cyan-bright focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dc-cyan-bright"
          >
            <span>Terms of Service</span>
            <ExternalLink className="h-3 w-3 opacity-60" />
          </a>
        </div>

        {/* Corporate URL & Copyright */}
        <div className="text-center md:text-right">
          <a
            href={LEGAL_LINKS.corporate}
            target="_blank"
            rel="noreferrer"
            className="rounded font-semibold text-white transition-colors hover:text-dc-cyan-bright focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dc-cyan-bright"
          >
            www.deepcytes.io
          </a>
          <p className="mt-1 text-xs text-dc-text-subtle">
            © 2026 DeepCytes. All Rights Reserved.
          </p>
        </div>
      </Container>
    </footer>
  )
}
