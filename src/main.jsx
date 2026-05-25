import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

// Renderização final
const root = createRoot(document.getElementById('root'));

root.render(
  <StrictMode>
    <App isLoggedIn={true} /> 
  </StrictMode>
);