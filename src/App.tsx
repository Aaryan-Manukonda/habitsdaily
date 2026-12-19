import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import LandingPage from './pages/LandingPage'
import MedicinesPage from './pages/MedicinesPage'
import SignInPage from './pages/SignInPage'
import TodayPage from './pages/TodayPage'
import WaterPage from './pages/WaterPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/app" element={<TodayPage />} />
          <Route path="/app/water" element={<WaterPage />} />
          <Route path="/app/medicines" element={<MedicinesPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
