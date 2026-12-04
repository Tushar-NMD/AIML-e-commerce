import { useEffect, useState } from 'react';
import { navigate } from '../utils/navigation';

export default function OrderSuccessPage() {
  const [orderData, setOrderData] = useState<{
    orderId?: string;
    total?: number;
    address?: any;
  }>({});

  useEffect(() => {
    // Get data from history state
    const state = window.history.state;
    if (state && state.orderId) {
      setOrderData({
        orderId: state.orderId,
        total: state.total,
        address: state.address
      });
    } else {
      // If no order data, redirect to home
      navigate('/');
    }
  }, []);

  const { orderId, total, address } = orderData;

  if (!orderId) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full">
        {/* Success Icon */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
            <svg className="w-10 h-10 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Placed Successfully!</h1>
          <p className="text-gray-600 mb-8">Thank you for your purchase</p>
        </div>

        {/* Order Details Card */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="border-b pb-4 mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Order ID</span>
              <span className="font-mono font-semibold text-gray-900">{orderId}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Order Total</span>
              <span className="text-2xl font-bold text-gray-900">${total?.toFixed(2)}</span>
            </div>
          </div>

          {address && (
            <div className="pt-4 border-t">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Delivery Address</h3>
              <div className="text-sm text-gray-600">
                <p className="font-medium text-gray-900">{address.fullName}</p>
                <p>{address.addressLine1}</p>
                {address.addressLine2 && <p>{address.addressLine2}</p>}
                <p>{address.city}, {address.state} {address.pincode}</p>
                <p className="mt-1">Phone: {address.phone}</p>
              </div>
            </div>
          )}
        </div>

        {/* Order Status */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Order Status</h3>
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-4 flex-1">
                <p className="font-medium text-gray-900">Order Confirmed</p>
                <p className="text-sm text-gray-500">Your order has been placed</p>
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-white">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                  <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
                </svg>
              </div>
              <div className="ml-4 flex-1">
                <p className="font-medium text-gray-500">In Transit</p>
                <p className="text-sm text-gray-400">Your order is being prepared</p>
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-white">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-4 flex-1">
                <p className="font-medium text-gray-500">Delivered</p>
                <p className="text-sm text-gray-400">Expected delivery in 3-5 days</p>
              </div>
            </div>
          </div>
        </div>

        {/* Email Confirmation */}
        <div className="bg-blue-50 rounded-lg p-4 mb-6">
          <div className="flex items-start">
            <svg className="w-5 h-5 text-blue-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
            <div className="ml-3">
              <h4 className="text-sm font-medium text-blue-900">Order confirmation sent</h4>
              <p className="text-sm text-blue-700 mt-1">
                We've sent a confirmation email with order details and tracking information.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => navigate('/orders')}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            View Order Details
          </button>
          <button
            onClick={() => navigate('/products')}
            className="w-full bg-white text-gray-700 py-3 rounded-lg font-semibold border-2 border-gray-300 hover:bg-gray-50 transition"
          >
            Continue Shopping
          </button>
        </div>

        {/* Help Section */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>Need help with your order?</p>
          <a href="/contact" className="text-indigo-600 hover:text-indigo-700 font-medium">
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}
