'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Mail, Menu, Phone, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';

import { Logo } from '@/components/layout/logo';
import { MobileNav } from '@/components/layout/mobile-nav';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { mainNav } from '@/constants/navigation';
import { siteConfig } from '@/constants/site';
import { useScrollPosition } from '@/hooks';
import { cn } from '@/lib/utils';

/**
 * Sticky site header.
 *
 * Desktop: inline links with a hover/focus mega menu for grouped sections.
 * Mobile: hamburger opening the off-canvas `MobileNav`.
 *
 * The mega menu is keyboard operable — the trigger is a real button with
 * `aria-expanded`, Escape closes it, and blurring outside the group dismisses it.
 */
export function Navbar() {
  const pathname = usePathname();
  const { scrolled } = useScrollPosition(16);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close every overlay on navigation.
  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  // Small delay before closing so the pointer can travel into the panel.
  const scheduleClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 140);
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }, []);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {/* Skip link — first tab stop on every page. */}
      <a
        href="#main-content"
        className={cn(
          'sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70]',
          'focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-semibold',
          'focus:text-primary-foreground focus:shadow-[var(--shadow-lift)]',
        )}
      >
        Skip to main content
      </a>

      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-all duration-300 ease-[var(--ease-out-soft)]',
          scrolled
            ? 'border-b border-border glass shadow-[var(--shadow-soft)]'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        {/* Utility bar — contact details, hidden once the user scrolls. */}
        <div
          className={cn(
            'hidden overflow-hidden border-b border-border/60 bg-brand-900 text-white/85 transition-all duration-300 lg:block',
            scrolled ? 'max-h-0 opacity-0' : 'max-h-12 opacity-100',
          )}
        >
          <Container className="flex h-10 items-center justify-between text-xs">
            <p className="flex items-center gap-2 font-medium">
              <Sparkles className="size-3.5 text-gold-300" aria-hidden="true" />
              Start with 3 free trial classes — no card required.
            </p>

            <div className="flex items-center gap-6">
              <a
                href={`tel:${siteConfig.contact.phoneHref}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-300"
              >
                <Phone className="size-3.5" aria-hidden="true" />
                {siteConfig.contact.phone}
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-300"
              >
                <Mail className="size-3.5" aria-hidden="true" />
                {siteConfig.contact.email}
              </a>
            </div>
          </Container>
        </div>

        <Container>
          <div
            className={cn(
              'flex items-center justify-between gap-4 transition-all duration-300',
              scrolled ? 'h-16' : 'h-20',
            )}
          >
            <Logo />

            {/* ------------------------------ Desktop nav ----------------------------- */}
            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {mainNav.map((item) => {
                  const active = isActive(item.href);

                  if (!item.children) {
                    return (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          aria-current={active ? 'page' : undefined}
                          className={cn(
                            'relative rounded-full px-4 py-2 text-sm font-semibold transition-colors',
                            active ? 'text-primary' : 'text-foreground hover:text-primary',
                          )}
                        >
                          {item.label}
                          {active ? (
                            <motion.span
                              layoutId="nav-underline"
                              className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-primary"
                              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                            />
                          ) : null}
                        </Link>
                      </li>
                    );
                  }

                  const menuOpen = openMenu === item.label;

                  return (
                    <li
                      key={item.label}
                      className="relative"
                      onMouseEnter={() => {
                        cancelClose();
                        setOpenMenu(item.label);
                      }}
                      onMouseLeave={scheduleClose}
                      onFocus={() => setOpenMenu(item.label)}
                      onBlur={(event) => {
                        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                          setOpenMenu(null);
                        }
                      }}
                    >
                      <button
                        type="button"
                        aria-expanded={menuOpen}
                        aria-haspopup="true"
                        onClick={() => setOpenMenu(menuOpen ? null : item.label)}
                        className={cn(
                          'inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold transition-colors',
                          active || menuOpen
                            ? 'text-primary'
                            : 'text-foreground hover:text-primary',
                        )}
                      >
                        {item.label}
                        <ChevronDown
                          className={cn(
                            'size-4 transition-transform duration-300',
                            menuOpen && 'rotate-180',
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence>
                        {menuOpen ? (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 6, scale: 0.98 }}
                            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                            className={cn(
                              'absolute left-1/2 top-full z-50 w-[34rem] -translate-x-1/2 pt-3',
                            )}
                          >
                            <div className="overflow-hidden rounded-3xl border border-border bg-card p-2 shadow-[var(--shadow-lift)]">
                              <ul className="grid grid-cols-2 gap-1">
                                {item.children.map((child) => (
                                  <li key={child.href}>
                                    <Link
                                      href={child.href}
                                      className="group/mega flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-muted"
                                    >
                                      {child.icon ? (
                                        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary transition-transform duration-300 group-hover/mega:scale-110">
                                          <child.icon className="size-4.5" aria-hidden="true" />
                                        </span>
                                      ) : null}
                                      <span className="flex flex-col gap-0.5">
                                        <span className="text-sm font-semibold text-foreground transition-colors group-hover/mega:text-primary">
                                          {child.label}
                                        </span>
                                        {child.description ? (
                                          <span className="text-xs leading-relaxed text-muted-foreground">
                                            {child.description}
                                          </span>
                                        ) : null}
                                      </span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>

                              <div className="mt-2 flex items-center justify-between gap-3 rounded-2xl bg-primary-soft px-4 py-3">
                                <p className="text-xs font-medium text-primary">
                                  Not sure where to start? Book a free assessment.
                                </p>
                                <ButtonLink href="/free-trial" size="sm">
                                  Free Trial
                                </ButtonLink>
                              </div>
                            </div>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* ------------------------------- Actions -------------------------------- */}
            <div className="flex items-center gap-2 sm:gap-3">
              <ThemeToggle />

              {/* Wrapper handles the breakpoint: `hidden` on the button itself
                  would collide with the variant's own `inline-flex`. */}
              <span className="hidden sm:block">
                <ButtonLink href="/free-trial" size="sm">
                  {siteConfig.cta.primary.label}
                </ButtonLink>
              </span>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
                className="grid size-10 place-items-center rounded-full border border-border bg-card text-foreground transition-colors hover:border-primary/45 hover:text-primary lg:hidden"
              >
                <Menu className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} pathname={pathname} />
    </>
  );
}
