import { useState, useRef, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

/**
 * NavbarActions — Right-side navbar buttons (Settings + Account)
 * Settings: toggles dark/light mode
 * Account: shows info popup "Made with ❤️ by KSP"
 * 
 * Layout is identical to the original brutalist design.
 * Only functionality is added — no visual changes.
 */
const NavbarActions = () => {
  const { theme, toggleTheme } = useTheme();
  const [showPopup, setShowPopup] = useState(false);
  const popupRef = useRef(null);

  // Close popup on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (popupRef.current && !popupRef.current.contains(e.target)) {
        setShowPopup(false);
      }
    };
    if (showPopup) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showPopup]);

  return (
    <div className="flex items-center relative" style={{ gap: '8px' }}>
      {/* Settings → Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="material-symbols-outlined cursor-pointer"
        style={{
          padding: '8px',
          fontSize: '24px',
          color: 'var(--nav-text)',
          transition: 'transform 0.2s ease',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = 'rotate(45deg)')}
        onMouseLeave={(e) => (e.currentTarget.style.transform = 'rotate(0deg)')}
        title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
        aria-label="Toggle theme"
      >
        {theme === 'light' ? 'dark_mode' : 'light_mode'}
      </button>

      {/* Account → Info Popup */}
      <div ref={popupRef} className="relative">
        <button
          onClick={() => setShowPopup(!showPopup)}
          className="material-symbols-outlined cursor-pointer"
          style={{
            padding: '8px',
            fontSize: '24px',
            color: 'var(--nav-text)',
            transition: 'transform 0.15s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          aria-label="User info"
        >
          account_circle
        </button>

        {/* Popup */}
        {showPopup && (
          <div
            className="absolute animate-fade-in"
            style={{
              top: 'calc(100% + 8px)',
              right: 0,
              minWidth: '220px',
              zIndex: 100,
            }}
          >
            <div
              style={{
                border: '3px solid var(--nav-text)',
                background: 'var(--nav-bg)',
                padding: '20px',
                fontFamily: "'Space Grotesk', sans-serif",
              }}
            >
              <p
                style={{
                  fontSize: '18px',
                  fontWeight: 700,
                  textAlign: 'center',
                  color: 'var(--nav-text)',
                  lineHeight: 1.4,
                }}
              >
                Made with ❤️
              </p>
              <p
                style={{
                  fontSize: '24px',
                  fontWeight: 900,
                  textAlign: 'center',
                  color: 'var(--nav-text)',
                  letterSpacing: '-0.02em',
                  marginTop: '4px',
                }}
              >
                by KSP
              </p>
              <div
                style={{
                  marginTop: '12px',
                  height: '3px',
                  background: 'var(--nav-text)',
                  opacity: 0.2,
                }}
              />
              <p
                className="label-caps"
                style={{
                  marginTop: '8px',
                  textAlign: 'center',
                  opacity: 0.5,
                  color: 'var(--nav-text)',
                  fontSize: '9px',
                }}
              >
                EPHEMERAL v1.0.4
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NavbarActions;
