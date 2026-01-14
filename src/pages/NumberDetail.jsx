import { useParams, Link, useNavigate } from 'react-router-dom'
import { MapPin, CheckCircle, ArrowLeft, Phone, MessageSquare, Mail, Forward } from 'lucide-react'
import { virtualNumbers } from '../data/numbers'

export default function NumberDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const number = virtualNumbers.find(n => n.id === parseInt(id))

  if (!number) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h1 className="text-2xl font-heading font-bold text-gray-900 mb-4">Number Not Found</h1>
        <Link to="/" className="btn-primary inline-block">
          Browse All Numbers
        </Link>
      </div>
    )
  }

  const featureIcons = {
    'SMS': MessageSquare,
    'Voice': Phone,
    'MMS': Mail,
    'Call Forwarding': Forward,
    'Voicemail': Phone,
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
      >
        <ArrowLeft className="h-5 w-5 mr-2" />
        <span className="font-medium">Back to Browse</span>
      </button>

      <div className="card mb-8 overflow-hidden border-2 border-primary-200 animate-scale-in">
        <div className="bg-primary-600 -m-6 mb-8 p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mt-32 animate-float"></div>
          <div className="relative z-10 animate-fade-in-up">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="animate-slide-in-left">
                <div className="text-6xl md:text-7xl font-display font-bold mb-3" style={{ letterSpacing: '-0.04em' }}>
                  {number.number}
                </div>
                <div className="flex items-center text-primary-100 mb-3">
                  <MapPin className="h-6 w-6 mr-3 animate-pulse-slow" />
                  <span className="text-lg font-semibold">{number.city}, {number.state}</span>
                  <span className="mx-3">•</span>
                  <span className="text-lg">{number.region}</span>
                </div>
                <div className="flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg inline-flex animate-fade-in-up stagger-1">
                  <CheckCircle className="h-5 w-5 mr-2 text-green-300 animate-pulse-slow" />
                  <span className="font-semibold">Available Now</span>
                </div>
              </div>
              <div className="mt-6 md:mt-0 text-center md:text-right animate-slide-in-right">
                <div className="text-primary-100 text-sm mb-2 font-medium">Monthly Rental</div>
                <div className="text-7xl font-bold mb-2 animate-scale-in stagger-2">
                  ${number.price.toFixed(2)}
                </div>
                <div className="text-primary-100 text-sm">per month</div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-2">
          <Link
            to={`/checkout/${number.id}`}
            className="w-full btn-primary text-center block py-4 text-lg font-bold"
          >
            <span>Rent This Number</span>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="card animate-fade-in-up stagger-3">
          <div className="flex items-center mb-5">
            <div className="p-2 bg-primary-50 rounded-lg mr-3 animate-pulse-slow">
              <Phone className="h-5 w-5 text-primary-600" />
            </div>
            <h2 className="text-xl font-heading font-semibold text-gray-900">Features Included</h2>
          </div>
          <div className="space-y-3">
            {number.features.map((feature, idx) => {
              const Icon = featureIcons[feature] || CheckCircle
              return (
                <div 
                  key={idx} 
                  className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-primary-50 transition-all duration-300 hover:scale-105 hover:shadow-md animate-fade-in-up"
                  style={{ animationDelay: `${0.4 + idx * 0.1}s` }}
                >
                  <div className="p-1.5 bg-white rounded-md mr-3 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="h-4 w-4 text-primary-600" />
                  </div>
                  <span className="font-medium text-gray-900">{feature}</span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="card animate-fade-in-up stagger-4">
          <div className="flex items-center mb-5">
            <div className="p-2 bg-primary-50 rounded-lg mr-3 animate-pulse-slow">
              <MapPin className="h-5 w-5 text-primary-600" />
            </div>
            <h2 className="text-xl font-heading font-semibold text-gray-900">Location Details</h2>
          </div>
          <div className="space-y-3">
            {[
              { label: 'Area Code', value: number.areaCode, highlight: true },
              { label: 'City', value: number.city },
              { label: 'State', value: number.state },
              { label: 'Region', value: number.region }
            ].map((item, idx) => (
              <div 
                key={idx}
                className="p-3 bg-gray-50 rounded-lg hover:bg-primary-50 transition-all duration-300 hover:scale-105 hover:shadow-md animate-fade-in-up"
                style={{ animationDelay: `${0.5 + idx * 0.1}s` }}
              >
                <div className="text-xs text-gray-500 mb-1">{item.label}</div>
                <div className={`text-lg font-bold ${item.highlight ? 'text-primary-600' : 'text-gray-900'}`}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card animate-fade-in-up stagger-5">
        <h2 className="text-xl font-heading font-semibold text-gray-900 mb-5">What You Get</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'Instant activation upon payment confirmation',
            'Full control over your virtual number',
            '24/7 customer support',
            'Cancel anytime with 30-day notice',
            'No long-term contracts required'
          ].map((item, idx) => (
            <div 
              key={idx} 
              className="flex items-start p-3 bg-green-50 rounded-lg border border-green-100 hover:bg-green-100 hover:border-green-300 hover:scale-105 transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${0.9 + idx * 0.1}s` }}
            >
              <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0 animate-pulse-slow" />
              <span className="text-gray-800 font-medium">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
