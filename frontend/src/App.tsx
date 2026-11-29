import { useCallback, useEffect, useState } from 'react';
import { DramaForm } from './components/DramaForm';
import { DramaList } from './components/DramaList';
import {
  createDrama,
  deleteDrama,
  fetchDramas,
  updateDrama,
} from './services/dramaApi';
import type { Drama, DramaInput } from './types/drama';

export function App() {
  const [dramas, setDramas] = useState<Drama[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [editingDrama, setEditingDrama] = useState<Drama | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const loadDramas = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchDramas();
      setDramas(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Gagal memuat daftar drama.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDramas();
  }, [loadDramas]);

  const handleSubmit = async (payload: DramaInput): Promise<boolean> => {
    setSubmitting(true);
    setError(null);
    setSuccessMessage(null);

    try {
      if (editingDrama) {
        await updateDrama(editingDrama.id, payload);
        setSuccessMessage(`Drama "${payload.title}" berhasil diperbarui.`);
        setEditingDrama(null);
      } else {
        await createDrama(payload);
        setSuccessMessage(`Drama "${payload.title}" berhasil ditambahkan.`);
      }
      await loadDramas();
      return true;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Gagal menyimpan data drama.'
      );
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (drama: Drama) => {
    const confirmed = window.confirm(
      `Apakah kamu yakin ingin menghapus "${drama.title}"?`
    );
    if (!confirmed) return;

    setDeletingId(drama.id);
    setError(null);
    setSuccessMessage(null);

    try {
      await deleteDrama(drama.id);
      if (editingDrama?.id === drama.id) {
        setEditingDrama(null);
      }
      setSuccessMessage(`Drama "${drama.title}" berhasil dihapus.`);
      await loadDramas();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Gagal menghapus data drama.'
      );
    } finally {
      setDeletingId(null);
    }
  };

  const handleEdit = (drama: Drama) => {
    setEditingDrama(drama);
    setError(null);
    setSuccessMessage(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Koleksi K-Drama
            </h1>
            <p className="text-sm text-slate-500">
              React + Tailwind CSS &rarr; Express + Prisma &rarr; Neon PostgreSQL
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
              Total: {dramas.length} Drama
            </span>
            <button
              type="button"
              onClick={() => void loadDramas()}
              disabled={loading}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            >
              Muat Ulang
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {error && (
          <div
            role="alert"
            className="mb-6 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            <div>
              <p className="font-semibold">Terjadi Kesalahan</p>
              <p className="mt-0.5">{error}</p>
            </div>
            <button
              type="button"
              onClick={() => setError(null)}
              className="shrink-0 rounded-md px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
            >
              Tutup
            </button>
          </div>
        )}

        {successMessage && (
          <div
            role="status"
            className="mb-6 flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
          >
            <p className="font-medium">{successMessage}</p>
            <button
              type="button"
              onClick={() => setSuccessMessage(null)}
              className="shrink-0 rounded-md px-2 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-100"
            >
              Tutup
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4 lg:sticky lg:top-6">
            <DramaForm
              editingDrama={editingDrama}
              submitting={submitting}
              onSubmit={handleSubmit}
              onCancelEdit={() => setEditingDrama(null)}
            />
          </div>

          <section className="lg:col-span-8">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                Daftar Drama
              </h2>
            </div>
            <DramaList
              dramas={dramas}
              loading={loading}
              deletingId={deletingId}
              editingId={editingDrama?.id ?? null}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
