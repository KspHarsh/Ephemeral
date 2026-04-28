import { useNavigate } from 'react-router-dom';
import Header from './Header';

/**
 * Landing Page — RAW PROTOCOL hero
 * Full-width centered layout, max-width 1200px
 * Grid-based sections matching Stitch landing.png
 */
const Landing = () => {
  const navigate = useNavigate();

  return (
    <div
      className="bg-surface-bright text-on-surface min-h-screen flex flex-col"
      style={{ fontFamily: "'Space Grotesk', sans-serif", backgroundColor: 'var(--page-bg)', color: 'var(--page-text)' }}
    >
      <Header fixed={false} />

      <main
        className="flex-grow flex flex-col items-center"
        style={{ padding: '16px 16px 0' }}
      >
        <div
          className="w-full border-4"
          style={{ maxWidth: '1200px', backgroundColor: 'var(--card-bg)', borderColor: 'var(--nav-border)' }}
        >
          {/* ===== HERO SECTION ===== */}
          <section
            className="bg-surface-container-low flex flex-col items-center text-center border-b-4"
            style={{ padding: '80px 32px', borderColor: 'var(--nav-border)' }}
          >
            <h1
              className="font-black uppercase"
              style={{
                fontSize: 'clamp(48px, 10vw, 120px)',
                lineHeight: 0.9,
                letterSpacing: '-0.04em',
                marginBottom: '24px',
              }}
            >
              RAW PROTOCOL
            </h1>
            <p
              className="font-bold uppercase"
              style={{
                fontSize: 'clamp(14px, 2vw, 18px)',
                letterSpacing: '0.2em',
              }}
            >
              Ephemeral, focused communication
            </p>
            <div
              className="flex flex-wrap justify-center"
              style={{ marginTop: '32px', gap: '12px' }}
            >
              <div
                className="label-caps bg-secondary-container border-2 border-black"
                style={{ padding: '6px 16px' }}
              >
                V.4.2.0-STABLE
              </div>
              <div
                className="label-caps bg-tertiary-fixed border-2 border-black"
                style={{ padding: '6px 16px' }}
              >
                LATENCY: 12MS
              </div>
              <div
                className="label-caps bg-surface-variant border-2 border-black"
                style={{ padding: '6px 16px' }}
              >
                SECURE: P2P
              </div>
            </div>
          </section>

          {/* ===== CREATE / JOIN ROOM GRID ===== */}
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* CREATE ROOM */}
            <div
              onClick={() => navigate('/create')}
              className="group hover:bg-primary cursor-pointer border-b-4 lg:border-b-0 lg:border-r-4"
              style={{ padding: '32px', transition: 'background-color 0.15s ease', borderColor: 'var(--nav-border)' }}
            >
              <div className="flex flex-col" style={{ minHeight: '260px' }}>
                {/* Top row */}
                <div
                  className="flex justify-between items-start"
                  style={{ marginBottom: '24px' }}
                >
                  <span
                    className="label-caps border-2 group-hover:bg-on-primary group-hover:text-primary"
                    style={{ padding: '4px 12px', borderColor: 'var(--nav-border)' }}
                  >
                    001
                  </span>
                  <span className="material-symbols-outlined group-hover:text-white" style={{ fontSize: '28px' }}>
                    add_box
                  </span>
                </div>

                {/* Title + Description */}
                <h2
                  className="font-bold uppercase group-hover:text-white"
                  style={{
                    fontSize: 'clamp(24px, 3vw, 36px)',
                    letterSpacing: '-0.02em',
                    lineHeight: 1.1,
                    marginBottom: '12px',
                  }}
                >
                  CREATE ROOM
                </h2>
                <p
                  className="group-hover:text-white"
                  style={{
                    fontSize: '16px',
                    lineHeight: 1.6,
                    opacity: 0.8,
                    maxWidth: '360px',
                    marginBottom: '24px',
                  }}
                >
                  Instantiate a private, encrypted environment. No persistent logs, no tracking, just raw data exchange.
                </p>

                {/* CTA Button */}
                <div style={{ marginTop: 'auto' }}>
                  <button
                    className="bg-primary text-on-primary font-bold uppercase flex items-center group-hover:bg-on-primary group-hover:text-primary cursor-pointer border-2"
                    style={{
                      padding: '14px 24px',
                      fontSize: '14px',
                      gap: '8px',
                      letterSpacing: '0.02em',
                    }}
                  >
                    EXECUTE INITIALIZATION
                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* JOIN ROOM */}
            <div
              onClick={() => navigate('/join')}
              className="group hover:bg-primary cursor-pointer"
              style={{ padding: '32px', transition: 'background-color 0.15s ease' }}
            >
              <div className="flex flex-col" style={{ minHeight: '260px' }}>
                {/* Top row */}
                <div
                  className="flex justify-between items-start"
                  style={{ marginBottom: '24px' }}
                >
                  <span
                    className="label-caps border-2 group-hover:bg-on-primary group-hover:text-primary"
                    style={{ padding: '4px 12px', borderColor: 'var(--nav-border)' }}
                  >
                    002
                  </span>
                  <span className="material-symbols-outlined group-hover:text-white" style={{ fontSize: '28px' }}>
                    login
                  </span>
                </div>

                <h2
                  className="font-bold uppercase group-hover:text-white"
                  style={{
                    fontSize: 'clamp(24px, 3vw, 36px)',
                    letterSpacing: '-0.02em',
                    lineHeight: 1.1,
                    marginBottom: '12px',
                  }}
                >
                  JOIN ROOM
                </h2>
                <p
                  className="group-hover:text-white"
                  style={{
                    fontSize: '16px',
                    lineHeight: 1.6,
                    opacity: 0.8,
                    maxWidth: '360px',
                    marginBottom: '24px',
                  }}
                >
                  Enter an existing protocol stream via room ID. Requires authorization token for synchronization.
                </p>

                <div style={{ marginTop: 'auto' }}>
                  <button
                    className="font-bold uppercase flex items-center group-hover:bg-on-primary group-hover:text-primary cursor-pointer border-4"
                    style={{
                      padding: '14px 24px',
                      fontSize: '14px',
                      gap: '8px',
                      letterSpacing: '0.02em',
                      background: 'transparent',
                    }}
                  >
                    ESTABLISH CONNECTION
                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
                      key
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ===== IMAGE SECTION ===== */}
          <div
            className="border-t-4 bg-zinc-900 overflow-hidden relative"
            style={{ borderColor: 'var(--nav-border)', height: '380px' }}
          >
            <img
              className="w-full h-full object-cover"
              style={{ filter: 'grayscale(1)', opacity: 0.5 }}
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMg4hViRG9xa5QamDJPetihDFW3tNtyT9pQd_tgP40DXWIyLA0Q4-17CZpqPQbyQEVSg1l59wekSyDvdNpX7V1Ww0is6-QYmyXoZuTn-2MutF3qq5wf7sU91NtHp0R3lCd4riEVGatekqDYjVJkH2JxJRJaKdTyOJ1ivKMhr6RJkAfXAKaSk-9QJVs-MIC49wRyQzK9_JEk4HThy5z0aCFgz-wJKLRQ9cUGoPK7zfGzZ0GBHV517XghT4c9upWgUf2ACuOsOhcAgAw"
              alt="Server circuitry"
            />
            <div
              className="absolute inset-0 flex flex-col items-start justify-end"
              style={{
                padding: '32px',
                background: 'linear-gradient(to top, rgba(24,24,27,1) 0%, transparent 60%)',
              }}
            >
              <div
                className="border-4"
                style={{ maxWidth: '420px', padding: '16px', backgroundColor: 'var(--card-bg)', borderColor: 'var(--nav-border)' }}
              >
                <div
                  className="uppercase text-gray-500"
                  style={{
                    fontFamily: 'monospace',
                    fontSize: '10px',
                    letterSpacing: '0.2em',
                    marginBottom: '6px',
                  }}
                >
                  System Architecture
                </div>
                <p
                  className="font-bold"
                  style={{ fontSize: '16px', lineHeight: 1.4, color: 'var(--page-text)' }}
                >
                  "The interface is the machine. We strip away the facade to reveal the function."
                </p>
              </div>
            </div>
          </div>

          {/* ===== FEATURES GRID ===== */}
          <div className="grid grid-cols-1 lg:grid-cols-3">
            <div
              className="border-t-4 lg:border-r-4 border-black"
              style={{ padding: '24px' }}
            >
              <div className="label-caps flex items-center" style={{ gap: '6px', marginBottom: '8px' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>terminal</span>
                ARCHITECTURE
              </div>
              <h3
                className="font-bold uppercase"
                style={{ fontSize: '20px', marginBottom: '6px' }}
              >
                PEER-TO-PEER
              </h3>
              <p style={{ fontSize: '14px', lineHeight: 1.6, opacity: 0.9 }}>
                Direct connections. No central servers storing your sensitive conversation metadata.
              </p>
            </div>
            <div
              className="border-t-4 lg:border-r-4 border-black"
              style={{ padding: '24px' }}
            >
              <div className="label-caps flex items-center" style={{ gap: '6px', marginBottom: '8px' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>timer_off</span>
                LIFESPAN
              </div>
              <h3
                className="font-bold uppercase"
                style={{ fontSize: '20px', marginBottom: '6px' }}
              >
                VOLATILE DATA
              </h3>
              <p style={{ fontSize: '14px', lineHeight: 1.6, opacity: 0.9 }}>
                Messages exist only in active RAM. Once the session terminates, the data vanishes.
              </p>
            </div>
            <div
              className="border-t-4 border-black"
              style={{ padding: '24px' }}
            >
              <div className="label-caps flex items-center" style={{ gap: '6px', marginBottom: '8px' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>encrypted</span>
                ENCRYPTION
              </div>
              <h3
                className="font-bold uppercase"
                style={{ fontSize: '20px', marginBottom: '6px' }}
              >
                RAW BINARY
              </h3>
              <p style={{ fontSize: '14px', lineHeight: 1.6, opacity: 0.9 }}>
                End-to-end encryption using modern cryptographic primitives for maximum security.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* ===== FOOTER ===== */}
      <footer
        className="border-t-4"
        style={{ padding: '20px 24px', marginTop: '0', backgroundColor: 'var(--nav-bg)', borderColor: 'var(--nav-border)', color: 'var(--page-text)' }}
      >
        <div
          className="flex flex-col md:flex-row justify-between items-center"
          style={{ maxWidth: '1200px', margin: '0 auto', gap: '12px' }}
        >
          <div className="label-caps">
            © 2024 RAW_PROTOCOL_LABS / UNRESTRICTED_ACCESS
          </div>
          <div className="flex" style={{ gap: '20px' }}>
            <span className="label-caps hover:underline cursor-pointer">STATUS: OK</span>
            <span className="label-caps hover:underline cursor-pointer">DOCS</span>
            <span className="label-caps hover:underline cursor-pointer">LEGAL</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
