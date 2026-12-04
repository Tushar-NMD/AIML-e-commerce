import { useState } from 'react';
import { navigate } from '../utils/navigation';
import { useCart } from '../context/CartContext';
import AddressForm from '../components/checkout/AddressForm';
import AddressCard from '../components/checkout/AddressCard';
import OrderSummary from '../components/checkout/OrderSummary';
import PaymentMethod from '../components/checkout/PaymentMethod';
import Breadcrumb from '../components/common/Breadcrumb';

export interface Address {
  id: string;
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  isDefault: boolean;
  type: 'home' | 'work' | 'other';
}

export interface PaymentMethodType {
  id: string;
  type: 'card' | 'upi' | 'netbanking' | 'cod';
  label: string;
}

export default function CheckoutPage() {
  const { items: cart, getCartTotal, clearCart } = useCart();
  
  const [currentStep, setCurrentStep] = useState<'address' | 'payment' | 'review'>('address');
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethodType | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Mock saved addresses (in production, fetch from backend)
  const [savedAddresses, setSavedAddresses] = useState<Address[]>([
    {
      id: '1',
      fullName: 'John Doe',
      phone: '+91 98765 43210',
      addressLine1: '123 Main Street, Apartment 4B',
      addressLine2: 'Near City Mall',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400001',
      country: 'India',
      isDefault: true,
      type: 'home'
    },
    {
      id: '2',
      fullName: 'John Doe',
      phone: '+91 98765 43210',
      addressLine1: '456 Business Park, Floor 3',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400051',
      country: 'India',
      isDefault: false,
      type: 'work'
    }
  ]);

  const paymentMethods: PaymentMethodType[] = [
    { id: 'card', type: 'card', label: 'Credit / Debit Card' },
    { id: 'upi', type: 'upi', label: 'UPI (Google Pay, PhonePe, Paytm)' },
    { id: 'netbanking', type: 'netbanking', label: 'Net Banking' },
    { id: 'cod', type: 'cod', label: 'Cash on Delivery' }
  ];

  // Check if cart is empty
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <svg className="mx-auto h-24 w-24 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <h2 className="mt-4 text-2xl font-bold text-gray-900">Your cart is empty</h2>
            <p className="mt-2 text-gray-600">Add items to your cart before checking out</p>
            <button
              onClick={() => navigate('/products')}
              className="mt-6 inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 transition"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Convert cart items to simpler format for OrderSummary
  const cartItemsForSummary = cart.map(item => ({
    id: `${item.product._id}-${item.variant?.size || ''}-${item.variant?.color || ''}`,
    name: item.product.name,
    price: item.product.discountPrice || item.product.price,
    quantity: item.quantity,
    image: item.product.images[0] || 'https://via.placeholder.com/150'
  }));

  const handleSaveAddress = (address: Omit<Address, 'id'>) => {
    if (editingAddress) {
      // Update existing address
      setSavedAddresses(prev => 
        prev.map(addr => addr.id === editingAddress.id ? { ...address, id: addr.id } : addr)
      );
      setSelectedAddress({ ...address, id: editingAddress.id });
    } else {
      // Add new address
      const newAddress: Address = {
        ...address,
        id: Date.now().toString()
      };
      setSavedAddresses(prev => [...prev, newAddress]);
      setSelectedAddress(newAddress);
    }
    setShowAddressForm(false);
    setEditingAddress(null);
  };

  const handleDeleteAddress = (id: string) => {
    setSavedAddresses(prev => prev.filter(addr => addr.id !== id));
    if (selectedAddress?.id === id) {
      setSelectedAddress(null);
    }
  };

  const handleEditAddress = (address: Address) => {
    setEditingAddress(address);
    setShowAddressForm(true);
  };

  const handleContinueToPayment = () => {
    if (!selectedAddress) {
      alert('Please select a delivery address');
      return;
    }
    setCurrentStep('payment');
  };

  const handleContinueToReview = () => {
    if (!selectedPayment) {
      alert('Please select a payment method');
      return;
    }
    setCurrentStep('review');
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress || !selectedPayment) {
      alert('Please complete all checkout steps');
      return;
    }

    setIsProcessing(true);

    // Simulate API call
    setTimeout(() => {
      // In production, send order to backend
      const orderData = {
        items: cartItemsForSummary,
        address: selectedAddress,
        payment: selectedPayment,
        total: getCartTotal(),
        orderId: `ORD${Date.now()}`,
        timestamp: new Date().toISOString()
      };

      console.log('Order placed:', orderData);
      
      // Clear cart
      clearCart();
      
      // Navigate to order success page with state
      window.history.pushState(
        { 
          orderId: orderData.orderId,
          total: orderData.total,
          address: selectedAddress
        },
        '',
        '/order-success'
      );
      window.dispatchEvent(new PopStateEvent('popstate'));
      
      setIsProcessing(false);
    }, 2000);
  };

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Cart', href: '/cart' },
    { label: 'Checkout', href: '/checkout' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Breadcrumb items={breadcrumbItems} />
          <h1 className="text-3xl font-bold text-gray-900 mt-4">Checkout</h1>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-center space-x-4">
            {/* Address Step */}
            <div className="flex items-center">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                currentStep === 'address' ? 'bg-indigo-600 text-white' : 
                (currentStep === 'payment' || currentStep === 'review') ? 'bg-green-600 text-white' : 
                'bg-gray-300 text-gray-600'
              }`}>
                {(currentStep === 'payment' || currentStep === 'review') ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                ) : '1'}
              </div>
              <span className={`ml-2 text-sm font-medium ${
                currentStep === 'address' ? 'text-indigo-600' : 'text-gray-600'
              }`}>
                Address
              </span>
            </div>

            <div className="w-16 h-0.5 bg-gray-300"></div>

            {/* Payment Step */}
            <div className="flex items-center">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                currentStep === 'payment' ? 'bg-indigo-600 text-white' : 
                currentStep === 'review' ? 'bg-green-600 text-white' : 
                'bg-gray-300 text-gray-600'
              }`}>
                {currentStep === 'review' ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                ) : '2'}
              </div>
              <span className={`ml-2 text-sm font-medium ${
                currentStep === 'payment' ? 'text-indigo-600' : 'text-gray-600'
              }`}>
                Payment
              </span>
            </div>

            <div className="w-16 h-0.5 bg-gray-300"></div>

            {/* Review Step */}
            <div className="flex items-center">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                currentStep === 'review' ? 'bg-indigo-600 text-white' : 'bg-gray-300 text-gray-600'
              }`}>
                3
              </div>
              <span className={`ml-2 text-sm font-medium ${
                currentStep === 'review' ? 'text-indigo-600' : 'text-gray-600'
              }`}>
                Review
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Checkout Flow */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Step 1: Address Selection */}
            {currentStep === 'address' && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">Select Delivery Address</h2>
                  {!showAddressForm && (
                    <button
                      onClick={() => {
                        setEditingAddress(null);
                        setShowAddressForm(true);
                      }}
                      className="text-indigo-600 hover:text-indigo-700 font-medium text-sm"
                    >
                      + Add New Address
                    </button>
                  )}
                </div>

                {showAddressForm ? (
                  <AddressForm
                    initialData={editingAddress || undefined}
                    onSave={handleSaveAddress}
                    onCancel={() => {
                      setShowAddressForm(false);
                      setEditingAddress(null);
                    }}
                  />
                ) : (
                  <div className="space-y-4">
                    {savedAddresses.map((address) => (
                      <AddressCard
                        key={address.id}
                        address={address}
                        isSelected={selectedAddress?.id === address.id}
                        onSelect={() => setSelectedAddress(address)}
                        onEdit={() => handleEditAddress(address)}
                        onDelete={() => handleDeleteAddress(address.id)}
                      />
                    ))}
                  </div>
                )}

                {!showAddressForm && (
                  <button
                    onClick={handleContinueToPayment}
                    disabled={!selectedAddress}
                    className="mt-6 w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    Continue to Payment
                  </button>
                )}
              </div>
            )}

            {/* Step 2: Payment Method */}
            {currentStep === 'payment' && (
              <div className="space-y-6">
                {/* Selected Address Summary */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Delivery Address</h3>
                    <button
                      onClick={() => setCurrentStep('address')}
                      className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
                    >
                      Change
                    </button>
                  </div>
                  {selectedAddress && (
                    <div className="text-sm text-gray-600">
                      <p className="font-medium text-gray-900">{selectedAddress.fullName}</p>
                      <p>{selectedAddress.addressLine1}</p>
                      {selectedAddress.addressLine2 && <p>{selectedAddress.addressLine2}</p>}
                      <p>{selectedAddress.city}, {selectedAddress.state} {selectedAddress.pincode}</p>
                      <p className="mt-1">Phone: {selectedAddress.phone}</p>
                    </div>
                  )}
                </div>

                {/* Payment Methods */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Select Payment Method</h2>
                  <PaymentMethod
                    methods={paymentMethods}
                    selectedMethod={selectedPayment}
                    onSelect={setSelectedPayment}
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setCurrentStep('address')}
                    className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleContinueToReview}
                    disabled={!selectedPayment}
                    className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    Continue to Review
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Review & Place Order */}
            {currentStep === 'review' && (
              <div className="space-y-6">
                {/* Address Summary */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Delivery Address</h3>
                    <button
                      onClick={() => setCurrentStep('address')}
                      className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
                    >
                      Change
                    </button>
                  </div>
                  {selectedAddress && (
                    <div className="text-sm text-gray-600">
                      <p className="font-medium text-gray-900">{selectedAddress.fullName}</p>
                      <p>{selectedAddress.addressLine1}</p>
                      {selectedAddress.addressLine2 && <p>{selectedAddress.addressLine2}</p>}
                      <p>{selectedAddress.city}, {selectedAddress.state} {selectedAddress.pincode}</p>
                      <p className="mt-1">Phone: {selectedAddress.phone}</p>
                    </div>
                  )}
                </div>

                {/* Payment Summary */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Payment Method</h3>
                    <button
                      onClick={() => setCurrentStep('payment')}
                      className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
                    >
                      Change
                    </button>
                  </div>
                  {selectedPayment && (
                    <div className="text-sm text-gray-600">
                      <p className="font-medium text-gray-900">{selectedPayment.label}</p>
                    </div>
                  )}
                </div>

                {/* Order Items */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Items ({cart.length})</h3>
                  <div className="space-y-4">
                    {cart.map((cartItem) => {
                      const price = cartItem.product.discountPrice || cartItem.product.price;
                      return (
                        <div key={`${cartItem.product._id}-${cartItem.variant?.size || ''}-${cartItem.variant?.color || ''}`} className="flex gap-4">
                          <img
                            src={cartItem.product.images[0] || 'https://via.placeholder.com/150'}
                            alt={cartItem.product.name}
                            className="w-20 h-20 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{cartItem.product.name}</h4>
                            {cartItem.variant && (
                              <p className="text-sm text-gray-500">
                                {cartItem.variant.size && `Size: ${cartItem.variant.size}`}
                                {cartItem.variant.size && cartItem.variant.color && ' • '}
                                {cartItem.variant.color && `Color: ${cartItem.variant.color}`}
                              </p>
                            )}
                            <p className="text-sm text-gray-500">Qty: {cartItem.quantity}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-gray-900">${(price * cartItem.quantity).toFixed(2)}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setCurrentStep('payment')}
                    className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={isProcessing}
                    className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Processing...
                      </span>
                    ) : (
                      'Place Order'
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
              <OrderSummary cart={cartItemsForSummary} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
