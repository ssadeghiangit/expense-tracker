import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { TransactionProvider } from './context/TransactionContext'
import MainLayout from './layouts/MainLayout/MainLayout'
import Expenses from './pages/Expenses/Expenses'
import NotFound from './pages/NotFound/NotFound'
import Dashboard from './pages/Dashboard/Dashboard'

function App() {
  return (
    <BrowserRouter>
      <TransactionProvider>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/expenses" element={<Expenses />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </TransactionProvider>
    </BrowserRouter>
  )
}

export default App
