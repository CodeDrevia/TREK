import React, { Suspense, useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router'
import { TranslationProvider } from './i18n'
import { useAuthStore } from './store/authStore'
import { lazyWithRetry } from './utils/lazyWithRetry'
import { START_DESTINATION_ROUTE } from './utils/startDestination'
import './index.css'
import '@fontsource/poppins/300.css'
import '@fontsource/poppins/400.css'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/600.css'
import '@fontsource/poppins/700.css'
import '@fontsource/museomoderno/400.css'
import '@fontsource/museomoderno/700.css'
import '@fontsource/museomoderno/800.css'

const LoginPage = lazyWithRetry(() => import('./pages/LoginPage'))
const ForgotPasswordPage = lazyWithRetry(() => import('./pages/ForgotPasswordPage'))
const ResetPasswordPage = lazyWithRetry(() => import('./pages/ResetPasswordPage'))
const NativeHandoffPage = lazyWithRetry(() => import('./pages/NativeHandoffPage'))
const OAuthAuthorizePage = lazyWithRetry(() => import('./pages/OAuthAuthorizePage'))

function AuthRoute({ children, redirectAuthed = false }: { children: React.ReactNode; redirectAuthed?: boolean }) {
  const location = useLocation()
  const [wasAuthenticated] = useState(() => useAuthStore.getState().isAuthenticated)
  if (redirectAuthed && wasAuthenticated && !location.search) {
    return <Navigate to={START_DESTINATION_ROUTE} replace />
  }
  return children
}

function NativeHandoffRoute() {
  useEffect(() => {
    void useAuthStore.getState().loadUser()
  }, [])
  return <NativeHandoffPage />
}

function AppHandoff() {
  React.useEffect(() => {
    // Auth forms can navigate to the signed-in app after success. Reloading at
    // that boundary lets the entrypoint select the full application graph.
    window.location.reload()
  }, [])
  return null
}

export default function AuthApp() {
  return (
    <BrowserRouter>
      <TranslationProvider>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/login" element={<AuthRoute redirectAuthed><LoginPage /></AuthRoute>} />
            <Route path="/register" element={<AuthRoute redirectAuthed><LoginPage /></AuthRoute>} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route path="/native-handoff" element={<NativeHandoffRoute />} />
            <Route path="/oauth/consent" element={<OAuthAuthorizePage />} />
            <Route path="*" element={<AppHandoff />} />
          </Routes>
        </Suspense>
      </TranslationProvider>
    </BrowserRouter>
  )
}
