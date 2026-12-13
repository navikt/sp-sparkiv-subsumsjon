import './index.css';

import { StrictMode } from 'react';

import '@navikt/ds-css';
import { createRoot } from 'react-dom/client';

import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <App />
    </StrictMode>,
);
