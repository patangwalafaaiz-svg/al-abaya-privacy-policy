import { Mail } from 'lucide-react';
import { POLICY_META } from '../data/privacyPolicyData';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  scrollProgress: number;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'introduction', label: 'Overview' },
  { id: 'customer-app-information', label: 'Customer App' },
  { id: 'seller-app-information', label: 'Seller App' },
  { id: 'account-deletion', label: 'Account Deletion' },
  { id: 'contact-us', label: 'Contact' },
];

export function Header({ scrollProgress, onNavigate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#111111]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
        {/* Zone 1: Brand logo and wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            window.history.replaceState(null, '', '#top');
          }}
          className="inline-flex items-center gap-3 font-serif text-xl font-semibold tracking-[0.18em] text-[#FFFFFF] transition-colors hover:text-[#E5CD94] whitespace-nowrap shrink-0 sm:text-2xl"
        >
          <BrandLogo size="sm" />
          <span>{POLICY_META.brandName}</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary sections"
          className="hidden items-center gap-6 md:flex lg:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.id);
              }}
              className="text-sm font-medium text-[#F8F5EF]/75 transition-colors duration-150 hover:text-[#E5CD94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111] whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          <a
            href={`mailto:${POLICY_META.supportEmail}`}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#C6A15B]/60 bg-[#1A1A1A] px-4 py-2 text-xs font-medium tracking-wide text-[#E5CD94] transition-colors duration-150 hover:border-[#E5CD94] hover:bg-[#C6A15B] hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111] whitespace-nowrap shrink-0"
          >
            <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Email Support</span>
          </a>
        </div>
      </div>

      {/* Subtle reading progress hairline */}
      <div
        aria-hidden="true"
        className="h-[1px] w-full bg-transparent"
      >
        <div
          className="h-full bg-gradient-to-r from-[#C6A15B] to-[#E5CD94] transition-[width] duration-75"
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress))}%` }}
        />
      </div>
    </header>
  );
}
