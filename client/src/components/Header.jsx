import { useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import NavbarActions from './NavbarActions';

/**
 * Header — Top navigation bar
 * Fixed 64px height, 4px bottom border, full-width
 * Responsive: Nav links hidden on mobile, hamburger shown instead
 */
const Header = ({ fixed = true, onMenuToggle }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header
        className={`flex justify-between items-center w-full border-b-4 ${fixed ? 'fixed top-0' : ''} z-50 shrink-0`}
        style={{
          height: '64px',
          paddingLeft: '24px',
          paddingRight: '24px',
          fontFamily: "'Space Grotesk', sans-serif",
          backgroundColor: 'var(--nav-bg)',
          borderColor: 'var(--nav-border)',
        }}
      >
        {/* Left: Logo + Nav */}
        <div className="flex items-center" style={{ gap: '24px' }}>
          {/* Mobile menu button */}
          <button
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              onMenuToggle?.();
            }}
            className="flex items-center justify-center cursor-pointer lg:hidden"
            style={{ width: '32px', height: '32px' }}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '24px', color: 'var(--nav-text)' }}>
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>

          {/* Logo */}
          <span
            className="font-black cursor-pointer"
            style={{ fontSize: '24px', letterSpacing: '-0.02em', color: 'var(--nav-text)' }}
            onClick={() => navigate('/')}
          >
            CHAT_CONSOLE
          </span>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center" style={{ gap: '4px', marginLeft: '8px' }}>
            <button
              onClick={() => navigate('/')}
              className={`font-bold uppercase cursor-pointer`}
              style={{
                fontSize: '14px',
                padding: '4px 12px',
                letterSpacing: '-0.02em',
                fontFamily: "'Space Grotesk', sans-serif",
                backgroundColor: isHome ? 'var(--nav-text)' : 'transparent',
                color: isHome ? 'var(--nav-bg)' : 'var(--nav-text)',
              }}
            >
              Home
            </button>
            <button
              className="font-bold uppercase cursor-pointer"
              style={{
                fontSize: '14px',
                padding: '4px 12px',
                letterSpacing: '-0.02em',
                fontFamily: "'Space Grotesk', sans-serif",
                color: 'var(--nav-text)',
              }}
            >
              About
            </button>
            <button
              className="font-bold uppercase cursor-pointer"
              style={{
                fontSize: '14px',
                padding: '4px 12px',
                letterSpacing: '-0.02em',
                fontFamily: "'Space Grotesk', sans-serif",
                color: 'var(--nav-text)',
              }}
            >
              GitHub
            </button>
          </nav>
        </div>

        {/* Right: Theme Toggle + Info */}
        <NavbarActions />
      </header>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden border-b-4 animate-fade-in z-40"
          style={{
            position: fixed ? 'fixed' : 'relative',
            top: fixed ? '64px' : undefined,
            left: 0,
            right: 0,
            backgroundColor: 'var(--nav-bg)',
            borderColor: 'var(--nav-border)',
          }}
        >
          <nav className="flex flex-col">
            <button
              onClick={() => { navigate('/'); setMobileMenuOpen(false); }}
              className="text-left font-bold uppercase cursor-pointer"
              style={{
                padding: '16px 24px', fontSize: '14px', letterSpacing: '-0.02em',
                borderBottom: '2px solid var(--nav-border)',
                backgroundColor: isHome ? 'var(--nav-text)' : 'transparent',
                color: isHome ? 'var(--nav-bg)' : 'var(--nav-text)',
              }}
            >
              Home
            </button>
            <button
              className="text-left font-bold uppercase cursor-pointer"
              style={{
                padding: '16px 24px', fontSize: '14px', letterSpacing: '-0.02em',
                borderBottom: '2px solid var(--nav-border)',
                color: 'var(--nav-text)',
              }}
            >
              About
            </button>
            <button
              className="text-left font-bold uppercase cursor-pointer"
              style={{ padding: '16px 24px', fontSize: '14px', letterSpacing: '-0.02em', color: 'var(--nav-text)' }}
            >
              GitHub
            </button>
          </nav>
        </div>
      )}
    </>
  );
};

export default Header;
