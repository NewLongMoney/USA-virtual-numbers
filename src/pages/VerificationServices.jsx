import { useState } from 'react'
import { Search, CheckCircle, Globe, DollarSign, Star } from 'lucide-react'
import { verificationCompanies } from '../data/companies'

export default function VerificationServices() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFeature, setSelectedFeature] = useState('')

  const allFeatures = [...new Set(verificationCompanies.flatMap(c => c.features))]

  const filteredCompanies = verificationCompanies.filter(company => {
    const matchesSearch = 
      company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      company.description.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFeature = !selectedFeature || company.features.includes(selectedFeature)

    return matchesSearch && matchesFeature
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-16 animate-fade-in-up">
        <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 text-gray-900" style={{ letterSpacing: '-0.03em' }}>
          Number Verification Services
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-body">
          Compare {verificationCompanies.length}+ companies offering virtual numbers, WhatsApp verification, 
          and communication services worldwide
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-10 shadow-sm animate-fade-in-up">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search companies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-300 bg-gray-50 focus:bg-white"
            />
          </div>
          
          <select
            value={selectedFeature}
            onChange={(e) => setSelectedFeature(e.target.value)}
            className="px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-300 cursor-pointer bg-gray-50 focus:bg-white font-medium"
          >
            <option value="">All Features</option>
            {allFeatures.map(feature => (
              <option key={feature} value={feature}>{feature}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-8 animate-fade-in-up">
        <p className="text-gray-700 font-medium">
          Showing <span className="font-bold text-primary-600 text-lg">{filteredCompanies.length}</span> companies
        </p>
      </div>

      {/* Companies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCompanies.map((company, index) => (
          <div
            key={company.id}
            className="card animate-fade-in-up group"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-2xl font-heading font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {company.name}
                </h3>
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(company.rating)
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 font-medium">{company.rating}</span>
                </div>
              </div>
            </div>

            <p className="text-gray-600 mb-4 text-sm leading-relaxed">
              {company.description}
            </p>

            <div className="space-y-3 mb-4">
              <div className="flex items-center text-sm text-gray-700">
                <Globe className="h-4 w-4 mr-2 text-primary-600" />
                <span className="font-medium">{company.countries.join(', ')}</span>
              </div>
              <div className="flex items-center text-sm text-gray-700">
                <DollarSign className="h-4 w-4 mr-2 text-primary-600" />
                <span className="font-medium">{company.pricing}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {company.features.slice(0, 4).map((feature, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-primary-50 text-primary-700 font-bold px-3 py-1.5 rounded-lg border border-primary-200"
                >
                  {feature}
                </span>
              ))}
            </div>

            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full btn-primary text-center py-2.5 text-sm"
            >
              Visit Website →
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}
