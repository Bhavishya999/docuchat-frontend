import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table';
import { FileText, Trash2, CheckCircle2, ChevronLeft, ChevronRight, LayoutGrid, List } from 'lucide-react';
import type { Document, Pagination } from '../types/index';

interface Props {
  documents: Document[];
  pagination: Pagination;
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;
  error: Error | null;
  isEmpty: boolean;
  viewType: 'list' | 'grid';
  deletingId: string | null;
  validLimits: readonly number[];
  onDelete: (id: string) => void;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  onViewChange: (v: 'list' | 'grid') => void;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatTime(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000);
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return formatDate(iso);
}

function StatusBadge() {
  return (
    <span
      className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium"
      style={{ background: 'rgba(52,211,153,0.1)', color: '#34d399', border: '1px solid rgba(52,211,153,0.2)' }}
    >
      <CheckCircle2 size={10} />
      Ready
    </span>
  );
}

function FileIcon({ name }: { name: string }) {
  const isPdf = name.toLowerCase().endsWith('.pdf');
  return (
    <div
      className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
      style={{ background: isPdf ? 'rgba(239,68,68,0.1)' : 'rgba(99,102,241,0.1)' }}
    >
      <FileText size={15} style={{ color: isPdf ? '#f87171' : '#a5b4fc' }} />
    </div>
  );
}

const colHelper = createColumnHelper<Document>();

export function DocumentList({
  documents,
  pagination,
  isLoading,
  isFetching,
  isError,
  error,
  isEmpty,
  viewType,
  deletingId,
  validLimits,
  onDelete,
  onPageChange,
  onLimitChange,
  onViewChange,
}: Props) {
  const columns = [
    colHelper.accessor('name', {
      header: 'File',
      cell: info => {
        const doc = info.row.original;
        return (
          <div className="flex items-center gap-3 min-w-0">
            <FileIcon name={doc.name} />
            <div className="min-w-0">
              <p className="text-sm font-medium truncate" style={{ color: 'var(--text-1)' }} title={doc.name}>
                {doc.name}
              </p>
              <p className="text-xs" style={{ color: 'var(--text-3)' }}>
                {doc.chunks} chunk{doc.chunks !== 1 ? 's' : ''} indexed
              </p>
            </div>
          </div>
        );
      },
    }),
    colHelper.accessor('size', {
      header: 'Size',
      cell: info => (
        <span className="text-xs" style={{ color: 'var(--text-3)' }}>
          {formatBytes(info.getValue())}
        </span>
      ),
    }),
    colHelper.accessor('createdAt', {
      header: 'Uploaded',
      cell: info => (
        <span className="text-xs" style={{ color: 'var(--text-3)' }} title={formatDate(info.getValue())}>
          {formatTime(info.getValue())}
        </span>
      ),
    }),
    colHelper.accessor('status', {
      header: 'Status',
      cell: () => <StatusBadge />,
    }),
    colHelper.display({
      id: 'actions',
      header: '',
      cell: info => (
        <button
          onClick={() => onDelete(info.row.original.id)}
          disabled={deletingId === info.row.original.id}
          aria-label={`Delete ${info.row.original.name}`}
          className="flex items-center gap-1 text-xs font-medium transition-all disabled:opacity-40 disabled:cursor-not-allowed px-2 py-1.5 rounded-lg"
          style={{ color: '#6b6b8a' }}
          onMouseEnter={e => {
            const b = e.currentTarget as HTMLButtonElement;
            b.style.color = '#f87171';
            b.style.background = 'rgba(248,113,113,0.08)';
          }}
          onMouseLeave={e => {
            const b = e.currentTarget as HTMLButtonElement;
            b.style.color = '#6b6b8a';
            b.style.background = 'transparent';
          }}
        >
          {deletingId === info.row.original.id
            ? <span className="animate-spin inline-block text-xs">⟳</span>
            : <Trash2 size={13} />}
        </button>
      ),
    }),
  ];

  const table = useReactTable({
    data: documents,
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    pageCount: pagination.totalPages,
  });

  if (isLoading) {
    return (
      <div className="p-5 space-y-3">
        {[1, 2, 3].map(i => (
          <div key={i} className="flex items-center gap-3 h-14 px-2">
            <div className="w-8 h-8 rounded-lg skeleton flex-shrink-0" />
            <div className="flex-1 space-y-1.5">
              <div className="h-3 rounded-full skeleton w-2/5" />
              <div className="h-2.5 rounded-full skeleton w-1/5" />
            </div>
            <div className="h-3 rounded-full skeleton w-12" />
            <div className="h-3 rounded-full skeleton w-16" />
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-8 flex flex-col items-center gap-3 text-center">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
          style={{ background: 'rgba(248,113,113,0.1)' }}>⚠</div>
        <p className="text-sm" style={{ color: '#f87171' }}>
          {error?.message ?? 'Failed to load documents'}
        </p>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="p-12 flex flex-col items-center gap-3 text-center">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
          style={{ background: 'var(--bg-raised)' }}>
          <FileText size={24} style={{ color: 'var(--text-4)' }} />
        </div>
        <div>
          <p className="text-sm font-medium" style={{ color: 'var(--text-3)' }}>No documents yet</p>
          <p className="text-xs mt-1" style={{ color: 'var(--text-4)' }}>Upload a PDF or text file above to get started</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-5 py-3" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="flex items-center gap-2">
          <span className="text-xs" style={{ color: 'var(--text-3)' }}>Show</span>
          <select
            value={pagination.limit}
            onChange={e => onLimitChange(Number(e.target.value))}
            className="text-xs rounded-lg px-2 py-1 border-0 outline-none"
            style={{ background: 'var(--bg-hover)', color: 'var(--text-2)' }}
          >
            {validLimits.map(l => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
          <span className="text-xs" style={{ color: '#4b4b6a' }}>per page</span>
        </div>

        <div className="flex gap-1">
          {(['list', 'grid'] as const).map(v => (
            <button
              key={v}
              onClick={() => onViewChange(v)}
              aria-label={`${v} view`}
              className="p-1.5 rounded-lg transition-all"
              style={{
                background: viewType === v ? 'rgba(99,102,241,0.15)' : 'transparent',
                color: viewType === v ? '#818cf8' : 'var(--text-3)',
                border: viewType === v ? '1px solid rgba(99,102,241,0.25)' : '1px solid transparent',
              }}
            >
              {v === 'list' ? <List size={14} /> : <LayoutGrid size={14} />}
            </button>
          ))}
        </div>
      </div>

      {/* Fetching progress bar */}
      {isFetching && (
        <div className="h-0.5 overflow-hidden" style={{ background: 'rgba(99,102,241,0.1)' }}>
          <div className="h-full" style={{ background: 'linear-gradient(90deg, transparent, #6366f1, transparent)', backgroundSize: '200% 100%', animation: 'shimmer 1.4s ease infinite' }} />
        </div>
      )}

      {/* Grid view */}
      {viewType === 'grid' ? (
        <div className="p-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {documents.map(doc => (
            <div
              key={doc.id}
              className="group rounded-xl p-3.5 relative transition-all"
              style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--border-hi)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
            >
              <div className="flex items-start gap-2.5 mb-3">
                <FileIcon name={doc.name} />
                <span className="text-sm font-medium truncate leading-tight pt-0.5" style={{ color: 'var(--text-2)' }} title={doc.name}>
                  {doc.name}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="text-xs" style={{ color: 'var(--text-3)' }}>{formatBytes(doc.size)}</p>
                  <p className="text-xs" style={{ color: 'var(--text-4)' }}>{formatTime(doc.createdAt)}</p>
                </div>
                <StatusBadge />
              </div>
              <button
                onClick={() => onDelete(doc.id)}
                disabled={deletingId === doc.id}
                className="absolute top-2.5 right-2.5 p-1 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                style={{ color: '#f87171', background: 'rgba(248,113,113,0.1)' }}
                aria-label={`Delete ${doc.name}`}
              >
                {deletingId === doc.id
                  ? <span className="text-xs animate-spin inline-block">⟳</span>
                  : <Trash2 size={12} />}
              </button>
            </div>
          ))}
        </div>
      ) : (
        /* TanStack Table — list view */
        <table className="w-full">
          <thead>
            {table.getHeaderGroups().map(hg => (
              <tr key={hg.id} style={{ borderBottom: '1px solid var(--border)' }}>
                {hg.headers.map(header => (
                  <th
                    key={header.id}
                    className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider"
                    style={{ color: 'var(--text-4)' }}
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map(row => (
              <tr
                key={row.id}
                className="transition-colors"
                style={{ borderBottom: '1px solid var(--border)' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg-raised)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                {row.getVisibleCells().map(cell => (
                  <td
                    key={cell.id}
                    className="px-5 py-3.5"
                    style={{ width: cell.column.id === 'actions' ? 48 : cell.column.id === 'status' ? 100 : cell.column.id === 'size' ? 90 : cell.column.id === 'createdAt' ? 110 : undefined }}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div
          className="flex items-center justify-between px-5 py-3"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <span className="text-xs" style={{ color: 'var(--text-3)' }}>
            {pagination.total} document{pagination.total !== 1 ? 's' : ''}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => onPageChange(pagination.page - 1)}
              disabled={pagination.page <= 1}
              className="p-1.5 rounded-lg transition-all disabled:opacity-30"
              style={{ background: 'var(--bg-raised)', color: 'var(--text-2)', border: '1px solid var(--border)' }}
              aria-label="Previous page"
            >
              <ChevronLeft size={14} />
            </button>
            <span className="text-xs px-2" style={{ color: 'var(--text-3)' }}>
              {pagination.page} / {pagination.totalPages}
            </span>
            <button
              onClick={() => onPageChange(pagination.page + 1)}
              disabled={pagination.page >= pagination.totalPages}
              className="p-1.5 rounded-lg transition-all disabled:opacity-30"
              style={{ background: 'var(--bg-raised)', color: 'var(--text-2)', border: '1px solid var(--border)' }}
              aria-label="Next page"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
