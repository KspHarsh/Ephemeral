import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Header from './Header';
import Sidebar from './Sidebar';

const API_URL = import.meta.env.VITE_API_URL || '';

/**
 * CreateRoom — Configuration Module
 * Layout: Header + Sidebar(280px) + Main(flex) + Visual Column(desktop)
 * Matches createRoom.png from Stitch
 */
const CreateRoom = () => {
  const navigate = useNavigate();
  const [roomName, setRoomName] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [createdRoom, setCreatedRoom] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!roomName.trim()) { toast.error('ROOM NAME REQUIRED'); return; }
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/rooms`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomName: roomName.trim() }),
      });
      const data = await res.json();
      if (data.success) { setCreatedRoom(data.room); toast.success('ROOM CREATED'); }
      else { toast.error(data.error || 'CREATION FAILED'); }
    } catch { toast.error('NETWORK ERROR'); }
    finally { setLoading(false); }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('COPIED TO CLIPBOARD');
  };

  const roomLink = createdRoom
    ? `${window.location.origin}/join/${createdRoom.roomId}`
    : 'INITIATE ROOM';
  const roomCode = createdRoom ? createdRoom.roomId : 'INITIATE ROOM';

  return (
    <div
      className="text-on-surface h-screen flex flex-col overflow-hidden"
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
        <main className="flex-1 overflow-y-auto flex flex-col lg:flex-row" style={{ backgroundColor: 'var(--page-bg)' }}>
          {/* Form Column */}
          <div
            className="flex-1 lg:border-r-4"
            style={{
              padding: '32px 24px',
              maxWidth: '720px',
              borderColor: 'var(--nav-border)',
            }}
          >
            {/* Page Header */}
            <header style={{ marginBottom: '48px' }}>
              <span
                className="label-caps text-on-surface-variant block"
                style={{ letterSpacing: '0.2em', marginBottom: '8px' }}
              >
                CONFIGURATION_MODULE
              </span>
              <h1
                className="typo-h1 uppercase"
                style={{ fontSize: '32px' }}
              >
                Create New<br />Deployment Room
              </h1>
            </header>

            {/* Form */}
            <form onSubmit={handleCreate}>
              {/* Room Name */}
              <div style={{ marginBottom: '32px' }}>
                <label className="label-caps block" style={{ marginBottom: '8px' }}>
                  Room Name <span className="text-error">*</span>
                </label>
                <input
                  type="text"
                  value={roomName}
                  onChange={(e) => setRoomName(e.target.value)}
                  className="w-full border-4 font-bold uppercase"
                  style={{
                    padding: '24px',
                    fontSize: '24px',
                    fontFamily: "'Space Grotesk', sans-serif",
                    borderRadius: 0,
                    backgroundColor: 'var(--input-bg)',
                    borderColor: 'var(--nav-border)',
                    color: 'var(--page-text)',
                  }}
                  placeholder="e.g. ALPHA_STRIKE_PHASE_1"
                />
              </div>

              {/* Description */}
              <div style={{ marginBottom: '32px' }}>
                <label className="label-caps block" style={{ marginBottom: '8px' }}>
                  Mission Description (Optional)
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full border-2 resize-none"
                  style={{
                    padding: '16px',
                    fontSize: '16px',
                    fontFamily: "'Space Grotesk', sans-serif",
                    borderRadius: 0,
                    minHeight: '120px',
                    backgroundColor: 'var(--input-bg)',
                    borderColor: 'var(--nav-border)',
                    color: 'var(--page-text)',
                  }}
                  placeholder="DEFINE SCOPE AND OBJECTIVES..."
                  rows="4"
                />
              </div>

              {/* Auto Generator Section */}
              <section
                className="border-2 relative"
                style={{ padding: '24px', marginBottom: '48px', backgroundColor: 'var(--surface-dim)', borderColor: 'var(--nav-border)' }}
              >
                {/* Floating label */}
                <div
                  className="absolute bg-zinc-900 text-white font-black uppercase"
                  style={{
                    top: '-12px',
                    left: '16px',
                    padding: '4px 8px',
                    fontSize: '10px',
                    letterSpacing: '0.1em',
                  }}
                >
                  Auto_Generator
                </div>

                <div
                  className="grid grid-cols-1 md:grid-cols-2"
                  style={{ gap: '24px', paddingTop: '8px' }}
                >
                  {/* Unique Access Link */}
                  <div>
                    <label
                      className="label-caps block"
                      style={{ fontSize: '10px', opacity: 0.6, marginBottom: '4px' }}
                    >
                      Unique Access Link
                    </label>
                    <div className="flex border-2 border-zinc-900 bg-white">
                      <input
                        className="flex-1 bg-transparent border-none"
                        style={{
                          padding: '8px 12px',
                          fontSize: '12px',
                          fontFamily: 'monospace',
                          borderRadius: 0,
                        }}
                        readOnly
                        value={roomLink}
                      />
                      <button
                        type="button"
                        onClick={() => copyToClipboard(roomLink)}
                        className="bg-zinc-900 text-white hover:bg-cyan-500 cursor-pointer"
                        style={{ padding: '8px' }}
                      >
                        <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                          content_copy
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Room Code */}
                  <div>
                    <label
                      className="label-caps block"
                      style={{ fontSize: '10px', opacity: 0.6, marginBottom: '4px' }}
                    >
                      Room Code
                    </label>
                    <div className="flex border-2 border-zinc-900 bg-white">
                      <input
                        className="flex-1 bg-transparent border-none font-black uppercase"
                        style={{
                          padding: '8px 12px',
                          fontSize: '14px',
                          fontFamily: "'Space Grotesk', sans-serif",
                          borderRadius: 0,
                        }}
                        readOnly
                        value={roomCode}
                      />
                      <button
                        type="button"
                        onClick={() => copyToClipboard(roomCode)}
                        className="bg-zinc-900 text-white hover:bg-cyan-500 cursor-pointer"
                        style={{ padding: '8px' }}
                      >
                        <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                          content_copy
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-zinc-900 text-white font-black uppercase border-4 border-zinc-900 hover:bg-white hover:text-zinc-900 active:translate-x-1 active:translate-y-1 cursor-pointer disabled:opacity-40"
                  style={{
                    padding: '24px 48px',
                    fontSize: '24px',
                    letterSpacing: '-0.02em',
                    width: '100%',
                    maxWidth: '400px',
                  }}
                >
                  {loading ? 'INITIALIZING...' : 'INITIATE ROOM'}
                </button>
                <p
                  className="uppercase"
                  style={{
                    marginTop: '16px',
                    fontFamily: 'monospace',
                    fontSize: '10px',
                    opacity: 0.4,
                  }}
                >
                  System ready. Awaiting user confirmation to broadcast signal.
                </p>
              </div>
            </form>

            {/* Success message */}
            {createdRoom && (
              <div
                className="bg-tertiary-fixed border-4 border-black animate-fade-in"
                style={{ marginTop: '32px', padding: '24px' }}
              >
                <p className="font-black uppercase" style={{ marginBottom: '8px' }}>
                  ✓ DEPLOYMENT SUCCESSFUL
                </p>
                <p style={{ fontSize: '14px', marginBottom: '16px' }}>
                  Room <strong>{createdRoom.roomName}</strong> is live. Share the code or link.
                </p>
                <button
                  onClick={() => navigate(`/join/${createdRoom.roomId}`)}
                  className="bg-zinc-900 text-white font-bold uppercase hover:invert cursor-pointer"
                  style={{ padding: '12px 32px' }}
                >
                  ENTER ROOM →
                </button>
              </div>
            )}
          </div>

          {/* Visual Column — Desktop only */}
          <div
            className="hidden xl:flex flex-1 flex-col items-center justify-center bg-zinc-50 border-l-4 border-zinc-900"
            style={{ padding: '48px' }}
          >
            {/* Image block */}
            <div
              className="w-full bg-zinc-900 border-8 border-zinc-900 relative overflow-hidden group"
              style={{ maxWidth: '360px', aspectRatio: '1' }}
            >
              <img
                className="w-full h-full object-cover group-hover:grayscale-0"
                style={{
                  opacity: 0.8,
                  filter: 'grayscale(1)',
                  transition: 'filter 0.5s ease',
                }}
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQtuFTmJpOKVdPYG3kmmJZWwxWfWe5MXkryds7cpmlxNXbMq77TCZrlLDZn9CrfMRneIW6NsHfl6SlxbZwZyeiI30NITZIhADU9EImDcTFNk3UFwXbmFm19CSpTuoyCrihvlonFpvkcWKW9Me-pN14bySTPgTJJ-QOdm2x0SGcAR4lWBaGKOv_OllmYH3pYHm5tkK7zee3elj0pGoU9LzZ-EGG4oryfhniL62S1o7U9uogB7Yr_10ki1ZEwyxnay3VlaBjKpH79NVH"
                alt="Server hardware"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ border: '16px solid #18181b', mixBlendMode: 'difference' }}
              />
              <div
                className="absolute bg-white text-zinc-900 font-black uppercase"
                style={{
                  bottom: '16px',
                  left: '16px',
                  padding: '8px',
                  fontSize: '12px',
                  letterSpacing: '0.3em',
                }}
              >
                SECURE_VIRTUAL_SPACE
              </div>
            </div>

            {/* Stats bar */}
            <div className="w-full" style={{ maxWidth: '360px', marginTop: '48px' }}>
              <div className="bg-zinc-900 w-full" style={{ height: '4px' }} />
              <div
                className="flex justify-between uppercase font-bold"
                style={{
                  fontFamily: 'monospace',
                  fontSize: '10px',
                  marginTop: '16px',
                }}
              >
                <span>LATENCY: 12ms</span>
                <span>ENCRYPTION: AES-256</span>
                <span>NODES: 04</span>
              </div>
              <div
                className="grid grid-cols-6"
                style={{ gap: '8px', marginTop: '16px' }}
              >
                <div className="bg-zinc-900" style={{ height: '16px' }} />
                <div className="bg-zinc-900" style={{ height: '16px' }} />
                <div className="bg-zinc-300" style={{ height: '16px' }} />
                <div className="bg-zinc-900" style={{ height: '16px' }} />
                <div className="bg-zinc-900" style={{ height: '16px' }} />
                <div className="bg-zinc-900" style={{ height: '16px' }} />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CreateRoom;
