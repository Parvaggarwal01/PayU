export const fetchExchangeRates = async (): Promise<Record<string, number>> => {
  try {
    const response = await fetch('https://api.exchangerate-api.com/v4/latest/INR');
    const data = await response.json();
    return data.rates || {};
  } catch (error) {
    console.error('Failed to fetch rates:', error);
    return {};
  }
};
