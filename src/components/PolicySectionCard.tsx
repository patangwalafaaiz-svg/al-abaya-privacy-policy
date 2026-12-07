import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { POLICY_META, type PolicySection } from '../data/privacyPolicyData';

interface PolicySectionCardProps {
  section: PolicySection;
  isFirst?: boolean;
}

export function PolicySectionCard({ section, isFirst }: PolicySectionCardProps) {
  const [copied, setCopied] = useState(false);
  const isContactSection = section.id === 'contact-us';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(POLICY_META.supportEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts; mailto link remains directly clickable
    }
  };

  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-heading`}
      className={`scroll-mt-24 ${
        isFirst ? 'pt-0' : 'border-t border-white/10 pt-10 sm:pt-12'
      }`}
    >
      <div className="mb-4 flex items-baseline gap-3">
        <span className="font-sans text-xs font-semibold tracking-[0.16em] text-[#C6A15B] tabular-nums">
          {section.number}
        </span>
        <h2
          id={`${section.id}-heading`}
          className="font-serif text-2xl font-semibold tracking-tight text-[#FFFFFF] sm:text-3xl"
        >
          {section.title}
        </h2>
      </div>

      <div className="max-w-[68ch] space-y-4 text-[15.5px] leading-[1.75] text-[#F8F5EF]/85 sm:text-base">
        {section.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}

        {section.bullets && section.bullets.length > 0 && (
          <ul className="mt-4 space-y-3 pt-1">
            {section.bullets.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3.5">
                <span
                  aria-hidden="true"
                  className="mt-[0.65rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-[#C6A15B]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {section.subsections && section.subsections.length > 0 && (
          <div className="mt-6 space-y-6">
            {section.subsections.map((sub, subIdx) => (
              <div
                key={subIdx}
                className="rounded-sm border border-white/10 bg-[#1A1A1A] p-5 sm:p-6"
              >
                <h3 className="mb-2.5 font-serif text-xl font-semibold text-[#E5CD94]">
                  {sub.title}
                </h3>
                <div className="space-y-3 text-sm leading-relaxed text-[#F8F5EF]/85 sm:text-[15px]">
                  {sub.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                  {sub.bullets && (
                    <ul className="space-y-2 pt-1">
                      {sub.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-[#C6A15B]"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {isContactSection && (
          <div className="mt-6 rounded-sm border border-[#C6A15B]/30 bg-[#1A1A1A] p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C6A15B]">
              Official Privacy &amp; Support Desk
            </p>
            <p className="mt-2 font-serif text-2xl font-semibold text-[#FFFFFF]">
              AL ABAYA Support
            </p>
            <p className="mt-1 text-sm text-[#F8F5EF]/75">
              For Customer App, Seller App, or account deletion inquiries, contact us directly:
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${POLICY_META.supportEmail}`}
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-sm bg-[#C6A15B] px-5 py-2.5 text-sm font-semibold text-[#111111] transition-colors duration-150 hover:bg-[#E5CD94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5CD94] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1A1A] whitespace-nowrap"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{POLICY_META.supportEmail}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-white/15 bg-[#111111] px-4 py-2.5 text-sm font-medium text-[#F8F5EF] transition-colors duration-150 hover:border-[#C6A15B]/60 hover:text-[#E5CD94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B] whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#E5CD94]" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
