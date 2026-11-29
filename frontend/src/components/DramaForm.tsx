import { useEffect, useState, type FormEvent } from 'react';
import type { Drama, DramaInput } from '../types/drama';

interface DramaFormProps {
  editingDrama: Drama | null;
  submitting: boolean;
  onSubmit: (payload: DramaInput) => Promise<boolean>;
  onCancelEdit: () => void;
}

const initialFormState = {
  title: '',
  episodes: '',
  description: '',
  quote: '',
};

export function DramaForm({
  editingDrama,
  submitting,
  onSubmit,
  onCancelEdit,
}: DramaFormProps) {
  const [form, setForm] = useState(initialFormState);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (editingDrama) {
      setForm({
        title: editingDrama.title,
        episodes: String(editingDrama.episodes),
        description: editingDrama.description,
        quote: editingDrama.quote,
      });
      setValidationError(null);
    } else {
      setForm(initialFormState);
      setValidationError(null);
    }
  }, [editingDrama]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setValidationError(null);

    const title = form.title.trim();
    const description = form.description.trim();
    const quote = form.quote.trim();
    const episodes = Number(form.episodes);

    if (!title || !form.episodes.trim() || !description || !quote) {
      setValidationError(
        'Semua kolom (judul, episode, deskripsi, quote) wajib diisi.'
      );
      return;
    }

    if (Number.isNaN(episodes) || episodes <= 0) {
      setValidationError('Jumlah episode harus berupa angka positif.');
      return;
    }

    const success = await onSubmit({ title, episodes, description, quote });
    if (success && !editingDrama) {
      setForm(initialFormState);
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            {editingDrama ? 'Edit Drama' : 'Tambah Drama Baru'}
          </h2>
          <p className="text-sm text-slate-500">
            {editingDrama
              ? `Mengubah data "${editingDrama.title}"`
              : 'Lengkapi detail drama Korea favoritmu.'}
          </p>
        </div>
        {editingDrama && (
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
            Mode Edit
          </span>
        )}
      </div>

      {validationError && (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {validationError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="title"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Judul Drama
          </label>
          <input
            id="title"
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Contoh: Crash Landing on You"
            disabled={submitting}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:bg-slate-100"
          />
        </div>

        <div>
          <label
            htmlFor="episodes"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Jumlah Episode
          </label>
          <input
            id="episodes"
            type="number"
            min={1}
            value={form.episodes}
            onChange={(e) => setForm({ ...form, episodes: e.target.value })}
            placeholder="Contoh: 16"
            disabled={submitting}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:bg-slate-100"
          />
        </div>

        <div>
          <label
            htmlFor="description"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Deskripsi
          </label>
          <textarea
            id="description"
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Ringkasan singkat alur cerita..."
            disabled={submitting}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:bg-slate-100"
          />
        </div>

        <div>
          <label
            htmlFor="quote"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Quote Ikonik
          </label>
          <textarea
            id="quote"
            rows={2}
            value={form.quote}
            onChange={(e) => setForm({ ...form, quote: e.target.value })}
            placeholder="Kutipan favorit dari drama ini..."
            disabled={submitting}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:bg-slate-100"
          />
        </div>

        <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex flex-1 items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting
              ? 'Menyimpan...'
              : editingDrama
                ? 'Simpan Perubahan'
                : 'Tambah Drama'}
          </button>

          {editingDrama && (
            <button
              type="button"
              onClick={onCancelEdit}
              disabled={submitting}
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 disabled:opacity-60"
            >
              Batal
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
