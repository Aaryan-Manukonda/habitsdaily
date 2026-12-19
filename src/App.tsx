import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import AppPage from './pages/AppPage'
import LandingPage from './pages/LandingPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/app" element={<AppPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
