import { useNavigate } from 'react-router-dom';

/**
 * Sidebar — Left navigation panel
 * Desktop: fixed 280px width, always visible
 * Mobile (<1024px): overlay drawer, toggled by hamburger
 *
 * Props:
 * - activeChannel: currently selected channel label
 * - roomInfo: { roomName, description } or null
 * - participants: array of usernames or []
 * - isOpen: mobile drawer open state
 * - onClose: callback to close mobile drawer
 */

const channels = [
  { icon: 'forum', label: 'Lobby' },
  { icon: 'terminal', label: 'Engineering' },
  { icon: 'brush', label: 'Design' },
  { icon: 'analytics', label: 'System' },
];

const Sidebar = ({ activeChannel, roomInfo, participants = [], isOpen = false, onClose }) => {
  const navigate = useNavigate();

  const sidebarContent = (
    <aside
      className="flex flex-col h-full overflow-y-auto border-r-4"
      style={{
        width: '280px',
        minWidth: '280px',
        fontFamily: "'Space Grotesk', sans-serif",
        backgroundColor: 'var(--sidebar-bg)',
        borderColor: 'var(--nav-border)',
        color: 'var(--page-text)',
      }}
    >
      {/* Channels Header */}
      <div
        style={{ padding: '24px 24px 16px', borderBottom: '2px solid var(--nav-border)' }}
      >
        <h2
          className="font-black uppercase"
          style={{ fontSize: '18px', letterSpacing: '-0.01em', lineHeight: '1.2' }}
        >
          CHANNELS
        </h2>
        <p
          className="uppercase"
          style={{
            fontSize: '10px',
            fontWeight: 700,
            opacity: 0.6,
            marginTop: '2px',
            letterSpacing: '0.05em',
          }}
        >
          v1.0.4-stable
        </p>
      </div>

      {/* Channel Navigation */}
      <nav className="flex flex-col">
        {channels.map((ch) => {
          const isActive = activeChannel === ch.label;
          return (
            <div
              key={ch.label}
              className={`flex items-center cursor-pointer ${
                isActive
                  ? 'bg-zinc-900 text-zinc-50'
                  : 'text-zinc-900 hover:bg-cyan-400'
              }`}
              style={{
                gap: '8px',
                padding: '12px 16px',
                borderBottom: '2px solid var(--nav-border)',
                borderLeft: isActive ? '8px solid var(--nav-border)' : 'none',
                paddingLeft: isActive ? '8px' : '16px',
              }}
              onClick={() => onClose?.()}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
                {ch.icon}
              </span>
              <span
                className="font-bold uppercase"
                style={{ fontSize: '14px', letterSpacing: '0' }}
              >
                {ch.label}
              </span>
            </div>
          );
        })}
      </nav>

      {/* Room Info (conditional) */}
      {roomInfo && (
        <div
          style={{
            padding: '16px',
            backgroundColor: 'rgba(175, 221, 254, 0.2)',
            borderBottom: '2px solid var(--nav-border)',
          }}
        >
          <p className="label-caps" style={{ color: '#34627e', marginBottom: '4px' }}>
            Room: #{roomInfo.roomName}
          </p>
          <p
            style={{
              fontSize: '16px',
              fontWeight: 400,
              lineHeight: '1.4',
              textTransform: 'none',
            }}
          >
            {roomInfo.description || 'Active channel'}
          </p>
        </div>
      )}

      {/* Participants (conditional) */}
      {participants.length > 0 && (
        <div
          className="flex-1 flex flex-col overflow-y-auto"
          style={{ padding: '16px', gap: '8px' }}
        >
          <p className="label-caps" style={{ marginBottom: '4px' }}>
            Participants
          </p>
          {participants.map((user, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between"
              style={{ padding: '2px 0' }}
            >
              <span
                style={{
                  fontSize: '14px',
                  fontWeight: 400,
                  textTransform: 'none',
                }}
              >
                {user}
              </span>
              <div
                style={{
                  width: '8px',
                  height: '8px',
                  backgroundColor: '#22c55e',
                }}
              />
            </div>
          ))}
        </div>
      )}

      {/* Spacer */}
      <div className="flex-1" />

      {/* New Room Button */}
      <div style={{ padding: '16px' }}>
        <button
          onClick={() => {
            navigate('/create');
            onClose?.();
          }}
          className="w-full bg-zinc-900 text-white font-black uppercase hover:invert active:translate-x-[2px] active:translate-y-[2px] cursor-pointer"
          style={{
            padding: '16px',
            fontSize: '14px',
            letterSpacing: '0.02em',
            border: 'none',
          }}
        >
          NEW ROOM
        </button>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop sidebar: always visible >= 1024px */}
      <div className="hidden lg:flex shrink-0" style={{ width: '280px' }}>
        {sidebarContent}
      </div>

      {/* Mobile overlay sidebar: < 1024px */}
      {isOpen && (
        <>
          {/* Overlay backdrop */}
          <div
            className="lg:hidden fixed inset-0 z-40 animate-fade-in"
            style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
            onClick={onClose}
          />
          {/* Drawer */}
          <div
            className="lg:hidden fixed top-0 left-0 z-50 h-full animate-fade-in"
            style={{ width: '280px' }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute border-2 cursor-pointer z-10"
              style={{
                top: '16px',
                right: '-48px',
                width: '40px',
                height: '40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'var(--sidebar-bg)',
                borderColor: 'var(--nav-border)',
              }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '20px', color: 'var(--nav-text)' }}>
                close
              </span>
            </button>
            {sidebarContent}
          </div>
        </>
      )}
    </>
  );
};

export default Sidebar;
