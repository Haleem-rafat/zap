export const formatCurrency = (amount: number): string => {
  const finalRes = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);

  return finalRes;
};
