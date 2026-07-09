import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { AuthProvider } from './stores/authStore'
import AppRoutes from './AppRoutes'
import ThemeProviderCustom from './lib/muiTheme'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProviderCustom>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </ThemeProviderCustom>
  </StrictMode>,
)
