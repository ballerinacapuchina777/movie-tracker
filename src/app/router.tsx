import { createBrowserRouter } from 'react-router-dom';
import { Layout } from './Layout';
import { HomePage } from '@/pages/HomePage';
import { SearchPage } from '@/pages/SearchPage';
import { MoviePage } from '@/pages/MoviePage';
import { MyListPage } from '@/pages/MyListPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'search', element: <SearchPage /> },
      { path: 'movie/:id', element: <MoviePage /> },
      { path: 'my-list', element: <MyListPage /> },
    ],
  },
]);
