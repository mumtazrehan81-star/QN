'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Mail, Phone, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import { Logo } from '@/components/layout/logo';
import { ButtonLink } from '@/components/ui/button';
import { mainNav } from '@/constants/navigation';
import { siteConfig, whatsappLink } from '@/constants/site';
import { useLockBodyScroll } from '@/hooks';
import { cn } from '@/lib/utils';

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
}

/**
 * Off-canvas navigation for small screens.
 *
 * Keyboard support: Escape closes, focus is moved into the panel on open and
 * trapped inside it, and the rest of the page is inert to screen readers while
 * the drawer is showing.
 */
export function MobileNav({ open, onClose, pathname }: MobileNavProps) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useLockBodyScroll(open);

  // Move focus into the panel and keep it there while open.
  useEffect(() => {
    if (!open) return;

    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            key="scrim"
            className="fixed inset-0 z-50 bg-brand-950/55 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            key="panel"
            ref={panelRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className={cn(
              'fixed inset-y-0 right-0 z-50 flex w-[min(22rem,88vw)] flex-col',
              'border-l border-border bg-card shadow-[var(--shadow-lift)] lg:hidden',
            )}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <Logo />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="grid size-10 place-items-center rounded-full border border-border text-foreground transition-colors hover:border-primary/45 hover:text-primary"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-4">
              <ul className="flex flex-col gap-1">
                {mainNav.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== '/' && pathname.startsWith(item.href));
                  const isOpen = expanded === item.label;

                  return (
                    <li key={item.label}>
                      {item.children ? (
                        <>
                          <button
                            type="button"
                            onClick={() => setExpanded(isOpen ? null : item.label)}
                            aria-expanded={isOpen}
                            aria-controls={`mobile-submenu-${item.label}`}
                            className={cn(
                              'flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left',
                              'font-display text-base font-semibold transition-colors',
                              isActive ? 'bg-primary-soft text-primary' : 'hover:bg-muted',
                            )}
                          >
                            {item.label}
                            <ChevronDown
                              className={cn(
                                'size-4 transition-transform duration-300',
                                isOpen && 'rotate-180',
                              )}
                              aria-hidden="true"
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen ? (
                              <motion.ul
                                id={`mobile-submenu-${item.label}`}
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden pl-3"
                              >
                                {item.children.map((child) => (
                                  <li key={child.href}>
                                    <Link
                                      href={child.href}
                                      onClick={onClose}
                                      className={cn(
                                        'flex items-start gap-3 rounded-xl px-4 py-2.5 text-sm transition-colors',
                                        pathname === child.href
                                          ? 'text-primary'
                                          : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                                      )}
                                    >
                                      {child.icon ? (
                                        <child.icon
                                          className="mt-0.5 size-4 shrink-0 text-primary"
                                          aria-hidden="true"
                                        />
                                      ) : null}
                                      <span className="font-medium">{child.label}</span>
                                    </Link>
                                  </li>
                                ))}
                              </motion.ul>
                            ) : null}
                          </AnimatePresence>
                        </>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={onClose}
                          aria-current={pathname === item.href ? 'page' : undefined}
                          className={cn(
                            'block rounded-2xl px-4 py-3 font-display text-base font-semibold transition-colors',
                            isActive ? 'bg-primary-soft text-primary' : 'hover:bg-muted',
                          )}
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="space-y-3 border-t border-border px-5 py-5">
              <ButtonLink href="/free-trial" fullWidth onClick={onClose}>
                {siteConfig.cta.primary.label}
              </ButtonLink>
              <ButtonLink href={whatsappLink} variant="outline" fullWidth external>
                Chat on WhatsApp
              </ButtonLink>

              <div className="flex flex-col gap-2 pt-2 text-sm text-muted-foreground">
                <a
                  href={`tel:${siteConfig.contact.phoneHref}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-primary"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  {siteConfig.contact.phone}
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-2 break-all transition-colors hover:text-primary"
                >
                  <Mail className="size-4 shrink-0" aria-hidden="true" />
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
