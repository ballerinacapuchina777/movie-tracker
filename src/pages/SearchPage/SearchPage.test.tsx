// @vitest-environment jsdom
import { afterEach, expect, test, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { searchMovies } from '@/shared/api/endpoints';
import { MoviePage } from '@/pages/MoviePage';
import { SearchPage } from './SearchPage';

vi.mock('@/shared/api/endpoints', () => ({
  searchMovies: vi.fn(),
  getMovieDetails: async () => ({ ...movie, genres: [], runtime: 86 }),
  getMovieCredits: async () => ({ id: 3, cast: [] }),
}));

const movie = {
  id: 3,
  title: 'Тоторо',
  release_date: '1988-04-16',
  poster_path: null,
  backdrop_path: null,
  overview: '',
  genre_ids: [],
  vote_average: 8,
  vote_count: 20,
};

function openPage(path = '/search') {
  vi.mocked(searchMovies).mockResolvedValue({
    results: [movie],
    page: 1,
    total_results: 1,
    total_pages: 1,
  });
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity } },
  });
  const router = createMemoryRouter(
    [
      { path: '/', element: <p>Главная</p> },
      { path: '/search', element: <SearchPage /> },
      { path: '/movie/:id', element: <MoviePage /> },
    ],
    { initialEntries: [path] },
  );
  render(
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
  return router;
}

const input = () => screen.getByRole<HTMLInputElement>('textbox', { name: 'Поиск фильмов' });
const type = (value: string) => fireEvent.change(input(), { target: { value } });

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.clearAllMocks();
});

test('короткий запрос не отправляется, после быстрого ввода поиск ждет 400 мс', async () => {
  vi.useFakeTimers();
  openPage();
  type('Т');
  expect(screen.getByText(/один символ/)).toBeTruthy();
  await act(() => vi.advanceTimersByTimeAsync(500));
  type('Тот');
  type('Тоторо');
  expect(screen.queryByText(/Введите/)).toBeNull();
  await act(() => vi.advanceTimersByTimeAsync(399));
  expect(searchMovies).not.toHaveBeenCalled();
  await act(() => vi.advanceTimersByTimeAsync(1));
  expect(searchMovies).toHaveBeenCalledExactlyOnceWith('Тоторо');
});

test('изменение запроса сразу скрывает предыдущий фильм', async () => {
  openPage('/search?q=Тоторо');
  await screen.findByText('Тоторо');
  type('Дюна');
  expect(screen.queryByText('Тоторо')).toBeNull();
});

test('очистка скрывает результаты и сохраняет остальные параметры URL', async () => {
  const router = openPage('/search?lang=ru&q=Тоторо');
  await screen.findByText('Тоторо');
  type('');
  expect(screen.queryByText('Тоторо')).toBeNull();
  expect(router.state.location.search).toBe('?lang=ru');
});

test('ошибка старого запроса исчезает при новом вводе', async () => {
  vi.mocked(searchMovies).mockRejectedValueOnce(new Error('Offline'));
  openPage('/search?q=Тоторо');
  await screen.findByText(/Не удалось выполнить поиск/);
  type('Дюна');
  expect(screen.queryByText(/Не удалось выполнить поиск/)).toBeNull();
});

test('ссылка восстанавливает строку поиска со спецсимволами', () => {
  openPage('/search?q=A%26B%2B');
  expect(input().value).toBe('A&B+');
});

test('кнопка «Назад» возвращает к введенному запросу без лишних записей истории', async () => {
  const router = openPage();
  type('Тоторо');
  expect(router.state.historyAction).toBe('REPLACE');
  expect(new URLSearchParams(router.state.location.search).get('q')).toBe('Тоторо');
  fireEvent.click(await screen.findByText('Тоторо'));
  fireEvent.click(await screen.findByRole('button', { name: /Назад/ }));
  await screen.findByText('Тоторо');
  expect(input().value).toBe('Тоторо');
});

test('при прямом открытии фильма можно перейти на главную', async () => {
  openPage('/movie/3');
  fireEvent.click(await screen.findByRole('button', { name: /Назад/ }));
  expect(await screen.findByText('Главная')).toBeTruthy();
});
