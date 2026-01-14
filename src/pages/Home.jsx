import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search, MapPin, CheckCircle, XCircle, Phone, MessageSquare, Shield } from 'lucide-react'
import { virtualNumbers } from '../data/numbers'

export default function Home() {
      const [searchTerm, setSearchTerm] = useState('')
      const [selectedState, setSelectedState] = useState('')
      const [selectedRegion, setSelectedRegion] = useState('')
      const [selectedCategory, setSelectedCategory] = useState('')
      const [sortBy, setSortBy] = useState('popularity')

  const states = useMemo(() => {
    const uniqueStates = [...new Set(virtualNumbers.map(n => n.state))].sort()
    return uniqueStates
  }, [])

  const regions = useMemo(() => {
    return [...new Set(virtualNumbers.map(n => n.region))].sort()
  }, [])

      const categories = useMemo(() => {
        return ['WhatsApp', 'SMS', 'Voice', 'MMS', 'Verification']
      }, [])

      const filteredNumbers = useMemo(() => {
        let filtered = virtualNumbers.filter(num => {
          const matchesSearch = 
            num.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
            num.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
            num.state.toLowerCase().includes(searchTerm.toLowerCase())
          
          const matchesState = !selectedState || num.state === selectedState
          const matchesRegion = !selectedRegion || num.region === selectedRegion
          const matchesCategory = !selectedCategory || (num.categories && num.categories.includes(selectedCategory))
          const isAvailable = num.available

          return matchesSearch && matchesState && matchesRegion && matchesCategory && isAvailable
        })

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'popularity':
          return b.popularity - a.popularity
        case 'city':
          return a.city.localeCompare(b.city)
        default:
          return 0
      }
    })

        return filtered
      }, [searchTerm, selectedState, selectedRegion, selectedCategory, sortBy])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="relative mb-24">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white rounded-full mb-8 shadow-lg animate-scale-in">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse-slow"></div>
            <span className="text-sm font-semibold">143 Numbers Available Now</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-heading font-bold mb-8 text-gray-900 leading-tight animate-fade-in-up stagger-1" style={{ letterSpacing: '-0.05em' }}>
            Rent USA Virtual Numbers
          </h1>
          <p className="text-2xl md:text-3xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-body mb-10 font-medium animate-fade-in-up stagger-2">
            Choose from <span className="font-bold text-primary-600">{virtualNumbers.length}</span> available phone numbers across the United States
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-white p-6 rounded-xl border-2 border-primary-200 shadow-sm hover:border-primary-400 hover:shadow-md transition-all duration-300 animate-fade-in-up stagger-3 group cursor-pointer">
            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-600 group-hover:scale-110 transition-all duration-300">
              <CheckCircle className="h-6 w-6 text-primary-600 group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="font-heading font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">Instant Setup</h3>
            <p className="text-sm text-gray-600">Get your number active within minutes</p>
          </div>
          <div className="bg-white p-6 rounded-xl border-2 border-primary-200 shadow-sm hover:border-primary-400 hover:shadow-md transition-all duration-300 animate-fade-in-up stagger-4 group cursor-pointer">
            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-600 group-hover:scale-110 transition-all duration-300">
              <CheckCircle className="h-6 w-6 text-primary-600 group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="font-heading font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">24/7 Support</h3>
            <p className="text-sm text-gray-600">Always here when you need us</p>
          </div>
          <div className="bg-white p-6 rounded-xl border-2 border-primary-200 shadow-sm hover:border-primary-400 hover:shadow-md transition-all duration-300 animate-fade-in-up stagger-5 group cursor-pointer">
            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-600 group-hover:scale-110 transition-all duration-300">
              <CheckCircle className="h-6 w-6 text-primary-600 group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="font-heading font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">No Contracts</h3>
            <p className="text-sm text-gray-600">Cancel anytime, no commitments</p>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="mb-6 flex flex-wrap gap-3 animate-fade-in-up">
        <button
          onClick={() => setSelectedCategory('')}
          className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
            selectedCategory === ''
              ? 'bg-primary-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          All Categories
        </button>
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
              selectedCategory === category
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category === 'WhatsApp' && <MessageSquare className="h-4 w-4" />}
            {category === 'Verification' && <Shield className="h-4 w-4" />}
            {category}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-10 shadow-sm animate-fade-in-up">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 transition-colors group-focus-within:text-primary-600" />
            <input
              type="text"
              placeholder="Search by number, city, or state..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-300 bg-gray-50 focus:bg-white hover:border-gray-300"
            />
          </div>
          
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-300 cursor-pointer bg-gray-50 focus:bg-white hover:border-gray-300 font-medium"
          >
            <option value="">All States</option>
            {states.map(state => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>

          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-300 cursor-pointer bg-gray-50 focus:bg-white hover:border-gray-300 font-medium"
          >
            <option value="">All Regions</option>
            {regions.map(region => (
              <option key={region} value={region}>{region}</option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-300 cursor-pointer bg-gray-50 focus:bg-white hover:border-gray-300 font-medium"
          >
            <option value="popularity">Most Popular</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="city">City: A to Z</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-8 flex items-center justify-between animate-fade-in-up">
        <p className="text-gray-700 font-medium">
          Showing <span className="font-bold text-primary-600 text-lg animate-scale-in">{filteredNumbers.length}</span> available numbers
        </p>
        {filteredNumbers.length > 0 && (
          <div className="text-sm text-gray-500 animate-fade-in-up stagger-1">
            Prices from ${Math.min(...filteredNumbers.map(n => n.price)).toFixed(2)}/mo
          </div>
        )}
      </div>

      {/* Number Grid */}
      {filteredNumbers.length === 0 ? (
        <div className="text-center py-12">
          <XCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-xl text-gray-600">No numbers found matching your criteria</p>
          <button
            onClick={() => {
              setSearchTerm('')
              setSelectedState('')
              setSelectedRegion('')
            }}
            className="mt-4 btn-primary"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNumbers.map((number, index) => (
            <Link
              key={number.id}
              to={`/number/${number.id}`}
              className="number-card block group relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute top-4 right-4">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse-slow"></div>
              </div>
              
              <div className="mb-6">
                <div className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4 group-hover:text-primary-600 transition-all duration-300 group-hover:scale-105" style={{ letterSpacing: '-0.02em' }}>
                  {number.number}
                </div>
                <div className="flex items-center text-gray-700 mb-5">
                  <div className="p-2 bg-primary-50 rounded-lg mr-3 group-hover:bg-primary-100 group-hover:scale-110 transition-all duration-300">
                    <MapPin className="h-5 w-5 text-primary-600" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 group-hover:text-primary-600 transition-colors">{number.city}, {number.state}</div>
                    <div className="text-xs text-gray-500">{number.region}</div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-2">
                  {number.categories && number.categories.map((category, idx) => (
                    <span
                      key={idx}
                      className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition-all duration-300 ${
                        category === 'WhatsApp'
                          ? 'bg-green-50 text-green-700 border-green-200'
                          : category === 'Verification'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : 'bg-primary-50 text-primary-700 border-primary-200'
                      } group-hover:scale-105`}
                      style={{ transitionDelay: `${idx * 0.05}s` }}
                    >
                      {category === 'WhatsApp' && '💬 '}
                      {category === 'Verification' && '🛡️ '}
                      {category}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {number.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-gray-100 text-gray-700 font-medium px-2.5 py-1 rounded-md"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="pt-6 border-t-2 border-gray-100">
                <div className="flex items-baseline justify-between">
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Starting at</div>
                    <div className="text-4xl font-bold text-primary-600 group-hover:scale-110 transition-transform duration-300 inline-block">
                      ${number.price.toFixed(2)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500">per month</div>
                    <div className="text-xs text-primary-600 font-semibold mt-1 group-hover:translate-x-1 transition-transform duration-300 inline-block">
                      View Details →
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
