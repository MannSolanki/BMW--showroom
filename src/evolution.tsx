import React from 'react';
import ReactDOM from 'react-dom/client';
import { EvolutionPage } from '@/pages/EvolutionPage';
import './styles/global.css';
import './styles/bmw-effects.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <EvolutionPage />
  </React.StrictMode>,
);
