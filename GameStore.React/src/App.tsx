import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { GameDetailPage } from './pages/GameDetailPage';
import { AddGamePage } from './pages/AddGamePage';
import { EditGamePage } from './pages/EditGamePage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/"                  element={<HomePage />} />
            <Route path="/games/new"         element={<AddGamePage />} />
            <Route path="/games/:id"         element={<GameDetailPage />} />
            <Route path="/games/:id/edit"    element={<EditGamePage />} />
            <Route path="*"                  element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}
