import { ArrowUp, Mail } from 'lucide-react';
import { POLICY_META } from '../data/privacyPolicyData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (id: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#C6A15B]/20 bg-[#1A1A1A]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand Summary */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3.5">
              <BrandLogo size="md" />
              <p className="font-serif text-2xl font-semibold tracking-[0.18em] text-[#FFFFFF]">
                {POLICY_META.brandName}
              </p>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F8F5EF]/70">
              Luxury abaya and modest fashion marketplace supporting the AL ABAYA Customer App and AL ABAYA Seller App.
            </p>
          </div>

          {/* Quick Policy Links */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C6A15B]">
              Key Sections
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F5EF]/75">
              <li>
                <a
                  href="#customer-app-information"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('customer-app-information');
                  }}
                  className="transition-colors hover:text-[#E5CD94]"
                >
                  Customer App Information
                </a>
              </li>
              <li>
                <a
                  href="#seller-app-information"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('seller-app-information');
                  }}
                  className="transition-colors hover:text-[#E5CD94]"
                >
                  Seller App Information
                </a>
              </li>
              <li>
                <a
                  href="#orders-and-transaction-information"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('orders-and-transaction-information');
                  }}
                  className="transition-colors hover:text-[#E5CD94]"
                >
                  Orders &amp; Transactions
                </a>
              </li>
              <li>
                <a
                  href="#account-deletion"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('account-deletion');
                  }}
                  className="transition-colors hover:text-[#E5CD94]"
                >
                  Account Deletion
                </a>
              </li>
            </ul>
          </div>

          {/* Support Details */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C6A15B]">
              Support &amp; Privacy Inquiries
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#F8F5EF]/70">
              For privacy questions, data access requests, or account deletion support:
            </p>
            <a
              href={`mailto:${POLICY_META.supportEmail}`}
              className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#E5CD94] transition-colors hover:text-[#FFFFFF]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#C6A15B]" aria-hidden="true" />
              <span>{POLICY_META.supportEmail}</span>
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#F8F5EF]/55 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {POLICY_META.brandName}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              window.history.replaceState(null, '', '#top');
            }}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#C6A15B] transition-colors hover:text-[#E5CD94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
