interface Address {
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

interface AddressCardProps {
  address: Address;
  isSelected?: boolean;
  onSelect?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  showActions?: boolean;
}

const AddressCard = ({
  address,
  isSelected = false,
  onSelect,
  onEdit,
  onDelete,
  showActions = true,
}: AddressCardProps) => {
  return (
    <div
      onClick={onSelect}
      className={`relative p-6 rounded-xl border-2 transition-all cursor-pointer ${
        isSelected
          ? 'border-indigo-600 bg-indigo-50 shadow-lg'
          : 'border-gray-200 hover:border-indigo-300 bg-white'
      }`}
    >
      {/* Selected Indicator */}
      {isSelected && (
        <div className="absolute top-4 right-4 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
      )}

      {/* Type & Default Badge */}
      {!isSelected && (
        <div className="absolute top-4 right-4 flex gap-2">
          <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
            address.type === 'home' ? 'bg-blue-100 text-blue-700' :
            address.type === 'work' ? 'bg-purple-100 text-purple-700' :
            'bg-gray-100 text-gray-700'
          }`}>
            {address.type.charAt(0).toUpperCase() + address.type.slice(1)}
          </span>
          {address.isDefault && (
            <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
              Default
            </span>
          )}
        </div>
      )}

      {/* Address Content */}
      <div className="flex items-start space-x-3 mb-3">
        <div className="mt-0.5">
          <svg className={`w-5 h-5 ${isSelected ? 'text-indigo-600' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-1">{address.fullName}</h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            {address.addressLine1}
            {address.addressLine2 && <>, {address.addressLine2}</>}
          </p>
          <p className="text-sm text-gray-700">
            {address.city}, {address.state} {address.pincode}
          </p>
          <p className="text-sm text-gray-700">{address.country}</p>
          <p className="text-sm text-gray-600 mt-2">
            Phone: <span className="font-medium">{address.phone}</span>
          </p>
        </div>
      </div>

      {/* Actions */}
      {showActions && (
        <div className="flex items-center space-x-3 mt-4 pt-4 border-t border-gray-200">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit?.();
            }}
            className="flex items-center space-x-1 text-sm text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <span>Edit</span>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete?.();
            }}
            className="flex items-center space-x-1 text-sm text-red-600 hover:text-red-700 font-medium transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span>Delete</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default AddressCard;
