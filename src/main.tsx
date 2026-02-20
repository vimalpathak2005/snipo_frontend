// src/main.tsx - CORRECT
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* DO NOT wrap App with BrowserRouter here */}
    <App />
  </React.StrictMode>
);