const rawToken = import.meta.env.VITE_TMDB_TOKEN;

if (!rawToken) {
  throw new Error(
    '[Movie Tracker] VITE_TMDB_TOKEN не задан.\n' +
      'Создай файл .env.local и добавь: VITE_TMDB_TOKEN=твой_токен\n' +
      'Токен доступен на: https://www.themoviedb.org/settings/api',
  );
}

const token: string = rawToken;
const BASE_URL = 'https://api.themoviedb.org/3';

export async function tmdbFetch<T>(
  path: string,
  params?: Record<string, string>,
): Promise<T> {
  const url = new URL(`${BASE_URL}${path}`);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, value);
    });
  }

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`TMDB API error: ${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<T>;
}
