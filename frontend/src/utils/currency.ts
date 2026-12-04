/**
 * Format price in Indian Rupees
 * @param amount - Price amount
 * @returns Formatted price string with ₹ symbol
 */
export const formatPrice = (amount: number): string => {
  return `₹${amount.toLocaleString('en-IN', {
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  })}`;
};

/**
 * Format price with decimals
 * @param amount - Price amount
 * @returns Formatted price string with ₹ symbol and 2 decimal places
 */
export const formatPriceWithDecimals = (amount: number): string => {
  return `₹${amount.toLocaleString('en-IN', {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  })}`;
};
