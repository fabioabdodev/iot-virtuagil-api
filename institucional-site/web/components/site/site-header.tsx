'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  BookOpen,
  Bot,
  Boxes,
  CreditCard,
  LogIn,
  Menu,
  MessageCircleMore,
  Monitor,
  PhoneCall,
  UsersRound,
  X,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { jadeWhatsappUrl } from '@/lib/jade-contact';

type SiteHeaderProps = {
  monitorUrl: string;
  assistantUrl: string;
  whatsappUrl: string;
};

function navLinkClass(isActive: boolean) {
  return isActive
    ? 'desktop-menu-link desktop-menu-current'
    : 'desktop-menu-link';
}

function matches(pathname: string, path: string) {
  return pathname === path || pathname.startsWith(`${path}/`);
}

export function SiteHeader({
  monitorUrl,
  assistantUrl,
  whatsappUrl,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const jadeUrl = jadeWhatsappUrl(whatsappUrl);
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    mobileMenuRef.current?.removeAttribute('open');
  }, [pathname]);

  const closeMobileMenu = () => mobileMenuRef.current?.removeAttribute('open');

  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      const menu = mobileMenuRef.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) {
        menu.open = false;
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      const menu = mobileMenuRef.current;
      if (event.key === 'Escape' && menu?.open) {
        menu.open = false;
        menu.querySelector('summary')?.focus();
      }
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  const mobileLinks = [
    { href: '/solucoes', label: 'Soluções', icon: Boxes },
    { href: '/segmentos', label: 'Para quem é a Jade', icon: UsersRound },
    { href: '/planos', label: 'Planos', icon: CreditCard },
    { href: '/guias', label: 'Guias gratuitos', icon: BookOpen },
    { href: '/contato', label: 'Contato', icon: PhoneCall },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#05080d]/82 backdrop-blur-2xl">
      <div className="section-shell grid min-h-[76px] grid-cols-[auto_1fr_auto] items-center gap-4">
        <Link href="/" aria-label="Virtuagil" className="inline-flex items-center">
          <Image
            src="/brand/logomarca.png"
            alt="Virtuagil"
            width={176}
            height={48}
            className="h-auto w-[142px] md:w-[158px]"
            priority
          />
        </Link>

        <nav aria-label="Navegação principal" className="desktop-site-menu hidden items-center justify-center xl:flex">
          <Link
            href="/solucoes"
            className={navLinkClass(matches(pathname, '/solucoes'))} aria-current={matches(pathname, '/solucoes') ? (pathname === '/solucoes' ? 'page' : 'location') : undefined}
          >
            Soluções
          </Link>
          <Link href="/segmentos" className={navLinkClass(matches(pathname, '/segmentos'))} aria-current={matches(pathname, '/segmentos') ? (pathname === '/segmentos' ? 'page' : 'location') : undefined}>
            Para quem é
          </Link>
          <Link
            href="/planos"
            className={navLinkClass(matches(pathname, '/planos'))} aria-current={matches(pathname, '/planos') ? (pathname === '/planos' ? 'page' : 'location') : undefined}
          >
            Planos
          </Link>
          <Link
            href="/guias"
            className={navLinkClass(matches(pathname, '/guias'))} aria-current={matches(pathname, '/guias') ? (pathname === '/guias' ? 'page' : 'location') : undefined}
          >
            Guias
          </Link>
          <Link
            href="/contato"
            className={navLinkClass(matches(pathname, '/contato'))} aria-current={matches(pathname, '/contato') ? (pathname === '/contato' ? 'page' : 'location') : undefined}
          >
            Contato
          </Link>
        </nav>

        <div className="hidden items-center gap-2 xl:flex">
          <Button asChild variant="ghost" size="sm">
            <a href={assistantUrl} target="_blank" rel="noreferrer">
              <LogIn className="h-4 w-4" />
              Área do cliente
            </a>
          </Button>
          <Button asChild size="sm">
            <a href={jadeUrl} target="_blank" rel="noopener noreferrer" aria-label="Falar com a Jade, assistente de IA Virtuagil, pelo WhatsApp">
              <MessageCircleMore className="h-4 w-4" />
              Falar com a Jade
            </a>
          </Button>
        </div>

        <details ref={mobileMenuRef} className="mobile-site-menu relative ml-auto xl:hidden">
          <summary className="mobile-menu-trigger">
            <Menu className="mobile-menu-open-icon h-5 w-5" aria-hidden="true" />
            <X className="mobile-menu-close-icon h-5 w-5" aria-hidden="true" />
            <span className="mobile-menu-open-label">Menu</span>
            <span className="mobile-menu-close-label">Fechar</span>
          </summary>

          <nav aria-label="Navegação móvel" className="mobile-menu-panel">
            <div className="grid gap-1">
              {mobileLinks.map(({ href, label, icon: Icon }) => {
                const active = matches(pathname, href);
                return (
                  <Link key={href} href={href} onClick={closeMobileMenu}
                    className="mobile-menu-link" aria-current={active ? (pathname === href ? 'page' : 'location') : undefined}>
                    <Icon className="h-5 w-5 shrink-0 text-emerald-300" aria-hidden="true" />
                    {label}
                  </Link>
                );
              })}
              <a href={monitorUrl} onClick={closeMobileMenu} target="_blank" rel="noreferrer" className="mobile-menu-link">
                <Monitor className="h-5 w-5 shrink-0 text-sky-300" aria-hidden="true" />
                Área IoT
              </a>
            </div>

            <div className="mt-3 grid gap-2 border-t border-white/10 pt-3">
              <Button asChild className="min-h-11" size="sm">
                <a href={jadeUrl} onClick={closeMobileMenu} target="_blank" rel="noopener noreferrer">
                  <MessageCircleMore className="h-4 w-4" aria-hidden="true" />
                  Falar com a Jade
                </a>
              </Button>
              <Button asChild size="sm" variant="secondary" className="min-h-11">
                <Link href="/contratar-assistente-ia" onClick={closeMobileMenu}>
                  <Bot className="h-4 w-4" aria-hidden="true" />
                  Contratar pelo site
                </Link>
              </Button>
              <Button asChild size="sm" variant="secondary" className="min-h-11">
                <a href={assistantUrl} onClick={closeMobileMenu} target="_blank" rel="noreferrer">
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  Área do cliente
                </a>
              </Button>
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}
