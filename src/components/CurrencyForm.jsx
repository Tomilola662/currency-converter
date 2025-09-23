import CurrencyInput from "./CurrencyInput";

export default function CurrencyForm({
  onSetAmountInFrom,
  value,
  currencyOptions,
  selectedCurrency,
  onChangeCurrency,
  amount,
  onSetAmount,
}) {
  return (
    <div className="input-section">
      <input
        type="text"
        value={amount}
        onChange={(e) => {
          onSetAmount(e.target.value);
          onSetAmountInFrom(value);
        }}
      />
      <CurrencyInput
        currencyOptions={currencyOptions}
        selectedCurrency={selectedCurrency}
        onChangeCurrency={onChangeCurrency}
      />
    </div>
  );
}
