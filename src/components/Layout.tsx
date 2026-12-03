import { Link, Outlet, useRouterState, useNavigate } from '@tanstack/react-router';
import { FileText, MessageSquare, LogOut, Zap } from 'lucide-react';
import { useDocuments } from '../hooks/useDocuments';

interface NavItemProps {
  to: string;
  label: string;
  icon: React.ReactNode;
  badge?: number | null;
}

function NavItem({ to, label, icon, badge }: NavItemProps) {
  const { location } = useRouterState();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className="relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all"
      style={{
        background: isActive ? 'rgba(99,102,241,0.12)' : 'transparent',
        color: isActive ? '#818cf8' : 'var(--text-3)',
        border: isActive ? '1px solid rgba(99,102,241,0.2)' : '1px solid transparent',
      }}
      onMouseEnter={e => {
        if (!isActive) {
          (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-2)';
          (e.currentTarget as HTMLAnchorElement).style.background = 'var(--bg-hover)';
        }
      }}
      onMouseLeave={e => {
        if (!isActive) {
          (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-3)';
          (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
        }
      }}
    >
      <span className="flex-shrink-0">{icon}</span>
      {label}
      {badge != null && badge > 0 && (
        <span
          className="ml-auto text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full"
          style={{ background: 'var(--primary)', color: '#fff', fontSize: '10px' }}
        >
          {badge > 99 ? '99+' : badge}
        </span>
      )}
    </Link>
  );
}

export function Layout() {
  const navigate = useNavigate();
  const { pagination, isLoading } = useDocuments(1, 1);
  const docCount = isLoading ? null : pagination.total;

  function handleLogout() {
    localStorage.removeItem('docuchat_session');
    navigate({ to: '/login' });
  }

  return (
    <div className="flex flex-col h-screen" style={{ background: 'var(--bg-deep)' }}>
      {/* Top bar */}
      <header
        className="flex-shrink-0 flex items-center justify-between px-5"
        style={{
          height: '52px',
          background: 'var(--bg-surface)',
          borderBottom: '1px solid var(--border)',
          backdropFilter: 'blur(12px)',
        }}
      >
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', boxShadow: '0 0 16px rgba(99,102,241,0.35)' }}
          >
            <Zap size={14} style={{ color: '#fff' }} strokeWidth={2.5} />
          </div>
          <span className="text-sm font-bold tracking-tight" style={{ color: 'var(--text-1)' }}>
            DocuChat
          </span>
          <span
            className="text-xs font-medium px-1.5 py-0.5 rounded-md hidden sm:inline"
            style={{ background: 'rgba(99,102,241,0.12)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.2)' }}
          >
            RAG
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-1">
          <NavItem
            to="/"
            label="Documents"
            icon={<FileText size={15} />}
            badge={docCount}
          />
          <NavItem
            to="/chat"
            label="Chat"
            icon={<MessageSquare size={15} />}
          />
        </nav>

        {/* Sign out */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all"
          style={{ color: 'var(--text-3)', border: '1px solid transparent' }}
          onMouseEnter={e => {
            const b = e.currentTarget as HTMLButtonElement;
            b.style.color = 'var(--danger)';
            b.style.background = 'rgba(248,113,113,0.07)';
            b.style.borderColor = 'rgba(248,113,113,0.18)';
          }}
          onMouseLeave={e => {
            const b = e.currentTarget as HTMLButtonElement;
            b.style.color = 'var(--text-3)';
            b.style.background = 'transparent';
            b.style.borderColor = 'transparent';
          }}
        >
          <LogOut size={13} />
          <span className="hidden sm:inline">Sign out</span>
        </button>
      </header>

      {/* Page content */}
      <main className="flex-1 min-h-0 overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
}
