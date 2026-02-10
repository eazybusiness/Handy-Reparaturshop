import { HashRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CookieBanner from './components/CookieBanner'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Booking from './pages/Booking'
import DeviceSubmission from './pages/DeviceSubmission'
import PriceList from './pages/PriceList'
import Privacy from './pages/Privacy'
import Imprint from './pages/Imprint'

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/termin" element={<Booking />} />
            <Route path="/einsendung" element={<DeviceSubmission />} />
            <Route path="/preise" element={<PriceList />} />
            <Route path="/datenschutz" element={<Privacy />} />
            <Route path="/impressum" element={<Imprint />} />
          </Routes>
        </main>
        <Footer />
        <CookieBanner />
      </div>
    </Router>
  )
}

export default App
