import CurrencyInput from "./CurrencyInput";

export default function CurrencyForm({
  currencyOptions,
  fromCurrency,
  toCurrency,
  onChangeCurrencyfrom,
  onChangeCurrencyto,
  onSetAmountInFrom,
  fromAmount,
  toAmount,
  setFromAmount,
  setToAmount,
}) {
  return (
    <form className="currency-form">
      <div className="from">
        <div>
          <input
            type="text"
            value={fromAmount}
            onChange={(e) => {
              setFromAmount(e.target.value);
              onSetAmountInFrom(true);
            }}
          />
        </div>

        <div>
          <CurrencyInput
            currencyOptions={currencyOptions}
            selectedCurrency={fromCurrency}
            onChangeCurrency={onChangeCurrencyfrom}
          />
        </div>
      </div>

      <div className="to">
        <input
          type="text"
          value={toAmount}
          onChange={(e) => {
            setToAmount(e.target.value);
            onSetAmountInFrom(false);
          }}
        />
        <div>
          <CurrencyInput
            currencyOptions={currencyOptions}
            selectedCurrency={toCurrency}
            onChangeCurrency={onChangeCurrencyto}
          />
        </div>
      </div>
    </form>
  );
}
