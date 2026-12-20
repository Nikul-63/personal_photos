import React from 'react';
import {Toaster} from 'react-hot-toast';
import { Navigate, Route, Routes } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import AppLayout from './components/layout/AppLayout';
import PhotosPage from './pages/PhotosPage';
import AlbumPage from './pages/AlbumsPage';
import FavoritesPage from './pages/FavoritesPage';
import AlbumDetailPage from './pages/AlbumsDetailPage';
import TrashPage from './pages/TrashPage';

const App = () => {
  return (
    <div>
      <Toaster position="bottom-right" />
      <Routes>
        <Route path="/login" element={<AuthPage/>} />

        {/* Protected Route */}
        <Route element={<AppLayout/>}>
          <Route path="/" element={<PhotosPage/>} />
          <Route path="/favorites" element={<FavoritesPage/>} />
          <Route path="/albums" element={<AlbumPage/>} />
          <Route path="/albums/:id" element={<AlbumDetailPage/>} />
          <Route path="/trash" element={<TrashPage/>} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App;