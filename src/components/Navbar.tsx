import { useState } from 'react';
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
import { motion, useReducedMotion } from 'motion/react';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'industries', label: 'Industries', href: '#industries' },
  { id: 'timeline', label: 'Timeline', href: '#timeline' },
  { id: 'directory', label: 'Directory', href: '#directory' },
  { id: 'ecosystem', label: 'Ecosystem', href: '#ecosystem' },
];

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--color-border)] bg-[var(--color-background-default)]/92 backdrop-blur-md">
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
            <HStack gap={6} vAlign="center" className="hidden md:flex">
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
                          shouldReduceMotion ? { duration: 0 } : { duration: 0.2, ease: [0.16, 1, 0.3, 1] }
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
    </header>
  );
}
