import React from 'react';
import ReactDOM from 'react-dom/client'; // ← change this line
import './index.css';
import App from './App';

// ↓ new way to render the app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

