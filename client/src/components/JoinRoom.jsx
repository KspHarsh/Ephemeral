import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import Header from './Header';
import Sidebar from './Sidebar';

const API_URL = import.meta.env.VITE_API_URL || '';

/**
 * JoinRoom — Access Secure Protocol
 * Bento-card layout matching joinRoom.png from Stitch
 * Left blue panel + right form panel + feature cards
 */
const JoinRoom = () => {
  const navigate = useNavigate();
  const { roomId: paramRoomId } = useParams();
  const [roomCode, setRoomCode] = useState(paramRoomId || '');
  const [nickname, setNickname] = useState(localStorage.getItem('ephemeral_nickname') || '');
  const [identityMode, setIdentityMode] = useState('nick');
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleJoin = async (e) => {
    e.preventDefault();
    if (!roomCode.trim()) { toast.error('ROOM CODE REQUIRED'); return; }
    const finalName = identityMode === 'anon'
      ? `Anonymous#${Math.floor(1000 + Math.random() * 9000)}`
      : nickname.trim();
    if (identityMode === 'nick' && !finalName) { toast.error('ENTER A NICKNAME'); return; }
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/rooms/${roomCode.trim()}`);
      const data = await res.json();
      if (!data.success) { toast.error(data.error || 'ROOM NOT FOUND'); setLoading(false); return; }
      localStorage.setItem('ephemeral_nickname', finalName);
      navigate(`/chat/${roomCode.trim()}`, { state: { username: finalName } });
    } catch { toast.error('NETWORK ERROR'); setLoading(false); }
  };

  return (
    <div
      className="h-screen flex flex-col text-on-background overflow-hidden"
      style={{ fontFamily: "'Space Grotesk', sans-serif", backgroundColor: 'var(--page-bg)', color: 'var(--page-text)' }}
    >
      <Header fixed={false} onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden" style={{ backgroundColor: 'var(--page-bg)' }}>
          <div
            className="flex flex-col items-center justify-center min-h-full"
            style={{ padding: '48px 24px' }}
          >
            {/* ===== BENTO CARD ===== */}
            <div className="w-full" style={{ maxWidth: '800px' }}>
              <div
                className="border-4 neo-shadow"
                style={{ display: 'grid', gap: '2px', backgroundColor: 'var(--nav-border)', borderColor: 'var(--nav-border)' }}
              >
                {/* Inner grid: blue panel + form */}
                <div className="grid grid-cols-1 md:grid-cols-12" style={{ gap: '2px' }}>
                  {/* Left Blue Panel */}
                  <div
                    className="md:col-span-4 bg-secondary-container flex flex-col justify-between"
                    style={{ padding: '32px', minHeight: '480px' }}
                  >
                    <div>
                      <h1
                        className="font-bold text-on-secondary-container uppercase"
                        style={{
                          fontSize: '36px',
                          lineHeight: 1.1,
                          letterSpacing: '-0.02em',
                          marginBottom: '8px',
                        }}
                      >
                        JOIN ROOM
                      </h1>
                      <p
                        className="text-on-secondary-container font-bold uppercase"
                        style={{
                          fontSize: '16px',
                          opacity: 0.8,
                          letterSpacing: '-0.02em',
                        }}
                      >
                        Access secure protocol
                      </p>
                    </div>
                    <div
                      className="bg-black"
                      style={{ padding: '10px', width: 'fit-content' }}
                    >
                      <span
                        className="material-symbols-outlined text-white"
                        style={{
                          fontSize: '48px',
                          fontVariationSettings: "'FILL' 1",
                        }}
                      >
                        login
                      </span>
                    </div>
                  </div>

                  {/* Right Form Panel */}
                  <div
                    className="md:col-span-8 flex flex-col justify-center"
                    style={{ padding: '32px', backgroundColor: 'var(--card-bg)' }}
                  >
                    <form onSubmit={handleJoin} className="flex flex-col" style={{ gap: '32px' }}>
                      {/* Invite Code */}
                      <div>
                        <label
                          className="label-caps block"
                          style={{ fontSize: '14px', marginBottom: '12px' }}
                        >
                          INVITE CODE OR LINK
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            value={roomCode}
                            onChange={(e) => setRoomCode(e.target.value)}
                            className="w-full border-2"
                            style={{
                              padding: '16px 48px 16px 20px',
                              fontFamily: 'monospace',
                              fontSize: '16px',
                              borderRadius: 0,
                              backgroundColor: 'var(--input-bg)',
                              borderColor: 'var(--nav-border)',
                              color: 'var(--page-text)',
                            }}
                            placeholder="CR-XXXX-XXXX"
                          />
                          <span
                            className="material-symbols-outlined absolute"
                            style={{
                              right: '16px',
                              top: '50%',
                              transform: 'translateY(-50%)',
                              opacity: 0.4,
                              fontSize: '20px',
                            }}
                          >
                            link
                          </span>
                        </div>
                      </div>

                      {/* Identity Mode */}
                      <div>
                        <label
                          className="label-caps block"
                          style={{ fontSize: '14px', marginBottom: '12px' }}
                        >
                          IDENTITY MODE
                        </label>
                        <div
                          className="grid grid-cols-2 bg-black border-2 border-black"
                          style={{ gap: '2px' }}
                        >
                          <label className="cursor-pointer">
                            <input
                              type="radio"
                              name="identity"
                              value="anon"
                              checked={identityMode === 'anon'}
                              onChange={() => setIdentityMode('anon')}
                              className="hidden peer"
                            />
                            <div
                              className="text-center font-bold uppercase bg-surface peer-checked:bg-black peer-checked:text-white"
                              style={{ padding: '20px 16px', fontSize: '16px' }}
                            >
                              GO ANONYMOUS
                            </div>
                          </label>
                          <label className="cursor-pointer">
                            <input
                              type="radio"
                              name="identity"
                              value="nick"
                              checked={identityMode === 'nick'}
                              onChange={() => setIdentityMode('nick')}
                              className="hidden peer"
                            />
                            <div
                              className="text-center font-bold uppercase bg-surface peer-checked:bg-black peer-checked:text-white"
                              style={{ padding: '20px 16px', fontSize: '16px' }}
                            >
                              USE NICKNAME
                            </div>
                          </label>
                        </div>
                      </div>

                      {/* Nickname (conditional) */}
                      {identityMode === 'nick' && (
                        <div className="animate-fade-in">
                          <label
                            className="label-caps block"
                            style={{ fontSize: '14px', marginBottom: '12px' }}
                          >
                            ENTER NICKNAME
                          </label>
                          <input
                            type="text"
                            value={nickname}
                            onChange={(e) => setNickname(e.target.value)}
                            className="w-full border-2"
                            style={{
                              padding: '16px 20px',
                              fontSize: '16px',
                              fontFamily: "'Space Grotesk', sans-serif",
                              borderRadius: 0,
                              backgroundColor: 'var(--input-bg)',
                              borderColor: 'var(--nav-border)',
                              color: 'var(--page-text)',
                            }}
                            placeholder="e.g. CyberGhost"
                            maxLength={20}
                          />
                        </div>
                      )}

                      {/* Note */}
                      <div
                        className="bg-surface-container"
                        style={{
                          padding: '16px 20px',
                          borderLeft: '4px solid #356380',
                        }}
                      >
                        <p
                          className="text-on-surface-variant"
                          style={{ fontSize: '14px', lineHeight: 1.5 }}
                        >
                          <span className="font-bold">NOTE:</span> Connecting to encrypted rooms requires valid credentials. Your session will be logged under the selected identity.
                        </p>
                      </div>

                      {/* Enter Room Button */}
                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-black text-white font-black uppercase border-4 border-black hover:bg-surface-bright hover:text-black active:translate-x-1 active:translate-y-1 cursor-pointer disabled:opacity-40 flex items-center justify-center"
                        style={{
                          padding: '28px',
                          fontSize: '28px',
                          letterSpacing: '-0.02em',
                          gap: '12px',
                        }}
                      >
                        {loading ? 'CONNECTING...' : 'ENTER ROOM'}
                        <span className="material-symbols-outlined" style={{ fontSize: '36px' }}>
                          arrow_forward
                        </span>
                      </button>
                    </form>
                  </div>
                </div>

                {/* Footer Row */}
                <div
                  className="bg-surface-container-highest border-t-2 border-black flex justify-between items-center"
                  style={{ padding: '12px 24px' }}
                >
                  <div className="flex items-center" style={{ gap: '24px' }}>
                    <div className="flex items-center" style={{ gap: '6px' }}>
                      <span
                        style={{
                          width: '8px',
                          height: '8px',
                          backgroundColor: '#22c55e',
                          borderRadius: '50%',
                          display: 'inline-block',
                        }}
                      />
                      <span className="label-caps" style={{ fontSize: '10px' }}>
                        ENCRYPTION ACTIVE
                      </span>
                    </div>
                    <div className="flex items-center" style={{ gap: '6px' }}>
                      <span
                        style={{
                          width: '8px',
                          height: '8px',
                          backgroundColor: '#000',
                          borderRadius: '50%',
                          display: 'inline-block',
                        }}
                      />
                      <span className="label-caps" style={{ fontSize: '10px' }}>
                        STABLE CONNECTION
                      </span>
                    </div>
                  </div>
                  <span
                    className="label-caps underline hover:no-underline cursor-pointer"
                    style={{ fontSize: '10px' }}
                  >
                    TROUBLE JOINING?
                  </span>
                </div>
              </div>

              {/* ===== FEATURE CARDS ===== */}
              <div
                className="grid grid-cols-1 md:grid-cols-3"
                style={{ gap: '24px', marginTop: '48px', marginBottom: '32px' }}
              >
                <div
                  className="bg-tertiary-fixed border-2 border-black neo-shadow"
                  style={{ padding: '20px' }}
                >
                  <h3
                    className="label-caps font-black"
                    style={{ fontSize: '14px', marginBottom: '8px' }}
                  >
                    PRIVATE
                  </h3>
                  <p style={{ fontSize: '14px', lineHeight: 1.5 }}>
                    Peer-to-peer relay ensures no data is stored on central nodes.
                  </p>
                </div>
                <div
                  className="bg-secondary-fixed border-2 border-black neo-shadow"
                  style={{ padding: '20px' }}
                >
                  <h3
                    className="label-caps font-black"
                    style={{ fontSize: '14px', marginBottom: '8px' }}
                  >
                    EPHEMERAL
                  </h3>
                  <p style={{ fontSize: '14px', lineHeight: 1.5 }}>
                    All logs are purged automatically when the room closes.
                  </p>
                </div>
                <div
                  className="bg-surface-variant border-2 border-black neo-shadow"
                  style={{ padding: '20px' }}
                >
                  <h3
                    className="label-caps font-black"
                    style={{ fontSize: '14px', marginBottom: '8px' }}
                  >
                    SECURE
                  </h3>
                  <p style={{ fontSize: '14px', lineHeight: 1.5 }}>
                    Military-grade AES-256 wrapping for all link exchanges.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default JoinRoom;
