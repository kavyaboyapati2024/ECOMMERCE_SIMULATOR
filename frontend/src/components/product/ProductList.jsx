import ProductCard from './ProductCard.jsx';

export default function ProductList({ products = [], currentPage, totalCount }) {
  return (
    <section className="py-8">
      <div className="mx-auto max-w-7xl px-4">
        {/* Section Title */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">All Products</h2>
          <p className="mt-1 text-sm text-gray-600">
            {totalCount > 0 ? `${totalCount} products available` : 'No products found'}
          </p>
        </div>

        {/* Products Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} currentPage={currentPage} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <svg className="mb-4 h-16 w-16 text-gray-300" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" />
            </svg>
            <h3 className="text-lg font-semibold text-gray-900">No Products Available</h3>
            <p className="mt-1 text-sm text-gray-600">Check back later for new arrivals</p>
          </div>
        )}
      </div>
    </section>
  );
}