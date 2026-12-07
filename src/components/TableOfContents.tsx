import { useState } from 'react';
import { ChevronDown, List } from 'lucide-react';
import type { PolicySection } from '../data/privacyPolicyData';

interface TableOfContentsProps {
  sections: PolicySection[];
  activeId: string;
  onSelectSection: (id: string) => void;
}

export function DesktopTableOfContents({
  sections,
  activeId,
  onSelectSection,
}: TableOfContentsProps) {
  return (
    <aside
      aria-label="On This Page"
      className="hidden lg:block lg:w-72 lg:shrink-0"
    >
      <div className="sticky top-24 max-h-[calc(100vh-7.5rem)] overflow-y-auto pr-2">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A15B]">
          On This Page
        </p>

        <nav className="border-t border-white/10 pt-3">
          <ul className="space-y-1">
            {sections.map((section) => {
              const isActive = activeId === section.id;
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectSection(section.id);
                    }}
                    aria-current={isActive ? 'location' : undefined}
                    className={`group flex items-baseline gap-3 rounded-sm px-3 py-2 text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] ${
                      isActive
                        ? 'bg-[#1A1A1A] font-medium text-[#E5CD94]'
                        : 'text-[#F8F5EF]/65 hover:bg-[#1A1A1A]/60 hover:text-[#F8F5EF]'
                    }`}
                  >
                    <span
                      className={`shrink-0 font-sans text-xs tabular-nums transition-colors ${
                        isActive
                          ? 'text-[#C6A15B]'
                          : 'text-[#F8F5EF]/40 group-hover:text-[#C6A15B]/80'
                      }`}
                    >
                      {section.number}
                    </span>
                    <span className="leading-snug">{section.title}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
}

export function MobileTableOfContents({
  sections,
  activeId,
  onSelectSection,
}: TableOfContentsProps) {
  const [isOpen, setIsOpen] = useState(false);

  const activeSection =
    sections.find((s) => s.id === activeId) ?? sections[0];

  const handleSelect = (id: string) => {
    setIsOpen(false);
    onSelectSection(id);
  };

  return (
    <div className="mb-10 lg:hidden">
      <div className="rounded-sm border border-[#C6A15B]/25 bg-[#1A1A1A]">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-toc-list"
          className="flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-white/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B]"
        >
          <span className="flex min-w-0 items-center gap-3">
            <List
              className="h-4 w-4 shrink-0 text-[#C6A15B]"
              aria-hidden="true"
            />
            <span className="flex min-w-0 flex-col">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C6A15B]">
                On This Page
              </span>
              <span className="truncate text-sm font-medium text-[#F8F5EF]">
                {activeSection.number}. {activeSection.title}
              </span>
            </span>
          </span>

          <ChevronDown
            className={`h-4 w-4 shrink-0 text-[#C6A15B] transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {isOpen && (
          <nav
            id="mobile-toc-list"
            aria-label="Policy sections"
            className="border-t border-white/10 px-2 py-2"
          >
            <ul className="max-h-[60vh] space-y-0.5 overflow-y-auto">
              {sections.map((section) => {
                const isActive = activeId === section.id;
                return (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelect(section.id);
                      }}
                      className={`flex min-h-[44px] items-center gap-3 rounded-sm px-3 py-2 text-sm transition-colors ${
                        isActive
                          ? 'bg-[#111111] font-medium text-[#E5CD94]'
                          : 'text-[#F8F5EF]/75 hover:bg-[#111111]/60 hover:text-[#FFFFFF]'
                      }`}
                    >
                      <span className="w-6 shrink-0 text-xs tabular-nums text-[#C6A15B]">
                        {section.number}
                      </span>
                      <span>{section.title}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    </div>
  );
}
