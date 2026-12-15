import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Office } from '../pages/Office';
import '../shared/styles/base.css';
import '../shared/styles/office.css';
import { configureOffline } from './offline';
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Office />
  </StrictMode>,
);
void configureOffline().catch((error) => console.warn('Offline caching unavailable.', error));
