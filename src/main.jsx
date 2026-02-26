
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

console.log('Main: Script executing...');
const rootElement = document.getElementById('root');
console.log('Main: Root element:', rootElement);

if (rootElement) {
  try {
    const root = ReactDOM.createRoot(rootElement);
    console.log('Main: Creating root...');
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    );
    console.log('Main: Render called.');
  } catch (e) {
    console.error('Main: Render CRASHED:', e);
  }
} else {
  console.error('Main: Root element not found during mount!');
}
