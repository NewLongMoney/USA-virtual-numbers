import { Link } from 'react-router-dom'
import { Phone } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="p-2 bg-primary-50 rounded-lg group-hover:bg-primary-100 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
              <Phone className="h-6 w-6 text-primary-600 transition-transform duration-300" />
            </div>
            <span className="text-2xl font-heading font-bold text-gray-900 group-hover:text-primary-600 transition-colors duration-300" style={{ letterSpacing: '-0.02em' }}>
              USA Virtual Numbers
            </span>
          </Link>
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-primary-600 font-medium transition-all duration-300 relative group">
              Browse Numbers
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link to="/verification" className="text-gray-700 hover:text-primary-600 font-medium transition-all duration-300 relative group">
              Verification Services
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 group-hover:w-full transition-all duration-300"></span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
