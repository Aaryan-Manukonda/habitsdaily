import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import AboutPage from './pages/AboutPage'
import LandingPage from './pages/LandingPage'
import LearnPage from './pages/LearnPage'
import MedicinesPage from './pages/MedicinesPage'
import TodayPage from './pages/TodayPage'
import WaterPage from './pages/WaterPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/app" element={<TodayPage />} />
          <Route path="/app/water" element={<WaterPage />} />
          <Route path="/app/medicines" element={<MedicinesPage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
