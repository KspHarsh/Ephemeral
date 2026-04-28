import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { io } from 'socket.io-client';
import toast from 'react-hot-toast';
import NavbarActions from './NavbarActions';
import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

// Register all supported languages for syntax highlighting
import javascript from 'react-syntax-highlighter/dist/esm/languages/prism/javascript';
import typescript from 'react-syntax-highlighter/dist/esm/languages/prism/typescript';
import python from 'react-syntax-highlighter/dist/esm/languages/prism/python';
import java from 'react-syntax-highlighter/dist/esm/languages/prism/java';
import c from 'react-syntax-highlighter/dist/esm/languages/prism/c';
import cpp from 'react-syntax-highlighter/dist/esm/languages/prism/cpp';
import css from 'react-syntax-highlighter/dist/esm/languages/prism/css';
import html from 'react-syntax-highlighter/dist/esm/languages/prism/markup';
import json from 'react-syntax-highlighter/dist/esm/languages/prism/json';
import bash from 'react-syntax-highlighter/dist/esm/languages/prism/bash';
import sql from 'react-syntax-highlighter/dist/esm/languages/prism/sql';
import php from 'react-syntax-highlighter/dist/esm/languages/prism/php';
import ruby from 'react-syntax-highlighter/dist/esm/languages/prism/ruby';
import go from 'react-syntax-highlighter/dist/esm/languages/prism/go';

SyntaxHighlighter.registerLanguage('javascript', javascript);
SyntaxHighlighter.registerLanguage('typescript', typescript);
SyntaxHighlighter.registerLanguage('python', python);
SyntaxHighlighter.registerLanguage('java', java);
SyntaxHighlighter.registerLanguage('c', c);
SyntaxHighlighter.registerLanguage('cpp', cpp);
SyntaxHighlighter.registerLanguage('css', css);
SyntaxHighlighter.registerLanguage('html', html);
SyntaxHighlighter.registerLanguage('json', json);
SyntaxHighlighter.registerLanguage('bash', bash);
SyntaxHighlighter.registerLanguage('sql', sql);
SyntaxHighlighter.registerLanguage('php', php);
SyntaxHighlighter.registerLanguage('ruby', ruby);
SyntaxHighlighter.registerLanguage('go', go);

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';
const API_URL = import.meta.env.VITE_API_URL || '';

/* ─── Language Detection (multi-pattern scoring) ─── */
const LANG_RULES = [
  { lang: 'java',       re: /(\bclass\s+\w+\s*\{|\bpublic\s+(static\s+)?(void|int|String|boolean)\s|\bSystem\.out\.|void\s+main|import\s+java\.|\b(String|Integer|ArrayList|HashMap|List|Map)\s|\bnew\s+(int|String|char|boolean)\[|\bMath\.(max|min|abs|sqrt)\(|\.charAt\(|\.length\(\)|\.substring\(|\bfor\s*\(\s*int\s)/m },
  { lang: 'python',     re: /\b(def\s+\w+\s*\(|import\s+\w|from\s+\w+\s+import|print\s*\(|if\s+__name__|elif\s|lambda\s|class\s+\w+.*:)/m },
  { lang: 'typescript', re: /\b(interface\s+\w|type\s+\w+\s*=|:\s*(string|number|boolean|any)\b|as\s+\w|<\w+>)/m },
  { lang: 'javascript', re: /\b(const\s|let\s|var\s|function\s|=>|require\s*\(|module\.exports|console\.(log|error|warn)|document\.|window\.)/m },
  { lang: 'html',       re: /(<html|<div|<span|<head|<body|<!DOCTYPE|<script|<style|<link\s|<meta\s)/mi },
  { lang: 'css',        re: /(@media\s|@keyframes\s|@import\s|\.[\w-]+\s*\{|#[\w-]+\s*\{|:\s*(flex|grid|block|none|absolute)\s*;)/m },
  { lang: 'json',       re: /^\s*[\[{].*[\]}]\s*$/s },
  { lang: 'bash',       re: /(^\s*#!\/bin\/|\b(sudo|apt|npm|yarn|pip|chmod|mkdir|echo|export|curl|wget|grep|awk|sed)\s)/m },
  { lang: 'sql',        re: /\b(SELECT\s|INSERT\s+INTO|UPDATE\s+\w+\s+SET|DELETE\s+FROM|CREATE\s+TABLE|ALTER\s+TABLE|DROP\s+TABLE|WHERE\s|JOIN\s)/mi },
  { lang: 'c',          re: /\b(#include\s*<|printf\s*\(|int\s+main\s*\(|void\s+\w+\s*\(|malloc\s*\(|sizeof\s*\()/m },
  { lang: 'cpp',        re: /\b(#include\s*<(iostream|vector|string|map)|std::|cout\s*<<|cin\s*>>|namespace\s)/m },
  { lang: 'php',        re: /(<\?php|\$\w+\s*=|->\w+\(|echo\s|function\s+\w+\s*\(.*\$)/m },
  { lang: 'ruby',       re: /\b(def\s+\w+|end\b|puts\s|require\s|class\s+\w+\s*<|attr_accessor)/m },
  { lang: 'go',         re: /\b(func\s+\w+|package\s+main|import\s+"|fmt\.Print|:=\s)/m },
];

const LANG_LABELS = {
  java: 'JAVA', python: 'PYTHON', typescript: 'TYPESCRIPT', javascript: 'JAVASCRIPT',
  html: 'HTML', css: 'CSS', json: 'JSON', bash: 'BASH', sql: 'SQL',
  c: 'C', cpp: 'C++', php: 'PHP', ruby: 'RUBY', go: 'GO', plaintext: 'CODE',
};

function detectLanguage(text) {
  if (!text) return 'plaintext';
  for (const { lang, re } of LANG_RULES) {
    if (re.test(text)) return lang;
  }
  return 'plaintext';
}

function looksLikeCode(text) {
  if (!text) return false;
  const lines = text.split('\n');
  if (lines.length < 2) return false;
  const codeChars = /[{}()<>;=\[\]]/g;
  const matches = text.match(codeChars);
  if (matches && matches.length >= 4) return true;
  const indented = lines.filter((l) => /^\s{2,}/.test(l)).length;
  if (indented >= 2) return true;
  if (detectLanguage(text) !== 'plaintext') return true;
  return false;
}

/* ─── CodeBlock Component ─── */
const CodeBlock = ({ code, language, onCopy }) => {
  const [copied, setCopied] = useState(false);
  // Use stored language from DB, fall back to client-side detection
  const lang = (language && language !== 'plaintext') ? language : detectLanguage(code);
  const label = LANG_LABELS[lang] || lang.toUpperCase();

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    onCopy?.();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-block-wrapper">
      <div className="code-block-header">
        <span className="code-block-lang">{label}</span>
        <button onClick={handleCopy} className="code-block-copy-btn">
          {copied ? '✓ COPIED' : 'COPY'}
        </button>
      </div>
      <SyntaxHighlighter
        language={lang === 'plaintext' ? 'text' : lang}
        style={atomDark}
        customStyle={{
          margin: 0,
          padding: '16px',
          fontSize: '14px',
          lineHeight: '1.6',
          borderRadius: 0,
          background: '#1e1e1e',
          overflowX: 'auto',
          maxWidth: '100%',
        }}
        wrapLines={false}
        wrapLongLines={false}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
};

/* ─── ChatRoom Component ─── */
const ChatRoom = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const username = useMemo(() => {
    return location.state?.username || localStorage.getItem('ephemeral_nickname') || `Anonymous#${Math.floor(1000 + Math.random() * 9000)}`;
  }, [location.state?.username]);

  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isCodeMode, setIsCodeMode] = useState(false);
  const [roomData, setRoomData] = useState(null);
  const [users, setUsers] = useState([]);
  const [typingUsers, setTypingUsers] = useState([]);
  const [connected, setConnected] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const processedMsgIds = useRef(new Set());

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);
  useEffect(() => { scrollToBottom(); }, [messages, scrollToBottom]);

  // Auto-resize textarea
  const autoResize = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 160) + 'px';
  }, []);

  // Socket connection
  useEffect(() => {
    const s = io(SOCKET_URL, { transports: ['websocket', 'polling'], reconnection: true, reconnectionAttempts: 10 });
    setSocket(s);
    s.on('connect', () => { setConnected(true); s.emit('joinRoom', { roomId, username }); });
    s.on('disconnect', () => setConnected(false));
    s.on('roomData', (data) => { setRoomData(data); setUsers(data.users || []); });
    s.on('receiveMessage', (msg) => {
      if (processedMsgIds.current.has(msg._id)) return;
      processedMsgIds.current.add(msg._id);
      setMessages((prev) => [...prev, msg]);
    });
    s.on('userJoined', ({ username: u, users: ul }) => { setUsers(ul); if (u !== username) toast.success(`${u} joined`); });
    s.on('userLeft', ({ username: u, users: ul }) => { setUsers(ul); });
    s.on('typingIndicator', ({ username: u, isTyping }) => {
      setTypingUsers((prev) => isTyping ? [...prev.filter((x) => x !== u), u] : prev.filter((x) => x !== u));
    });
    s.on('error', ({ message }) => toast.error(message));
    return () => { s.disconnect(); };
  }, [roomId, username]);

  // Fetch messages
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_URL}/api/rooms/${roomId}/messages`);
        const data = await res.json();
        if (data.success) { data.messages.forEach((m) => processedMsgIds.current.add(m._id)); setMessages(data.messages); }
      } catch {}
    })();
  }, [roomId]);

  // Send message — preserves exact text including \n
  const sendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim() || !socket) return;
    const type = isCodeMode || looksLikeCode(inputText) ? 'code' : 'text';
    const language = type === 'code' ? detectLanguage(inputText) : 'plaintext';
    socket.emit('sendMessage', { roomId, senderName: username, text: inputText, type, language });
    setInputText('');
    if (isCodeMode) setIsCodeMode(false);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    textareaRef.current?.focus();
  };

  // Handle paste — preserve formatting exactly
  const handlePaste = (e) => {
    e.preventDefault();
    const text = e.clipboardData.getData('text/plain');
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const newVal = inputText.substring(0, start) + text + inputText.substring(end);
    setInputText(newVal);
    // Auto-detect code on paste
    if (looksLikeCode(text) && !isCodeMode) {
      setIsCodeMode(true);
      toast.success('CODE DETECTED — SWITCHED TO CODE MODE');
    }
    setTimeout(() => {
      el.selectionStart = el.selectionEnd = start + text.length;
      autoResize();
    }, 0);
  };

  // Keyboard: Enter sends, Shift+Enter = new line
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(e);
    }
  };

  const handleTyping = () => {
    if (!socket) return;
    socket.emit('typingIndicator', { roomId, username, isTyping: true });
    clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => { socket.emit('typingIndicator', { roomId, username, isTyping: false }); }, 2000);
  };

  const copyText = (text) => { navigator.clipboard.writeText(text); toast.success('COPIED'); };
  const formatTime = (d) => new Date(d).toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });
  const shareableLink = `${window.location.origin}/join/${roomId}`;

  /* ─── Channel list (shared between desktop/mobile) ─── */
  const channelItems = [
    { icon: 'forum', label: 'LOBBY', active: false },
    { icon: 'terminal', label: roomData?.roomName || 'Room', active: true },
    { icon: 'brush', label: 'DESIGN', active: false },
    { icon: 'analytics', label: 'SYSTEM', active: false },
  ];

  const renderChannelNav = () => (
    <nav className="flex flex-col">
      {channelItems.map((ch) => (
        <div
          key={ch.label}
          className={`flex items-center cursor-pointer ${ch.active ? 'bg-zinc-900 text-zinc-50' : 'text-zinc-900 hover:bg-cyan-400'}`}
          style={{ gap: '8px', padding: '12px 16px', borderBottom: '2px solid #18181b', borderLeft: ch.active ? '8px solid #18181b' : 'none', paddingLeft: ch.active ? '8px' : '16px' }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>{ch.icon}</span>
          <span className="font-bold uppercase" style={{ fontSize: '14px' }}>{ch.label}</span>
        </div>
      ))}
    </nav>
  );

  const renderRoomInfo = () => (
    <div style={{ borderBottom: '2px solid var(--nav-border)' }}>
      {/* Room header */}
      <div style={{ padding: '16px', backgroundColor: 'rgba(175, 221, 254, 0.2)' }}>
        <p className="label-caps" style={{ color: '#34627e', marginBottom: '4px' }}>Room: #{roomData?.roomName || roomId}</p>
        <p style={{ fontSize: '14px', lineHeight: 1.4 }}>{connected ? 'System level discussions' : 'Connecting...'}</p>
      </div>
      {/* Room Code */}
      <div style={{ padding: '12px 16px', borderTop: '1px solid var(--nav-border)' }}>
        <span className="label-caps" style={{ fontSize: '10px', opacity: 0.6, display: 'block', marginBottom: '6px' }}>ROOM CODE</span>
        <div className="flex items-center" style={{ gap: '6px' }}>
          <code
            style={{
              fontSize: '12px', fontWeight: 700, fontFamily: 'monospace',
              padding: '5px 8px',
              border: '2px solid var(--nav-border)',
              backgroundColor: 'var(--input-bg)',
              flex: 1, minWidth: 0,
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}
          >
            {roomId}
          </code>
          <button
            onClick={() => copyText(roomId)}
            className="flex items-center cursor-pointer"
            style={{
              gap: '3px', fontSize: '10px', fontWeight: 700,
              padding: '5px 8px',
              border: '2px solid var(--nav-border)',
              backgroundColor: 'var(--card-bg)',
              color: 'var(--page-text)',
              flexShrink: 0,
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '13px' }}>content_copy</span>
          </button>
        </div>
      </div>
      {/* Shareable Link */}
      <div style={{ padding: '0 16px 12px' }}>
        <span className="label-caps" style={{ fontSize: '10px', opacity: 0.6, display: 'block', marginBottom: '6px' }}>SHARE LINK</span>
        <div className="flex items-center" style={{ gap: '6px' }}>
          <code
            style={{
              fontSize: '10px', fontFamily: 'monospace',
              padding: '5px 8px',
              border: '2px solid var(--nav-border)',
              backgroundColor: 'var(--input-bg)',
              flex: 1, minWidth: 0,
              overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}
          >
            {shareableLink}
          </code>
          <button
            onClick={() => copyText(shareableLink)}
            className="flex items-center cursor-pointer"
            style={{
              gap: '3px', fontSize: '10px', fontWeight: 700,
              padding: '5px 8px',
              border: '2px solid var(--nav-border)',
              backgroundColor: 'var(--card-bg)',
              color: 'var(--page-text)',
              flexShrink: 0,
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '13px' }}>link</span>
          </button>
        </div>
      </div>
    </div>
  );

  const renderParticipants = () => (
    <div className="flex-1 flex flex-col overflow-y-auto" style={{ padding: '16px', gap: '8px' }}>
      <p className="label-caps" style={{ marginBottom: '4px' }}>Participants</p>
      {users.map((user, idx) => (
        <div key={idx} className="flex items-center justify-between" style={{ padding: '2px 0' }}>
          <span style={{ fontSize: '14px' }}>{user === username ? `${user} (you)` : user}</span>
          <div style={{ width: '8px', height: '8px', backgroundColor: '#22c55e' }} />
        </div>
      ))}
      {users.length === 0 && <span style={{ fontSize: '14px', opacity: 0.4 }}>Waiting...</span>}
    </div>
  );

  /* ─── RENDER ─── */
  return (
    <div className="text-on-surface overflow-hidden h-screen flex flex-col" style={{ fontFamily: "'Space Grotesk', sans-serif", backgroundColor: 'var(--page-bg)', color: 'var(--page-text)' }}>
      {/* ===== HEADER ===== */}
      <header className="flex justify-between items-center w-full border-b-4 sticky top-0 z-50 shrink-0" style={{ height: '56px', padding: '0 12px', backgroundColor: 'var(--nav-bg)', borderColor: 'var(--nav-border)' }} id="chatroom-header">
        <style>{`@media (min-width: 768px) { #chatroom-header { height: 64px !important; padding: 0 24px !important; } }`}</style>
        <div className="flex items-center" style={{ gap: '12px', minWidth: 0 }}>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden flex items-center justify-center cursor-pointer shrink-0" style={{ width: '32px', height: '32px' }} aria-label="Toggle sidebar">
            <span className="material-symbols-outlined" style={{ fontSize: '24px', color: 'var(--nav-text)' }}>{sidebarOpen ? 'close' : 'menu'}</span>
          </button>
          <span className="font-black cursor-pointer hidden sm:inline" style={{ fontSize: '20px', letterSpacing: '-0.02em', color: 'var(--nav-text)', whiteSpace: 'nowrap' }} onClick={() => navigate('/')}>CHAT_CONSOLE</span>
          <span className="font-black cursor-pointer sm:hidden" style={{ fontSize: '16px', letterSpacing: '-0.02em', color: 'var(--nav-text)', whiteSpace: 'nowrap' }} onClick={() => navigate('/')}>EPHEMERAL</span>
          <nav className="hidden lg:flex items-center" style={{ gap: '4px', marginLeft: '24px' }}>
            <button onClick={() => navigate('/')} className="font-bold uppercase cursor-pointer" style={{ padding: '4px 12px', fontSize: '14px', color: 'var(--nav-text)' }}>Home</button>
            <button className="font-bold uppercase cursor-pointer" style={{ padding: '4px 12px', fontSize: '14px', color: 'var(--nav-text)' }}>About</button>
            <button className="font-bold uppercase cursor-pointer" style={{ padding: '4px 12px', fontSize: '14px', color: 'var(--nav-text)' }}>GitHub</button>
          </nav>
        </div>
        <NavbarActions />
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* ===== DESKTOP SIDEBAR ===== */}
        <aside className="hidden lg:flex flex-col h-full overflow-y-auto border-r-4 shrink-0" style={{ width: '280px', minWidth: '280px', backgroundColor: 'var(--sidebar-bg)', borderColor: 'var(--nav-border)' }}>
          <div style={{ padding: '16px', borderBottom: '2px solid var(--nav-border)' }}>
            <h2 className="font-black uppercase" style={{ fontSize: '18px' }}>CHANNELS</h2>
            <p style={{ fontSize: '10px', fontWeight: 700, opacity: 0.6 }}>v1.0.4-stable</p>
          </div>
          {renderChannelNav()}
          {renderRoomInfo()}
          {renderParticipants()}
          <div style={{ padding: '16px' }}>
            <button onClick={() => navigate('/create')} className="w-full bg-zinc-900 text-white font-black uppercase hover:invert active:translate-x-[2px] active:translate-y-[2px] cursor-pointer" style={{ padding: '16px', fontSize: '14px', border: 'none' }}>NEW ROOM</button>
          </div>
        </aside>

        {/* ===== MOBILE SIDEBAR OVERLAY ===== */}
        {sidebarOpen && (
          <>
            <div className="lg:hidden fixed inset-0 z-40 animate-fade-in" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} onClick={() => setSidebarOpen(false)} />
            <aside className="lg:hidden fixed top-0 left-0 z-50 h-full flex flex-col border-r-4 overflow-y-auto animate-fade-in" style={{ width: '280px', backgroundColor: 'var(--sidebar-bg)', borderColor: 'var(--nav-border)' }}>
              <button onClick={() => setSidebarOpen(false)} className="absolute border-2 cursor-pointer z-10 flex items-center justify-center" style={{ top: '16px', right: '-48px', width: '40px', height: '40px', backgroundColor: 'var(--sidebar-bg)', borderColor: 'var(--nav-border)' }}>
                <span className="material-symbols-outlined" style={{ fontSize: '20px', color: 'var(--nav-text)' }}>close</span>
              </button>
              <div style={{ padding: '16px', borderBottom: '2px solid var(--nav-border)' }}>
                <h2 className="font-black uppercase" style={{ fontSize: '18px' }}>CHANNELS</h2>
                <p style={{ fontSize: '10px', fontWeight: 700, opacity: 0.6 }}>v1.0.4-stable</p>
              </div>
              {renderChannelNav()}
              {renderRoomInfo()}
              {renderParticipants()}
              <div style={{ padding: '16px' }}>
                <button onClick={() => { navigate('/create'); setSidebarOpen(false); }} className="w-full bg-zinc-900 text-white font-black uppercase hover:invert cursor-pointer" style={{ padding: '16px', fontSize: '14px', border: 'none' }}>NEW ROOM</button>
              </div>
            </aside>
          </>
        )}

        {/* ===== CHAT AREA ===== */}
        <main className="flex-1 flex flex-col relative overflow-x-hidden" style={{ backgroundColor: 'var(--page-bg)', minWidth: 0 }}>

          {/* ===== SLIM STATUS BAR ===== */}
          <div
            className="shrink-0 flex items-center"
            style={{
              padding: '6px 12px',
              borderBottom: '2px solid var(--nav-border)',
              backgroundColor: 'var(--card-bg)',
              gap: '8px',
            }}
          >
            <span
              style={{
                width: '8px', height: '8px',
                backgroundColor: connected ? '#22c55e' : '#ef4444',
                borderRadius: '50%', flexShrink: 0,
              }}
            />
            <span className="label-caps" style={{ fontSize: '11px', whiteSpace: 'nowrap' }}>
              {roomData?.roomName || roomId}
            </span>
            <span style={{ fontSize: '11px', opacity: 0.4 }}>·</span>
            <span className="label-caps" style={{ fontSize: '10px', opacity: 0.5 }}>
              {users.length} online
            </span>
            {/* Mobile-only share button (since sidebar is hidden on mobile) */}
            <button
              onClick={() => { copyText(shareableLink); }}
              className="lg:hidden flex items-center cursor-pointer font-bold uppercase" style={{ marginLeft: 'auto', gap: '4px', fontSize: '10px', padding: '3px 8px', border: '2px solid var(--nav-border)', backgroundColor: 'transparent', color: 'var(--page-text)', flexShrink: 0 }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>share</span>
              SHARE
            </button>
          </div>

          {/* ===== MESSAGES FEED ===== */}
          <div
            className="flex-1 overflow-y-auto overflow-x-hidden flex flex-col"
            style={{ padding: '12px', gap: '16px' }}
            id="chat-messages-feed"
          >
            <style>{`
              @media (min-width: 768px) {
                #chat-messages-feed { padding: 24px 32px !important; gap: 24px !important; }
                .chat-msg-row { max-width: 70% !important; }
              }
              @media (max-width: 767px) {
                .chat-msg-row { max-width: 88% !important; }
                .code-block-wrapper { max-width: calc(100vw - 56px) !important; }
              }
            `}</style>

            {messages.length === 0 && (
              <div className="flex-1 flex items-center justify-center" style={{ opacity: 0.3 }}>
                <div className="text-center">
                  <span className="material-symbols-outlined block" style={{ fontSize: '48px', marginBottom: '8px' }}>chat_bubble_outline</span>
                  <p className="font-bold uppercase" style={{ fontSize: '14px' }}>No messages yet</p>
                </div>
              </div>
            )}

            {messages.map((msg, idx) => {
              const isMine = msg.senderName === username;
              return (
                <div
                  key={msg._id || idx}
                  className={`chat-msg-row animate-fade-in-up ${isMine ? 'self-end' : 'self-start'}`}
                  style={{ maxWidth: '85%', width: 'fit-content', minWidth: 0 }}
                >
                  {/* Name + timestamp */}
                  <div
                    className="flex items-center flex-wrap"
                    style={{ gap: '4px', marginBottom: '4px', justifyContent: isMine ? 'flex-end' : 'flex-start' }}
                  >
                    {isMine ? (
                      <>
                        <span className="label-caps" style={{ opacity: 0.4 }}>{formatTime(msg.createdAt)}</span>
                        <span className="label-caps" style={{ color: 'var(--page-text)' }}>me ({msg.senderName})</span>
                      </>
                    ) : (
                      <>
                        <span className="label-caps" style={{ color: 'var(--page-text)' }}>{msg.senderName}</span>
                        <span className="label-caps" style={{ opacity: 0.4 }}>{formatTime(msg.createdAt)}</span>
                      </>
                    )}
                  </div>

                  {/* Message Bubble */}
                  <div
                    className="border-2"
                    style={{
                      padding: msg.type === 'code' ? '0' : '12px 14px',
                      overflow: 'hidden',
                      maxWidth: '100%',
                      backgroundColor: isMine ? 'var(--bubble-mine)' : 'var(--bubble-other)',
                      borderColor: 'var(--nav-border)',
                      wordBreak: 'break-word',
                      overflowWrap: 'break-word',
                    }}
                  >
                    {msg.type === 'code' ? (
                      <div style={{ overflow: 'auto', maxWidth: '100%' }}>
                        <CodeBlock code={msg.text} language={msg.language} onCopy={() => toast.success('COPIED')} />
                      </div>
                    ) : (
                      <p
                        className={`msg-text text-on-surface ${msg.senderName.startsWith('Anonymous') && !isMine ? 'italic' : ''}`}
                        style={{ textAlign: isMine ? 'right' : 'left' }}
                      >
                        {msg.text}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Typing indicator */}
            {typingUsers.length > 0 && (
              <div className="flex items-center animate-fade-in" style={{ gap: '8px' }}>
                <div className="flex" style={{ gap: '4px' }}>
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="bg-zinc-400 animate-pulse-dot" style={{ width: '6px', height: '6px', animationDelay: `${i * 0.2}s` }} />
                  ))}
                </div>
                <span className="label-caps" style={{ fontSize: '10px', opacity: 0.6 }}>{typingUsers.join(', ')} typing...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* ===== INPUT BAR ===== */}
          <form
            onSubmit={sendMessage}
            className="shrink-0"
            style={{ borderTop: '3px solid var(--nav-border)', padding: '10px 12px', backgroundColor: 'var(--card-bg)' }}
            id="chat-input-bar"
          >
            <style>{`
              @media (min-width: 768px) { #chat-input-bar { padding: 16px !important; } }
            `}</style>
            <div className="flex flex-col" style={{ gap: '6px' }}>
              {/* Text/Code toggle + icons */}
              <div className="flex justify-between items-center" style={{ padding: '0 2px' }}>
                <div className="flex border-2" style={{ borderColor: 'var(--nav-border)' }}>
                  <button
                    type="button" onClick={() => setIsCodeMode(false)}
                    className="label-caps cursor-pointer"
                    style={{
                      padding: '4px 12px',
                      backgroundColor: !isCodeMode ? 'var(--nav-text)' : 'transparent',
                      color: !isCodeMode ? 'var(--nav-bg)' : 'var(--page-text)',
                    }}
                  >
                    Text
                  </button>
                  <button
                    type="button" onClick={() => setIsCodeMode(true)}
                    className="label-caps cursor-pointer"
                    style={{
                      padding: '4px 12px',
                      borderLeft: '2px solid var(--nav-border)',
                      backgroundColor: isCodeMode ? 'var(--nav-text)' : 'transparent',
                      color: isCodeMode ? 'var(--nav-bg)' : 'var(--page-text)',
                    }}
                  >
                    Code
                  </button>
                </div>
                <div className="flex" style={{ gap: '12px', opacity: 0.4 }}>
                  <span className="material-symbols-outlined cursor-pointer" style={{ fontSize: '22px', color: 'var(--page-text)' }}>attach_file</span>
                  <span className="material-symbols-outlined cursor-pointer" style={{ fontSize: '22px', color: 'var(--page-text)' }}>mood</span>
                </div>
              </div>

              {/* Textarea + Send */}
              <div className="flex" style={{ gap: '2px', alignItems: 'stretch', border: '2px solid var(--nav-border)', backgroundColor: 'var(--nav-text)' }}>
                <textarea
                  ref={textareaRef}
                  value={inputText}
                  onChange={(e) => { setInputText(e.target.value); handleTyping(); autoResize(); }}
                  onPaste={handlePaste}
                  onKeyDown={handleKeyDown}
                  className={`chat-textarea flex-1 ${isCodeMode ? 'code-mode' : ''}`}
                  placeholder={isCodeMode ? 'Paste or type code here...' : 'Type message...'}
                  maxLength={10000}
                  autoFocus
                  rows={1}
                  style={{ minWidth: 0 }}
                />
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="font-black uppercase cursor-pointer disabled:opacity-30"
                  style={{
                    padding: '0 20px', fontSize: '13px', letterSpacing: '0.02em',
                    border: 'none', minHeight: '48px',
                    backgroundColor: 'var(--nav-text)', color: 'var(--nav-bg)',
                  }}
                >
                  SEND
                </button>
              </div>

              {/* Hint — hide on small screens */}
              <p className="hidden sm:block" style={{ fontSize: '10px', opacity: 0.35, fontFamily: 'monospace', paddingLeft: '4px' }}>
                ENTER to send · SHIFT+ENTER for new line · Code auto-detected on paste
              </p>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};

export default ChatRoom;
