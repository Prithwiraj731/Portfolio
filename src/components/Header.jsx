import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/content';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const header = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    const update = () => {
      const current = NAV_LINKS.filter(({ href }) =>
        document.querySelector(href)?.getBoundingClientRect().top <= 140
      ).at(-1);
      setActive(current?.href || '');
    };
    const dismiss = event => {
      if (!header.current.contains(event.target)) setOpen(false);
    };
    const close = () => setOpen(false);
    window.addEventListener('resize', close);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('hashchange', update);
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    update();
    return () => {
      window.removeEventListener('resize', close);
      window.removeEventListener('scroll', update);
      window.removeEventListener('hashchange', update);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, []);

  function handleEscape(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      toggle.current.focus();
    }
  }

  return (
    <header className="header" ref={header} onKeyDown={handleEscape}>
      <div className="container">
        <a href="#home" className="header__logo" onClick={() => setOpen(false)}>
          <img src="/PORTFOLIO_LOGO.png" alt="" className="header__logo-img" />
          Prithwiraj
        </a>
        <button ref={toggle} className="header__menu-btn" aria-expanded={open}
          aria-controls="main-links" aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="main-links" aria-label="Main" className={open ? 'header__nav open' : 'header__nav'}>
          {NAV_LINKS.map(({ href, label }) => (
            <a key={href} href={href} aria-current={active === href ? 'location' : undefined}
              onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="header__cta" href="https://wa.me/919832992240"
          target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
          Let’s Build <ArrowUpRight size={16} />
        </a>
      </div>
    </header>
  );
}
