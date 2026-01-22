import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { load } from '../utils/localStorageHelper';
import productsData from '../data/products.json';

export default function Returns() {
  const navigate = useNavigate();
  const [returns, setReturns] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Load returns from localStorage (auto-generated)
  useEffect(() => {
    const loadReturns = () => {
      const storedReturns = load('shoppulse-returns', []);
      const storedOrders = load('shoppulse-orders', []);
      
      // Enhance returns with product and order details
      const enhancedReturns = storedReturns.map(returnItem => {
        const order = storedOrders.find(o => o.id === returnItem.orderId);
        
        if (!order) return null;
        
        const orderItems = order.items.map(item => {
          const product = productsData.find(p => p.id === item.productId);
          return {
            ...item,
            product: product || { id: item.productId, name: 'Unknown Product', price: 0 }
          };
        });
        
        return {
          ...returnItem,
          orderDate: new Date(order.createdAt),
          returnDate: new Date(returnItem.createdAt),
          items: orderItems
        };
      }).filter(Boolean);
      
      setReturns(enhancedReturns);
    };
    
    loadReturns();
    
  }, []);

  // Filter and sort returns
  const filteredReturns = useMemo(() => {
    let filtered = returns;

    // Filter by refund status
    if (filterStatus !== 'all') {
      filtered = filtered.filter((ret) => ret.refundStatus === filterStatus);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (ret) =>
          ret.returnId.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ret.orderId.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort returns
    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return b.returnDate - a.returnDate;
        case 'oldest':
          return a.returnDate - b.returnDate;
        case 'highest':
          return b.refundAmount - a.refundAmount;
        case 'lowest':
          return a.refundAmount - b.refundAmount;
        default:
          return 0;
      }
    });

    return filtered;
  }, [returns, filterStatus, sortBy, searchQuery]);

  // Get refund status badge
  const getRefundBadge = (status) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-700',
      processing: 'bg-blue-100 text-blue-700',
      completed: 'bg-green-100 text-green-700',
      failed: 'bg-red-100 text-red-700',
    };

    return styles[status] || 'bg-gray-100 text-gray-700';
  };

  // Format date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Returns & Refunds</h1>
              <p className="mt-1 text-sm text-gray-600">
                {returns.length} {returns.length === 1 ? 'return' : 'returns'} found
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6">
        {/* Filters Bar */}
        <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search */}
            <div className="relative flex-1 lg:max-w-md">
              <input
                type="text"
                placeholder="Search by return ID or order ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-md border border-gray-300 py-2 pl-10 pr-4 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
              />
              <svg
                className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            <div className="flex flex-wrap gap-3">
              {/* Refund Status Filter */}
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="rounded-md border border-gray-300 px-4 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
              >
                <option value="all">All Refund Status</option>
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="completed">Completed</option>
                <option value="failed">Failed</option>
              </select>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-md border border-gray-300 px-4 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="highest">Highest Amount</option>
                <option value="lowest">Lowest Amount</option>
              </select>

              {/* Clear Filters */}
              {(filterStatus !== 'all' || searchQuery) && (
                <button
                  onClick={() => {
                    setFilterStatus('all');
                    setSearchQuery('');
                  }}
                  className="rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
                >
                  Clear Filters
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Returns List */}
        {filteredReturns.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg bg-white py-20">
            <svg
              className="mb-4 h-20 w-20 text-gray-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            <h3 className="mb-2 text-lg font-semibold text-gray-900">
              No returns found
            </h3>
            <p className="mb-6 text-sm text-gray-500">
              {searchQuery || filterStatus !== 'all'
                ? 'Try adjusting your search or filters'
                : 'You have no returned items'}
            </p>
            <button
              onClick={() => navigate('/orders')}
              className="rounded-md bg-orange-500 px-6 py-2.5 text-sm font-medium text-white hover:bg-orange-600"
            >
              View Orders
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredReturns.map((returnItem) => (
              <div
                key={returnItem.returnId}
                className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm hover:shadow-md"
              >
                {/* Return Header */}
                <div className="border-b border-gray-100 bg-gray-50 px-6 py-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-6">
                      <div>
                        <p className="text-xs text-gray-500">Return ID</p>
                        <p className="mt-0.5 font-semibold text-gray-900">
                          {returnItem.returnId}
                        </p>
                      </div>
                      <div className="h-10 w-px bg-gray-200"></div>
                      <div>
                        <p className="text-xs text-gray-500">Order ID</p>
                        <p className="mt-0.5 font-medium text-gray-700">
                          {returnItem.orderId}
                        </p>
                      </div>
                      <div className="h-10 w-px bg-gray-200"></div>
                      <div>
                        <p className="text-xs text-gray-500">Return Date</p>
                        <p className="mt-0.5 text-sm text-gray-700">
                          {formatDate(returnItem.returnDate)}
                        </p>
                      </div>
                      <div className="h-10 w-px bg-gray-200"></div>
                      <div>
                        <p className="text-xs text-gray-500">Refund Amount</p>
                        <p className="mt-0.5 text-lg font-bold text-gray-900">
                          ₹{Math.round(returnItem.refundAmount)}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium uppercase tracking-wide ${getRefundBadge(
                        returnItem.refundStatus
                      )}`}
                    >
                      {returnItem.refundStatus}
                    </span>
                  </div>
                </div>

                {/* Return Details */}
                <div className="p-6">
                  {/* Return Reason */}
                  <div className="mb-4 rounded-md bg-orange-50 p-3">
                    <div className="flex items-start gap-2">
                      <svg
                        className="mt-0.5 h-5 w-5 shrink-0 text-orange-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <div>
                        <p className="text-xs font-medium text-orange-700">Return Reason</p>
                        <p className="mt-1 text-sm text-orange-900">{returnItem.reason}</p>
                      </div>
                    </div>
                  </div>

                  {/* Returned Items */}
                  <div className="space-y-4">
                    {returnItem.items.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-4">
                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-md border border-gray-200 bg-gray-50">
                          {item.product?.image ? (
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center">
                              <svg
                                className="h-10 w-10 text-gray-300"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
                              </svg>
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-gray-900">
                            {item.product?.name || 'Unknown Product'}
                          </h4>
                          <p className="mt-1 text-sm text-gray-600">
                            Quantity: {item.quantity}
                          </p>
                          <p className="mt-1 text-sm font-medium text-gray-900">
                            ₹{item.product?.price || 0} each
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">
                            ₹{Math.round((item.product?.price || 0) * item.quantity)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Refund Notes */}
                  {returnItem.notes && (
                    <div className="mt-4 rounded-md border border-blue-200 bg-blue-50 p-3">
                      <div className="flex items-start gap-2">
                        <svg
                          className="mt-0.5 h-5 w-5 shrink-0 text-blue-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        <p className="text-sm text-blue-900">{returnItem.notes}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Return Footer */}
                <div className="border-t border-gray-100 bg-gray-50 px-6 py-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      onClick={() => navigate(`/order/${returnItem.orderId}`)}
                      className="text-sm font-medium text-orange-600 hover:text-orange-700"
                    >
                      View Original Order
                    </button>
                    <div className="flex gap-2">
                      {returnItem.refundStatus === 'completed' && (
                        <button className="rounded-md border border-gray-300 bg-white px-4 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50">
                          Download Receipt
                        </button>
                      )}
                      <button className="rounded-md bg-orange-500 px-4 py-1.5 text-sm font-medium text-white hover:bg-orange-600">
                        Contact Support
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}