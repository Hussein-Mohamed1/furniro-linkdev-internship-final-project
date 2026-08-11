import { useCurrency } from "../../../context/CurrencyContext";

export default function CurrencySelector() {
  const { selectedCurrency, currencies, changeCurrency } = useCurrency();

  return (
    <div className="flex flex-col gap-2 font-primary">
      <label className="text-sm font-semibold text-heading">Currency</label>
      <select
        value={selectedCurrency.code}
        onChange={(e) => changeCurrency(e.target.value)}
        className="w-full rounded-lg border border-primary bg-white p-2.5 text-sm text-text-dark outline-none cursor-pointer transition-colors"
      >
        {currencies.map((curr) => (
          <option key={curr.code} value={curr.code}>
            {curr.label}
          </option>
        ))}
      </select>
    </div>
  );
}
