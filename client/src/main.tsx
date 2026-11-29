import React, { Suspense } from 'react'
import ReactDOM from 'react-dom/client'

const isAuthPath = /^\/(login|register|forgot-password|reset-password|native-handoff|oauth\/consent)\/?$/.test(window.location.pathname)
const entry = isAuthPath
  ? import('./AuthApp')
  : import('./AppEntrypoint')

void entry.then(({ default: Root }) => {
  const root = document.getElementById('root')
  if (!root) throw new Error('Missing #root element')
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <Suspense fallback={null}><Root /></Suspense>
    </React.StrictMode>,
  )
})
