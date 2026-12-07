import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PolicySectionCard } from './components/PolicySectionCard';
import {
  DesktopTableOfContents,
  MobileTableOfContents,
} from './components/TableOfContents';
import { POLICY_META, POLICY_SECTIONS } from './data/privacyPolicyData';

export default function App() {
  const [activeId, setActiveId] = useState<string>(POLICY_SECTIONS[0].id);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const navigateToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    setActiveId(sectionId);
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${sectionId}`);
  }, []);

  // Support direct URL hash loading (e.g., /#account-deletion)
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash && POLICY_SECTIONS.some((section) => section.id === hash)) {
      setActiveId(hash);
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
      }, 60);
    }
  }, []);

  // Scroll-spy for active "On This Page" section + thin top progress indicator
  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress((scrollTop / docHeight) * 100);
    };

    updateScrollProgress();
    window.addEventListener('scroll', updateScrollProgress, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-18% 0px -68% 0px',
        threshold: 0,
      }
    );

    POLICY_SECTIONS.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', updateScrollProgress);
      observer.disconnect();
    };
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#111111] text-[#F8F5EF]">
      <Header
        scrollProgress={scrollProgress}
        onNavigate={navigateToSection}
      />

      <main className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:pb-28 lg:pt-20">
        {/* Document Masthead */}
        <div className="border-b border-white/10 pb-10 sm:pb-12">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.14em] text-[#C6A15B] uppercase">
            <span>Legal Documentation</span>
            <span aria-hidden="true" className="text-[#F8F5EF]/30">
              ·
            </span>
            <span className="text-[#F8F5EF]/75 normal-case tracking-normal">
              {POLICY_META.scopeLabel}
            </span>
            <span aria-hidden="true" className="text-[#F8F5EF]/30">
              ·
            </span>
            <span className="text-[#F8F5EF]/75 normal-case tracking-normal">
              Last Updated: {POLICY_META.lastUpdated}
            </span>
          </div>

          <h1
            style={{ textWrap: 'balance' }}
            className="mt-4 max-w-2xl font-serif text-4xl font-semibold tracking-tight text-[#FFFFFF] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
          >
            {POLICY_META.title}
          </h1>

          <p className="mt-5 max-w-[68ch] text-base leading-[1.75] text-[#F8F5EF]/80 sm:text-[17px]">
            {POLICY_META.intro}
          </p>

          {/* Two-App Scope Overview */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <a
              href="#customer-app-information"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('customer-app-information');
              }}
              className="group rounded-sm border border-[#C6A15B]/20 bg-[#1A1A1A] p-5 transition-colors duration-150 hover:border-[#C6A15B]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B]"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C6A15B]">
                Application 01
              </p>
              <h2 className="mt-1.5 font-serif text-xl font-semibold text-[#FFFFFF] transition-colors group-hover:text-[#E5CD94]">
                AL ABAYA Customer App
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#F8F5EF]/70">
                Covers shopper accounts, saved delivery addresses, cart and order history, payment status records, and customer support.
              </p>
            </a>

            <a
              href="#seller-app-information"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('seller-app-information');
              }}
              className="group rounded-sm border border-[#C6A15B]/20 bg-[#1A1A1A] p-5 transition-colors duration-150 hover:border-[#C6A15B]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B]"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C6A15B]">
                Application 02
              </p>
              <h2 className="mt-1.5 font-serif text-xl font-semibold text-[#FFFFFF] transition-colors group-hover:text-[#E5CD94]">
                AL ABAYA Seller App
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#F8F5EF]/70">
                Covers boutique and merchant profiles, product listings, order fulfillment workflows, platform commissions, and seller payouts.
              </p>
            </a>
          </div>
        </div>

        {/* Two-Column Editorial Documentation Layout */}
        <div className="pt-10 sm:pt-12 lg:flex lg:items-start lg:gap-14">
          <DesktopTableOfContents
            sections={POLICY_SECTIONS}
            activeId={activeId}
            onSelectSection={navigateToSection}
          />

          <div className="min-w-0 flex-1">
            <MobileTableOfContents
              sections={POLICY_SECTIONS}
              activeId={activeId}
              onSelectSection={navigateToSection}
            />

            <article className="space-y-10 sm:space-y-12">
              {POLICY_SECTIONS.map((section, index) => (
                <PolicySectionCard
                  key={section.id}
                  section={section}
                  isFirst={index === 0}
                />
              ))}
            </article>
          </div>
        </div>
      </main>

      <Footer onNavigate={navigateToSection} />
    </div>
  );
}
