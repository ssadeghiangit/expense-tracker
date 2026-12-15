import { BrowserRouter, Routes, Route } from 'react-router-dom'

import MainLayout from './layouts/MainLayout/MainLayout'
import Expenses from "./pages/Expenses/Expenses"
import NotFound from './pages/NotFound/NotFound'
import Dashboard from './pages/Dashboard/Dashboard'



function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route
            path="/dashboard"
            element={<Dashboard />} />
          <Route
            path="/expenses"
            element={<Expenses />} />
          <Route
            path='*'
            element={<NotFound />} />
        </Route>

      </Routes>
   

    </BrowserRouter>
  )
}

export default App
