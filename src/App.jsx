import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import NumberDetail from './pages/NumberDetail'
import Checkout from './pages/Checkout'
import Success from './pages/Success'
import VerificationServices from './pages/VerificationServices'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/number/:id" element={<NumberDetail />} />
            <Route path="/checkout/:id" element={<Checkout />} />
            <Route path="/success" element={<Success />} />
            <Route path="/verification" element={<VerificationServices />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
