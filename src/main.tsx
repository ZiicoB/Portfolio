import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import './case-editorial.css';
import './theme-andy.css';
import './unslop.css';
import './interactions.css';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode><App /></React.StrictMode>
);
