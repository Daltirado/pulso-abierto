
import { Routes, Route } from 'react-router-dom'
import AppLayout from './components/ui/AppLayout'
import ConsultationPage from './pages/ConsultationPage'
import CryptoDetailPage from './pages/CryptoDetailPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<ConsultationPage />} />

        <Route
          path="/criptomonedas/:id"
          element={<CryptoDetailPage />}
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AppLayout>
  )
}

export default App
