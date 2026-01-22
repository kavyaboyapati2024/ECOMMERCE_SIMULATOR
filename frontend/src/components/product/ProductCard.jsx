import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addToCart } from '../../utils/cartHelper';

export default function ProductCard({ product, currentPage }) {
  const navigate = useNavigate();
  const [addedToCart, setAddedToCart] = useState(false);

  const handleCardClick = () => {
    // Save current page before navigating
    if (currentPage) {
      localStorage.setItem('shoppulse-products-page', currentPage.toString());
    }
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation(); // Prevent card click
    const success = addToCart(product, 1);
    if (success) {
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    }
  };

  return (
    <div
      onClick={handleCardClick}
      className="group cursor-pointer rounded-lg border border-gray-200 bg-white transition-all hover:shadow-lg"
    >
      {/* Product Image */}
      <div className="relative overflow-hidden rounded-t-lg bg-gray-100">
        <div className="aspect-square w-full bg-gradient-to-br from-gray-100 to-gray-200">
          {product?.image ? (
            <img
              src={product.image}
              alt={product?.name || 'Product'}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              onError={(e) => {
                e.target.onerror = null;
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = `
                  <div class="flex h-full items-center justify-center">
                    <svg class="h-16 w-16 text-gray-300" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
                    </svg>
                  </div>
                `;
              }}
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <svg className="h-16 w-16 text-gray-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
              </svg>
            </div>
          )}
        </div>
        
        {/* Category Tag */}
        {product?.category && (
          <span className="absolute left-2 top-2 rounded-md bg-white px-2 py-1 text-xs font-medium text-gray-700 shadow-sm">
            {product.category}
          </span>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="mb-2 line-clamp-2 text-base font-semibold text-gray-900">
          {product?.name || 'Product Name'}
        </h3>

        {/* Price */}
        <div className="mb-3 flex items-baseline gap-2">
          <span className="text-xl font-bold text-orange-600">
            ₹{product?.price || '0'}
          </span>
          {product?.originalPrice && product.originalPrice > product.price && (
            <span className="text-sm text-gray-400 line-through">
              ₹{product.originalPrice}
            </span>
          )}
        </div>

        {/* Rating (optional) */}
        {product?.rating && (
          <div className="mb-3 flex items-center gap-1">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(product.rating)
                      ? 'text-yellow-400'
                      : 'text-gray-300'
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-sm text-gray-600">({product.rating})</span>
          </div>
        )}

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          className={`w-full rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
            addedToCart
              ? 'bg-green-500 text-white hover:bg-green-600'
              : 'bg-orange-500 text-white hover:bg-orange-600'
          }`}
        >
          {addedToCart ? '✓ Added' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}