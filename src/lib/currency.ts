const rates: Record<string, number> = {
  IDR: 1,
  SGD: 1 / 11000,
  USD: 1 / 15000,
  AUD: 1 / 10000,
  CAD: 1 / 11500,
  CHF: 1 / 17000
};

const symbols: Record<string, string> = {
  IDR: 'Rp',
  SGD: 'S$',
  USD: '$',
  AUD: 'A$',
  CAD: 'C$',
  CHF: 'CHF'
};

export const formatCurrency = (priceInIDR: number, currency: string) => {
  const rate = rates[currency] || 1;
  const symbol = symbols[currency] || currency;
  
  const converted = priceInIDR * rate;
  
  if (currency === 'IDR') {
    return `${symbol} ${converted.toLocaleString('id-ID')}`;
  }
  
  // For foreign currencies, show up to 2 decimal places
  return `${symbol} ${converted.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
};
