import { FileText, Database } from 'lucide-react';
import { UploadZone } from '../components/UploadZone';
import { DocumentList } from '../components/DocumentList';
import { useDocuments } from '../hooks/useDocuments';
import { useDeleteDocument } from '../hooks/useDeleteDocument';
import { useDocumentParams } from '../hooks/useDocumentParams';

export function DocumentsPage() {
  const { page, limit, viewType, setPage, setLimit, setViewType, VALID_LIMITS } = useDocumentParams();
  const { documents, pagination, isLoading, isFetching, isError, error, isEmpty } = useDocuments(page, limit);
  const { remove, deletingId } = useDeleteDocument();

  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{ background: 'var(--bg-base)' }}>
      {/* Page header */}
      <div
        className="flex-shrink-0 px-8 py-6"
        style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border)' }}
      >
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.2)' }}>
                <FileText size={16} style={{ color: '#818cf8' }} />
              </div>
              <h1 className="text-xl font-bold" style={{ color: 'var(--text-1)' }}>Documents</h1>
            </div>
            <p className="text-sm" style={{ color: 'var(--text-3)' }}>
              Upload and manage your knowledge base · PDF and TXT supported
            </p>
          </div>
          {!isLoading && pagination.total > 0 && (
            <div
              className="flex items-center gap-2 px-3 py-2 rounded-xl"
              style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)' }}
            >
              <Database size={13} style={{ color: 'var(--text-3)' }} />
              <span className="text-xs font-medium" style={{ color: 'var(--text-2)' }}>
                {pagination.total} file{pagination.total !== 1 ? 's' : ''}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-8 py-6 space-y-5">
        {/* Upload zone */}
        <UploadZone />

        {/* Document library */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)' }}
        >
          <div
            className="px-5 py-3.5"
            style={{ borderBottom: '1px solid var(--border)' }}
          >
            <h2 className="text-sm font-semibold" style={{ color: 'var(--text-1)' }}>
              Library
            </h2>
          </div>

          <DocumentList
            documents={documents}
            pagination={pagination}
            isLoading={isLoading}
            isFetching={isFetching}
            isError={isError}
            error={error}
            isEmpty={isEmpty}
            viewType={viewType}
            deletingId={deletingId}
            validLimits={VALID_LIMITS}
            onDelete={remove}
            onPageChange={setPage}
            onLimitChange={setLimit}
            onViewChange={setViewType}
          />
        </div>
      </div>
    </div>
  );
}
