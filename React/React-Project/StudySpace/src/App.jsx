import ToastContainer from './components/ToastContainer'
import { AuthProvider } from './context/AuthContext'
import { StudyProvider } from './context/StudyContext'
import { ToastProvider } from './context/ToastContext'
import AppRoutes from './routes/AppRoutes'

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <StudyProvider>
          <AppRoutes />
          <ToastContainer />
        </StudyProvider>
      </AuthProvider>
    </ToastProvider>
  )
}
