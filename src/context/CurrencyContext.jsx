import { createContext, useContext, useState } from "react";

export const CURRENCIES = [
  { code: "INR", symbol: "Rs.", label: "Indian Rupee (Rs.)", rate: 1 },
  { code: "USD", symbol: "$", label: "US Dollar ($)", rate: 0.012 },

  { code: "EGP", symbol: "EGP", label: "Egyptian Pound (EGP)", rate: 0.58 },
  { code: "SAR", symbol: "⃁", label: "Saudi Riyal (⃁)", rate: 0.045 },
];

const CurrencyContext = createContext(null);

export function CurrencyProvider({ children }) {
  const [selectedCurrency, setSelectedCurrency] = useState(() => {
    try {
      const saved = localStorage.getItem("selectedCurrency");
      return saved ? JSON.parse(saved) : CURRENCIES[0];
    } catch {
      return CURRENCIES[0];
    }
  });

  const changeCurrency = (currencyCode) => {
    const found = CURRENCIES.find((c) => c.code === currencyCode) || CURRENCIES[0];
    setSelectedCurrency(found);
    try {
      localStorage.setItem("selectedCurrency", JSON.stringify(found));
    } catch (e) {
      console.warn("Could not save currency to localStorage", e);
    }
  };

  const formatPrice = (priceInBaseRs) => {
    const amount = Number(priceInBaseRs || 0) * selectedCurrency.rate;
    return `${selectedCurrency.symbol} ${amount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  return (
    <CurrencyContext.Provider
      value={{
        selectedCurrency,
        currencies: CURRENCIES,
        changeCurrency,
        formatPrice,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    return {
      selectedCurrency: CURRENCIES[0],
      currencies: CURRENCIES,
      changeCurrency: () => { },
      formatPrice: (val) =>
        `Rs. ${Number(val || 0).toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`,
    };
  }
  return context;
}
