import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="space-y-10">
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-orange-200 to-orange-500 py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="max-w-xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-medium text-orange-600 shadow-sm">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm13.5-9l1.96 2.5H17V9h2.5zm-1.5 9c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
                </svg>
                Free shipping on orders over ₹500
              </div>
              <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
                Shop Smarter, Live Better
              </h1>
              <p className="mt-4 text-base text-gray-700 md:text-lg">
                Discover thousands of quality products at unbeatable prices with fast delivery and easy returns.
              </p>
              <Link
                to="/products"
                className="mt-6 inline-block rounded-md bg-orange-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-orange-600"
              >
                Shop Now
              </Link>
            </div>
            <div className="flex gap-4">
              <div className="rounded-lg bg-white p-4 shadow-sm">
                <p className="text-2xl font-bold text-orange-600">10K+</p>
                <p className="text-sm text-gray-600">Products</p>
              </div>
              <div className="rounded-lg bg-white p-4 shadow-sm">
                <p className="text-2xl font-bold text-orange-600">50K+</p>
                <p className="text-sm text-gray-600">Happy Customers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4">
        <h2 className="mb-6 text-2xl font-bold text-gray-900">Shop by Category</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <Link
            to="/products?category=fashion"
            className="group rounded-lg border border-gray-200 bg-white p-6 text-center transition-all hover:border-orange-500 hover:shadow-md"
          >
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 transition-colors group-hover:bg-orange-50">
              <svg className="h-8 w-8 text-gray-600 transition-colors group-hover:text-orange-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900">Fashion</h3>
            <p className="mt-1 text-xs text-gray-500">Clothing & Accessories</p>
          </Link>

          <Link
            to="/products?category=electronics"
            className="group rounded-lg border border-gray-200 bg-white p-6 text-center transition-all hover:border-orange-500 hover:shadow-md"
          >
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 transition-colors group-hover:bg-orange-50">
              <svg className="h-8 w-8 text-gray-600 transition-colors group-hover:text-orange-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM8 20H4v-4h4v4zm0-6H4v-4h4v4zm0-6H4V4h4v4zm6 12h-4v-4h4v4zm0-6h-4v-4h4v4zm0-6h-4V4h4v4zm6 12h-4v-4h4v4zm0-6h-4v-4h4v4zm0-6h-4V4h4v4z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900">Electronics</h3>
            <p className="mt-1 text-xs text-gray-500">Gadgets & Devices</p>
          </Link>

          <Link
            to="/products?category=cosmetics"
            className="group rounded-lg border border-gray-200 bg-white p-6 text-center transition-all hover:border-orange-500 hover:shadow-md"
          >
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 transition-colors group-hover:bg-orange-50">
              <svg className="h-8 w-8 text-gray-600 transition-colors group-hover:text-orange-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900">Cosmetics</h3>
            <p className="mt-1 text-xs text-gray-500">Beauty & Skincare</p>
          </Link>

          <Link
            to="/products?category=hygiene"
            className="group rounded-lg border border-gray-200 bg-white p-6 text-center transition-all hover:border-orange-500 hover:shadow-md"
          >
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 transition-colors group-hover:bg-orange-50">
              <svg className="h-8 w-8 text-gray-600 transition-colors group-hover:text-orange-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900">Hygiene</h3>
            <p className="mt-1 text-xs text-gray-500">Health & Wellness</p>
          </Link>
        </div>
      </section>

      {/* Why Shop With Us */}
      <section className="bg-gray-50 py-10">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">Why Shop With Us</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm13.5-9l1.96 2.5H17V9h2.5zm-1.5 9c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Fast Delivery</h3>
                <p className="mt-1 text-sm text-gray-600">Get your orders delivered quickly and safely to your doorstep</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Secure Payments</h3>
                <p className="mt-1 text-sm text-gray-600">100% secure payment with multiple payment options available</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Easy Returns</h3>
                <p className="mt-1 text-sm text-gray-600">Hassle-free returns within 7 days of delivery with full refund</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="mx-auto max-w-7xl px-4">
        <div className="rounded-lg border border-orange-200 bg-gradient-to-r from-orange-50 to-white p-8 shadow-sm md:p-12">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">Trusted by Thousands</h2>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="text-center">
              <p className="text-4xl font-bold text-orange-600">200+</p>
              <p className="mt-2 text-sm text-gray-600">Quality Products</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-orange-600">50K+</p>
              <p className="mt-2 text-sm text-gray-600">Happy Customers</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-orange-600">4.8</p>
              <p className="mt-2 text-sm text-gray-600">Average Rating</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-bold text-orange-600">24/7</p>
              <p className="mt-2 text-sm text-gray-600">Customer Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="mx-auto max-w-7xl px-4">
        <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">What Our Customers Say</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-lg border border-orange-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="mb-4 flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="mb-4 text-gray-700">"Excellent quality products and fast delivery. Very satisfied with my purchase. Will definitely order again!"</p>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-700">
                RS
              </div>
              <div>
                <p className="font-semibold text-gray-900">Rajesh Sharma</p>
                <p className="text-xs text-gray-500">Verified Buyer</p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="mb-4 text-gray-700">"Great shopping experience! The website is easy to navigate and customer service is very helpful. Highly recommended!"</p>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-700">
                PK
              </div>
              <div>
                <p className="font-semibold text-gray-900">Priya Kumar</p>
                <p className="text-xs text-gray-500">Verified Buyer</p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-orange-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="mb-4 flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="mb-4 text-gray-700">"Best online shopping platform! Authentic products, reasonable prices, and quick delivery. Very happy with the service."</p>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-sm font-bold text-orange-700">
                AM
              </div>
              <div>
                <p className="font-semibold text-gray-900">Amit Mehta</p>
                <p className="text-xs text-gray-500">Verified Buyer</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-10">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
          <div className="mx-auto max-w-3xl space-y-4">
            <div className="rounded-xl border-l-4 border-orange-500 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100">
                  <svg className="h-5 w-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">How do I track my order?</h3>
                  <p className="mt-2 text-sm text-gray-600">You can track your order by logging into your account and visiting the Orders page. Each order has a tracking number that you can use to monitor delivery status.</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border-l-4 border-orange-500 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100">
                  <svg className="h-5 w-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">What is your return policy?</h3>
                  <p className="mt-2 text-sm text-gray-600">We offer a hassle-free 7-day return policy. If you're not satisfied with your purchase, you can return it within 7 days of delivery for a full refund.</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border-l-4 border-orange-500 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100">
                  <svg className="h-5 w-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">What payment methods do you accept?</h3>
                  <p className="mt-2 text-sm text-gray-600">We accept all major credit/debit cards, UPI, net banking, and popular digital wallets. All payments are processed through secure payment gateways.</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border-l-4 border-orange-500 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100">
                  <svg className="h-5 w-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">How long does delivery take?</h3>
                  <p className="mt-2 text-sm text-gray-600">Standard delivery takes 1 to 2 hours. Express delivery options are available for faster shipping at checkout.</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border-l-4 border-orange-500 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100">
                  <svg className="h-5 w-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Do you offer free shipping?</h3>
                  <p className="mt-2 text-sm text-gray-600">Yes! We offer free shipping on all orders above ₹500. For orders below this amount, a minimal shipping fee applies.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="mx-auto max-w-7xl px-4">
        <div className="rounded-lg border border-orange-200 bg-gradient-to-r from-white to-orange-50 p-8 shadow-sm md:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-gray-900">Stay Updated</h2>
            <p className="mt-2 text-gray-600">Subscribe to our newsletter for exclusive deals, new arrivals, and special offers</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-md border border-gray-300 px-4 py-3 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
              />
              <button className="rounded-md bg-orange-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-orange-600">
                Subscribe
              </button>
            </div>
            <p className="mt-4 text-xs text-gray-500">
              By subscribing, you agree to our privacy policy and consent to receive updates from us.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}