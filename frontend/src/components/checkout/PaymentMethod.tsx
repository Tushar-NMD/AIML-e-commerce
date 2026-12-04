interface PaymentMethodType {
  id: string;
  type: 'card' | 'upi' | 'netbanking' | 'cod';
  label: string;
}

interface PaymentMethodProps {
  methods: PaymentMethodType[];
  selectedMethod: PaymentMethodType | null;
  onSelect: (method: PaymentMethodType) => void;
}

const PaymentMethod = ({ methods, selectedMethod, onSelect }: PaymentMethodProps) => {
  const getMethodIcon = (type: string) => {
    switch (type) {
      case 'card':
        return (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
        );
      case 'upi':
        return (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        );
      case 'netbanking':
        return (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        );
      case 'cod':
        return (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        );
      default:
        return null;
    }
  };

  const getMethodDescription = (type: string) => {
    switch (type) {
      case 'card':
        return 'Pay securely with your credit or debit card';
      case 'upi':
        return 'Fast & secure UPI payments';
      case 'netbanking':
        return 'Direct payment from your bank account';
      case 'cod':
        return 'Pay with cash when you receive your order';
      default:
        return '';
    }
  };

  return (
    <div className="space-y-3">
      {methods.map((method) => {
        const isSelected = selectedMethod?.id === method.id;

        return (
          <button
            key={method.id}
            onClick={() => onSelect(method)}
            className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
              isSelected
                ? 'border-indigo-600 bg-indigo-50 shadow-lg'
                : 'border-gray-200 hover:border-indigo-300 bg-white'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    isSelected ? 'bg-indigo-100' : 'bg-gray-100'
                  }`}
                >
                  <div className={isSelected ? 'text-indigo-600' : 'text-gray-600'}>
                    {getMethodIcon(method.type)}
                  </div>
                </div>
                <div>
                  <h3 className={`font-semibold ${isSelected ? 'text-indigo-900' : 'text-gray-900'}`}>
                    {method.label}
                  </h3>
                  <p className="text-sm text-gray-600">{getMethodDescription(method.type)}</p>
                </div>
              </div>
              {isSelected && (
                <div className="w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default PaymentMethod;
