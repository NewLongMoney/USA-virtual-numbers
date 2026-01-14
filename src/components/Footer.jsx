export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-4">
              USA Virtual Numbers
            </h3>
            <p className="text-sm leading-relaxed font-body">
              Rent virtual phone numbers from across the United States. 
              Perfect for business, verification, and more.
            </p>
          </div>
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Browse Numbers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Support
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-4">Contact</h3>
            <p className="text-sm mb-4">
              Need help? Contact our support team.
            </p>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
          <p>&copy; 2024 USA Virtual Numbers. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
