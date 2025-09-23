export default function CurrencyInput({
  currencyOptions,
  selectedCurrency,
  onChangeCurrency,
}) {
  return (
    <select value={selectedCurrency} onChange={onChangeCurrency}>
      {currencyOptions.map((rate) => (
        <option value={rate} key={rate}>
          {rate}
        </option>
      ))}
    </select>
  );
}
