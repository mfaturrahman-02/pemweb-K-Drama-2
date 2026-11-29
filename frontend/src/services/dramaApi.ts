import type { Drama, DramaInput } from '../types/drama';

const API_BASE_URL =
  import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api/dramas';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  let response: Response;

  try {
    response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
      },
      ...options,
    });
  } catch {
    throw new Error(
      'Gagal terhubung ke server backend. Pastikan server Express berjalan di http://localhost:3000.'
    );
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      data && typeof data === 'object' && 'message' in data && typeof data.message === 'string'
        ? data.message
        : `Permintaan gagal dengan status ${response.status}`;
    throw new Error(message);
  }

  return data as T;
}

export function fetchDramas(): Promise<Drama[]> {
  return request<Drama[]>(API_BASE_URL);
}

export function createDrama(payload: DramaInput): Promise<Drama> {
  return request<Drama>(API_BASE_URL, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateDrama(id: number, payload: DramaInput): Promise<Drama> {
  return request<Drama>(`${API_BASE_URL}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function deleteDrama(id: number): Promise<Drama> {
  return request<Drama>(`${API_BASE_URL}/${id}`, {
    method: 'DELETE',
  });
}
