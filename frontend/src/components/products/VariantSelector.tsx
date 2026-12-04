import { Check } from 'lucide-react';

interface Variant {
  size?: string;
  color?: string;
  stock: number;
  priceModifier?: number;
}

interface VariantSelectorProps {
  variants?: Variant[];
  selectedVariant: Variant | null;
  onVariantChange: (variant: Variant) => void;
}

const VariantSelector = ({ variants, selectedVariant, onVariantChange }: VariantSelectorProps) => {
  if (!variants || variants.length === 0) return null;

  const sizes = [...new Set(variants.map((v) => v.size).filter(Boolean))];
  const colors = [...new Set(variants.map((v) => v.color).filter(Boolean))];

  const getVariantBySelection = (size?: string, color?: string) => {
    return variants.find((v) => {
      if (size && color) return v.size === size && v.color === color;
      if (size) return v.size === size;
      if (color) return v.color === color;
      return false;
    });
  };

  return (
    <div className="space-y-6">
      {/* Size Selection */}
      {sizes.length > 0 && (
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            Size: {selectedVariant?.size && <span className="text-blue-600">{selectedVariant.size}</span>}
          </label>
          <div className="flex flex-wrap gap-3">
            {sizes.map((size) => {
              const variant = getVariantBySelection(size, selectedVariant?.color);
              const isSelected = selectedVariant?.size === size;
              const isOutOfStock = variant && variant.stock === 0;

              return (
                <button
                  key={size}
                  onClick={() => variant && !isOutOfStock && onVariantChange(variant)}
                  disabled={isOutOfStock}
                  className={`min-w-[60px] px-4 py-3 rounded-lg border-2 font-medium text-sm transition-all ${
                    isOutOfStock
                      ? 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed line-through'
                      : isSelected
                      ? 'border-blue-600 bg-blue-50 text-blue-700 ring-2 ring-blue-200'
                      : 'border-gray-300 hover:border-blue-400 text-gray-900'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Color Selection */}
      {colors.length > 0 && (
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            Color: {selectedVariant?.color && <span className="text-blue-600 capitalize">{selectedVariant.color}</span>}
          </label>
          <div className="flex flex-wrap gap-3">
            {colors.map((color) => {
              const variant = getVariantBySelection(selectedVariant?.size, color);
              const isSelected = selectedVariant?.color === color;
              const isOutOfStock = variant && variant.stock === 0;

              const colorMap: Record<string, string> = {
                black: 'bg-gray-900',
                white: 'bg-white border-gray-300',
                red: 'bg-red-500',
                blue: 'bg-blue-500',
                green: 'bg-green-500',
                yellow: 'bg-yellow-400',
                purple: 'bg-purple-500',
                pink: 'bg-pink-500',
                gray: 'bg-gray-500',
              };

              return (
                <button
                  key={color}
                  onClick={() => variant && !isOutOfStock && onVariantChange(variant)}
                  disabled={isOutOfStock}
                  className={`relative w-12 h-12 rounded-full border-2 transition-all ${
                    isOutOfStock
                      ? 'opacity-30 cursor-not-allowed'
                      : isSelected
                      ? 'border-blue-600 ring-2 ring-blue-200'
                      : 'border-gray-300 hover:border-blue-400'
                  }`}
                  title={color}
                >
                  <div className={`w-full h-full rounded-full ${colorMap[color || ''] || 'bg-gray-400'}`}>
                    {isSelected && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                          <Check size={16} className="text-blue-600" />
                        </div>
                      </div>
                    )}
                    {isOutOfStock && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-0.5 h-14 bg-red-500 rotate-45" />
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Stock Warning */}
      {selectedVariant && selectedVariant.stock > 0 && selectedVariant.stock < 10 && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
          <p className="text-sm text-orange-800 font-medium">
            Only {selectedVariant.stock} left in stock!
          </p>
        </div>
      )}
    </div>
  );
};

export default VariantSelector;
