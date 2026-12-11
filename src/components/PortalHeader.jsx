import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu01, MessageCircle01, XClose } from '@untitledui/icons';
import { whatsappUrl } from './contact.js';
import PortalLogo from './PortalLogo.jsx';
import './PortalHeader.css';

const navigation = [
  ['Início', '#inicio'],
  ['Soluções', '#servicos'],
  ['Segurança fiscal', '#seguranca-fiscal'],
  ['Checklist fiscal', '#checklist-fiscal'],
  ['Dúvidas', '#duvidas'],
];

function NavigationLinks({ activeSection, onNavigate }) {
  return navigation.map(([label, href]) => (
    <a key={href} href={href} aria-current={activeSection === href ? 'location' : undefined} onClick={onNavigate}>
      {label}
    </a>
  ));
}

export default function PortalHeader({ menuOpen, setMenuOpen }) {
  const [activeSection, setActiveSection] = useState('#inicio');
  const [overDarkSection, setOverDarkSection] = useState(false);
  const headerBar = useRef(null);
  const progressBar = useRef(null);
  const brand = useRef(null);
  const menuToggle = useRef(null);
  const menuContact = useRef(null);
  const MenuIcon = menuOpen ? XClose : Menu01;

  useEffect(() => {
    const sections = navigation.map(([, href]) => [href, document.querySelector(href)]);
    const hero = sections[0][1];
    const footer = document.querySelector('.portal-footer');
    let frame = 0;

    function updateHeader() {
      frame = 0;
      const headerHeight = headerBar.current.offsetHeight;
      const current = sections.findLast(([, section]) => section?.getBoundingClientRect().top <= headerHeight + 1);
      const scrolling = document.scrollingElement;
      const scrollRange = scrolling.scrollHeight - scrolling.clientHeight;
      const scrollProgress = scrollRange > 0
        ? Math.min(1, Math.max(0, scrolling.scrollTop / scrollRange))
        : 0;
      progressBar.current.style.transform = `scaleX(${scrollProgress})`;
      setOverDarkSection(hero.getBoundingClientRect().bottom >= headerHeight ||
        footer.getBoundingClientRect().top <= 0);
      setActiveSection(current?.[0] ?? '#inicio');
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateHeader);
    }

    updateHeader();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(hero);
    observer.observe(document.body);
    observer.observe(headerBar.current);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const desktop = window.matchMedia('(width > 1120px)');
    function closeOnDesktop() {
      if (desktop.matches) {
        setMenuOpen(false);
        brand.current?.focus();
      }
    }

    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, [menuOpen, setMenuOpen]);

  function handleKeyDown(event) {
    if (!menuOpen) return;

    if (event.key === 'Escape') {
      setMenuOpen(false);
      menuToggle.current.focus();
    }

    if (event.key === 'Tab') {
      const first = brand.current;
      const last = menuContact.current;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  function handleNavigate(event) {
    if (!menuOpen || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const destination = document.querySelector(event.currentTarget.hash);
    setMenuOpen(false);
    requestAnimationFrame(() => {
      if (!destination) return;
      destination.focus({ preventScroll: true });
      destination.scrollIntoView();
    });
  }

  return (
    <>
      <a className="portal-skip-link" href="#conteudo" inert={menuOpen}>Pular para o conteúdo</a>
      <header className="portal-header" data-contact-surface="dark" data-menu-open={menuOpen} data-translucent={overDarkSection && !menuOpen} onKeyDown={handleKeyDown}>
        <div ref={headerBar} className="portal-header__bar portal-container">
          <a ref={brand} className="portal-header__brand" href="#inicio" aria-label="Portal Contábil" onClick={handleNavigate}>
            <PortalLogo />
            <span className="portal-header__wordmark">
              Portal<span className="portal-header__brand-badge">CONTÁBIL</span>
            </span>
          </a>
          <div className="portal-header__actions">
            <nav className="portal-header__nav" aria-label="Navegação principal">
              <NavigationLinks activeSection={activeSection} />
            </nav>
            <a className="button-cta portal-header__contact" href={whatsappUrl} aria-label="Vamos conversar pelo WhatsApp">
              Vamos conversar
              <span className="portal-header__contact-icon">
                <ArrowUpRight width={16} height={16} aria-hidden="true" />
              </span>
            </a>
            <button
              ref={menuToggle}
              className="portal-header__toggle"
              type="button"
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-controls="portal-menu-mobile"
              aria-expanded={menuOpen}
              onClick={(event) => {
                event.currentTarget.focus();
                setMenuOpen(!menuOpen);
              }}
            >
              <MenuIcon width={22} height={22} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="portal-header__mobile-menu" id="portal-menu-mobile" inert={!menuOpen}>
          <div className="portal-header__mobile-inner">
            <nav className="portal-header__mobile-nav" aria-label="Navegação principal">
              <NavigationLinks activeSection={activeSection} onNavigate={handleNavigate} />
            </nav>
            <a ref={menuContact} className="button-cta" href={whatsappUrl}>
              Vamos conversar
              <MessageCircle01 width={20} height={20} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div ref={progressBar} className="portal-header__scroll-progress" aria-hidden="true" />
      </header>
    </>
  );
}
