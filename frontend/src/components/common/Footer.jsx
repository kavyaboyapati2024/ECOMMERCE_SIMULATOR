import SPLogo from '../../assets/images/SP_LOGO.png';

export default function Footer() {
  return (
    <footer className="mt-auto w-full bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand Section */}
          <div>
            <div className="mb-3">
              <img src={SPLogo} alt="ShopPulse" className="h-10 w-auto" />
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Your trusted online marketplace for quality products with fast shipping and exceptional customer service.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="/about" className="text-sm text-gray-400 transition-colors hover:text-orange-500">
                  About Us
                </a>
              </li>
              <li>
                <a href="/contact" className="text-sm text-gray-400 transition-colors hover:text-orange-500">
                  Contact
                </a>
              </li>
              <li>
                <a href="/privacy" className="text-sm text-gray-400 transition-colors hover:text-orange-500">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Support</h3>
            <ul className="space-y-2">
              <li>
                <a href="/help" className="text-sm text-gray-400 transition-colors hover:text-orange-500">
                  Help Center
                </a>
              </li>
              <li>
                <a href="/faq" className="text-sm text-gray-400 transition-colors hover:text-orange-500">
                  FAQ
                </a>
              </li>
              <li>
                <a href="/terms" className="text-sm text-gray-400 transition-colors hover:text-orange-500">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-gray-800 pt-6">
          <p className="text-center text-sm text-gray-400">
            © {new Date().getFullYear()} ShopPulse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}