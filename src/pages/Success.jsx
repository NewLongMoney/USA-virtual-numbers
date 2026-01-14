import { Link } from 'react-router-dom'
import { CheckCircle, Phone, Mail, ArrowRight } from 'lucide-react'

export default function Success() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="card text-center">
        <div className="mb-6">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <h1 className="text-3xl font-heading font-bold text-gray-900 mb-2">
            Order Confirmed!
          </h1>
          <p className="text-gray-600">
            Your virtual number rental has been successfully processed.
          </p>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <div className="flex items-center justify-center mb-4">
            <Phone className="h-8 w-8 text-primary-600 mr-3" />
            <div className="text-left">
              <div className="text-sm text-gray-600">Your Number</div>
              <div className="text-2xl font-bold text-gray-900">
                {/* In production, this would come from order data */}
                +1 (555) 123-4567
              </div>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4 mt-4">
            <p className="text-sm text-gray-600 mb-2">
              <Mail className="h-4 w-4 inline mr-2" />
              A confirmation email has been sent to your registered email address.
            </p>
          </div>
        </div>

        <div className="space-y-4 mb-8">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-left">
            <h3 className="font-heading font-semibold text-blue-900 mb-2">What's Next?</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Check your email for activation instructions</li>
              <li>• Your number will be activated within 24 hours</li>
              <li>• Access your dashboard to manage your number</li>
              <li>• Set up call forwarding and voicemail preferences</li>
            </ul>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-left">
            <p className="text-sm text-yellow-800">
              <strong>Note:</strong> This is MVP mode. In production, integrate with your 
              payment processor and number provisioning system.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="btn-secondary inline-flex items-center justify-center"
          >
            Browse More Numbers
            <ArrowRight className="h-5 w-5 ml-2" />
          </Link>
          <button className="btn-primary inline-flex items-center justify-center">
            Go to Dashboard
            <ArrowRight className="h-5 w-5 ml-2" />
          </button>
        </div>
      </div>
    </div>
  )
}
