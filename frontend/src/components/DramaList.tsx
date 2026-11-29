import type { Drama } from '../types/drama';

interface DramaListProps {
  dramas: Drama[];
  loading: boolean;
  deletingId: number | null;
  editingId: number | null;
  onEdit: (drama: Drama) => void;
  onDelete: (drama: Drama) => void;
}

export function DramaList({
  dramas,
  loading,
  deletingId,
  editingId,
  onEdit,
  onDelete,
}: DramaListProps) {
  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
        <p className="text-sm font-medium text-slate-600">
          Memuat daftar drama dari server...
        </p>
      </div>
    );
  }

  if (dramas.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-sm">
        <p className="text-base font-semibold text-slate-800">
          Belum ada data drama
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Tambahkan drama Korea pertamamu menggunakan form di samping.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {dramas.map((drama) => {
        const isDeleting = deletingId === drama.id;
        const isEditing = editingId === drama.id;

        return (
          <article
            key={drama.id}
            className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-sm transition ${
              isEditing
                ? 'border-amber-400 ring-2 ring-amber-400/20'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <div>
              <div className="mb-3 flex items-start justify-between gap-3">
                <h3 className="text-base font-bold leading-snug text-slate-900 sm:text-lg">
                  {drama.title}
                </h3>
                <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                  {drama.episodes} Eps
                </span>
              </div>

              <p className="mb-4 text-sm leading-relaxed text-slate-600">
                {drama.description}
              </p>

              <blockquote className="mb-5 rounded-xl border-l-4 border-indigo-400 bg-slate-50 px-3.5 py-2.5 text-sm italic text-slate-700">
                &ldquo;{drama.quote}&rdquo;
              </blockquote>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => onEdit(drama)}
                disabled={isDeleting}
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50 sm:text-sm"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => onDelete(drama)}
                disabled={isDeleting}
                className="inline-flex items-center justify-center rounded-lg bg-red-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
              >
                {isDeleting ? 'Menghapus...' : 'Hapus'}
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
