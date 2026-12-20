import React from 'react';
import {Toaster} from 'react-hot-toast';
import { Route, Routes } from 'react-router-dom';
import AuthPage from './pages/AuthPage';

const App = () => {
  return (
    <div>
      <Toaster position="bottom-right" />
      <Routes>
        <Route path="/login" element={<AuthPage/>} />
      </Routes>
      <h1>Govind Dabhi</h1>
    </div>
  )
}

export default App;