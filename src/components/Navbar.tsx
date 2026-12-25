import { useEffect, useState } from 'react';
import { TopNav } from '@astryxdesign/core/TopNav';
import { Button } from '@astryxdesign/core/Button';
import { IconButton } from '@astryxdesign/core/IconButton';
import { Icon } from '@astryxdesign/core/Icon';
import { Drawer, DrawerHeader } from '@astryxdesign/core/Drawer';
import { Layout, LayoutContent } from '@astryxdesign/core/Layout';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { Divider } from '@astryxdesign/core/Divider';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, X } from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'industries', label: 'Industries', href: '#industries' },
  { id: 'gallery', label: '3D Gallery', href: '#gallery' },
  { id: 'timeline', label: 'Timeline', href: '#timeline' },
  { id: 'directory', label: 'Directory', href: '#directory' },
  { id: 'ecosystem', label: 'Ecosystem', href: '#ecosystem' },
];

const SECTION_LABELS: Record<string, string> = {
  hero: 'Overview',
  about: 'About Group',
  overview: 'Group Snapshot',
  industries: 'Verticals',
  gallery: '3D Gallery',
  showcase: 'Corridor',
  timeline: 'Timeline',
  'focus-verticals': 'Hospitals & Edu',
  faq: 'FAQ',
  directory: '54 Companies',
  ecosystem: 'Ecosystem',
  values: 'Values',
  innovation: 'Innovation',
  contact: 'Enquiry',
};

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isIsland, setIsIsland] = useState(false);
  const [islandExpanded, setIslandExpanded] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      const enteredIsland = y > 96;
      setIsIsland(enteredIsland);
      if (!enteredIsland) {
        setIslandExpanded(false);
      }
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      setScrollPercent(Math.min(Math.max(y / maxScroll, 0), 1));
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIslandExpanded(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    setIslandExpanded(false);
    onNavigate(sectionId);
  };

  const activeLabel = SECTION_LABELS[activeSection] ?? 'Overview';

  return (
    <>
      {/* Full-width Editorial Header at Top of Page */}
      <header
        data-testid="editorial-header"
        data-island-active={isIsland ? 'true' : 'false'}
        className={`sticky top-0 z-40 w-full border-b border-[var(--color-border)] bg-[var(--color-background-default)]/96 transition-all duration-300 ${
          isIsland ? 'pointer-events-none -translate-y-full opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <TopNav
            label="Primary navigation"
            heading={
              <a
                href="#hero"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('hero');
                }}
                className="font-editorial whitespace-nowrap shrink-0 text-2xl font-semibold tracking-tight text-[var(--color-text-primary)] no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-border-blue)]"
              >
                OSM Group
              </a>
            }
            centerContent={
              <HStack gap={5} vAlign="center" className="hidden md:flex">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.id);
                      }}
                      aria-current={isActive ? 'location' : undefined}
                      className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 no-underline transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-border-blue)] ${
                        isActive
                          ? 'text-[var(--color-text-primary)]'
                          : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                      }`}
                    >
                      {item.label}
                      {isActive ? (
                        <motion.span
                          layoutId={shouldReduceMotion ? undefined : 'nav-active-underline'}
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
                          }
                          className="absolute inset-x-0 bottom-0 h-0.5 bg-[var(--color-text-primary)]"
                          aria-hidden="true"
                        />
                      ) : null}
                    </a>
                  );
                })}
              </HStack>
            }
            endContent={
              <HStack gap={2} vAlign="center" className="shrink-0">
                <div className="hidden sm:block">
                  <Button
                    label="Corporate Enquiry"
                    variant="primary"
                    size="sm"
                    onClick={() => handleLinkClick('contact')}
                  />
                </div>
                <div className="md:hidden">
                  <IconButton
                    label="Open navigation menu"
                    icon={<Icon icon="menu" />}
                    variant="ghost"
                    size="md"
                    onClick={() => setMobileOpen(true)}
                  />
                </div>
              </HStack>
            }
          />
        </div>
      </header>

      {/* iPhone-inspired Dynamic Island Morphing Navigation Pill */}
      <AnimatePresence>
        {isIsland ? (
          <motion.nav
            key="dynamic-island"
            aria-label="Dynamic island navigation"
            data-testid="dynamic-island-nav"
            data-expanded={islandExpanded ? 'true' : 'false'}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -28, scale: 0.72 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -24, scale: 0.78 }}
            transition={
              shouldReduceMotion
                ? { duration: 0.1 }
                : { type: 'spring', stiffness: 420, damping: 32, mass: 0.82 }
            }
            className="fixed top-3 left-1/2 z-50 w-auto max-w-[calc(100vw-24px)] -translate-x-1/2"
          >
            <motion.div
              layout={!shouldReduceMotion}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 430, damping: 34 }
              }
              className={`overflow-hidden border border-white/14 bg-[#0b1120] text-white shadow-[0_18px_50px_rgba(11,17,32,0.34)] ${
                islandExpanded ? 'w-[min(92vw,440px)] rounded-[28px]' : 'rounded-full'
              }`}
            >
              {/* Compact Pill Row */}
              <div className="flex h-12 items-center justify-between gap-3 px-4 sm:gap-5 sm:px-5">
                <a
                  href="#hero"
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('hero');
                  }}
                  className="font-editorial shrink-0 text-lg font-semibold tracking-tight text-white no-underline"
                >
                  OSM
                </a>

                <span aria-hidden="true" className="h-4 w-px bg-white/18" />

                <div className="flex min-w-[96px] flex-1 flex-col items-center justify-center overflow-hidden px-1">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={activeLabel}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      data-testid="dynamic-island-label"
                      className="truncate text-xs font-medium tracking-[0.06em] text-white/92 uppercase"
                    >
                      {activeLabel}
                    </motion.span>
                  </AnimatePresence>
                  <div className="mt-1 h-[2px] w-16 overflow-hidden rounded-full bg-white/16">
                    <div
                      style={{ transform: `scaleX(${scrollPercent.toFixed(4)})` }}
                      className="h-full w-full origin-left bg-white/85"
                    />
                  </div>
                </div>

                <span aria-hidden="true" className="hidden h-4 w-px bg-white/18 sm:block" />

                <button
                  type="button"
                  onClick={() => setIslandExpanded((prev) => !prev)}
                  aria-expanded={islandExpanded}
                  aria-label={islandExpanded ? 'Collapse navigation island' : 'Expand navigation island'}
                  data-testid="dynamic-island-toggle"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {islandExpanded ? <X size={14} /> : <ChevronDown size={14} />}
                </button>
              </div>

              {/* Expanded Command Tray */}
              <AnimatePresence initial={false}>
                {islandExpanded ? (
                  <motion.div
                    key="island-tray"
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="border-t border-white/10 px-4 pt-3 pb-4"
                  >
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                      {NAV_ITEMS.map((item) => {
                        const isActive = activeSection === item.id;
                        return (
                          <a
                            key={item.id}
                            href={item.href}
                            onClick={(e) => {
                              e.preventDefault();
                              handleLinkClick(item.id);
                            }}
                            className={`rounded-xl px-3 py-2 text-center text-xs font-medium no-underline transition-colors ${
                              isActive
                                ? 'bg-white text-[#0b1120]'
                                : 'bg-white/6 text-white/86 hover:bg-white/14 hover:text-white'
                            }`}
                          >
                            {item.label}
                          </a>
                        );
                      })}
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3 border-t border-white/10 pt-3">
                      <span className="font-tabular-mono text-[11px] text-white/55">
                        {Math.round(scrollPercent * 100)}% Explored
                      </span>
                      <button
                        type="button"
                        onClick={() => handleLinkClick('contact')}
                        className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#0b1120] transition-opacity hover:opacity-90"
                      >
                        Corporate Enquiry
                      </button>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </motion.div>
          </motion.nav>
        ) : null}
      </AnimatePresence>

      {/* Mobile Drawer (from top-of-page header) */}
      <Drawer
        isOpen={mobileOpen}
        onOpenChange={setMobileOpen}
        label="Mobile navigation"
        side="end"
        width={320}
      >
        <Layout
          header={<DrawerHeader title="OSM Group" onOpenChange={setMobileOpen} />}
          content={
            <LayoutContent>
              <VStack gap={3}>
                <Text type="supporting">Corporate Navigation</Text>
                <Divider />
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.id);
                      }}
                      className={`flex items-center justify-between rounded-md px-3 py-2.5 text-base font-medium no-underline transition-colors ${
                        isActive
                          ? 'bg-[var(--color-background-muted)] text-[var(--color-text-primary)]'
                          : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-background-muted)] hover:text-[var(--color-text-primary)]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <Icon icon="chevronRight" size="sm" />
                    </a>
                  );
                })}
                <Divider />
                <Button
                  label="Corporate Enquiry"
                  variant="primary"
                  width="100%"
                  onClick={() => handleLinkClick('contact')}
                />
              </VStack>
            </LayoutContent>
          }
        />
      </Drawer>
    </>
  );
}
