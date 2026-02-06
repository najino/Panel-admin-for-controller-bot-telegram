import React, { Suspense } from 'react'
import ReactDOM from 'react-dom/client'
import './lib/i18n';
import App from './App.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Suspense fallback={<div className="flex h-screen w-screen items-center justify-center">Loading...</div>}>
      <App />
    </Suspense>
  </React.StrictMode>,
)
