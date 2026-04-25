import { tmdbFetch } from './tmdbClient';
import type { Movie, MovieDetails, Credits, SearchResponse } from './types';

const LANG = 'ru-RU';

export const getTrending = (): Promise<SearchResponse<Movie>> =>
  tmdbFetch<SearchResponse<Movie>>('/trending/movie/week', { language: LANG });

export const searchMovies = (query: string): Promise<SearchResponse<Movie>> =>
  tmdbFetch<SearchResponse<Movie>>('/search/movie', { query, language: LANG });

export const getMovieDetails = (id: number): Promise<MovieDetails> =>
  tmdbFetch<MovieDetails>(`/movie/${id}`, { language: LANG });

export const getMovieCredits = (id: number): Promise<Credits> =>
  tmdbFetch<Credits>(`/movie/${id}/credits`, { language: LANG });
