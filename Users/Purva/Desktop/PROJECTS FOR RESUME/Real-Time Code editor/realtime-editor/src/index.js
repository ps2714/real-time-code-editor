import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  // ✅ Comment out StrictMode to prevent double-invoke in development
  // <React.StrictMode>
    <App />
  // </React.StrictMode>
);

reportWebVitals();
