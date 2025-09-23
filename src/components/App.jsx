import { useState, useEffect } from "react";
import Header from "./Header";
import CurrencyForm from "./CurrencyForm";
import Logo from "./Logo";
import Footer from "./Footer";

import "./App.css";
const url =
  "https://api.exchangeratesapi.io/latest?access_key=1b1eab4ba6d31cd5b1e6a2626c262e78";

function App() {
  const [amountInFrom, setAmountInFrom] = useState(true);
  const [currencyOptions, setCurrencyOptions] = useState([]);
  const [fromCurrency, setFromCurrency] = useState();
  const [toCurrency, setToCurrency] = useState();
  const [fromAmount, setFromAmount] = useState(1);
  const [toAmount, setToAmount] = useState(1);
  const [exchangeRates, setExchangeRates] = useState({});

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        const currencyRates = Object.keys(data.rates);
        setCurrencyOptions([data.base, ...currencyRates]);
        setFromCurrency(data.base);
        setToCurrency(currencyRates[0]);
        setExchangeRates(data.rates);
      });
  }, []);

  function currencyConverter(amount, fromCurrency, toCurrency, rates) {
    console.log(exchangeRates);
    return ((amount / rates[fromCurrency]) * rates[toCurrency]).toFixed(3);
  }

  useEffect(() => {
    if (amountInFrom) {
      setToAmount(
        currencyConverter(fromAmount, fromCurrency, toCurrency, exchangeRates)
      );
    } else {
      setFromAmount(
        currencyConverter(toAmount, toCurrency, fromCurrency, exchangeRates)
      );
    }
  }, [
    fromAmount,
    toAmount,
    fromCurrency,
    toCurrency,
    amountInFrom,
    exchangeRates,
  ]);

  return (
    <div className="app">
      <Header />
      <div className="currency-form">
        <div>
          <h4>FROM:</h4>

          <CurrencyForm
            amountInFrom={amountInFrom}
            onSetAmountInFrom={setAmountInFrom}
            value={true}
            currencyOptions={currencyOptions}
            selectedCurrency={fromCurrency}
            onChangeCurrency={(e) => setFromCurrency(e.target.value)}
            amount={fromAmount}
            onSetAmount={setFromAmount}
          />
        </div>

        <div>
          <h4>TO:</h4>
          <CurrencyForm
            currencyOptions={currencyOptions}
            amountInFrom={amountInFrom}
            onSetAmountInFrom={setAmountInFrom}
            value={false}
            selectedCurrency={toCurrency}
            onChangeCurrency={(e) => setToCurrency(e.target.value)}
            amount={toAmount}
            onSetAmount={setToAmount}
          />
        </div>
      </div>
      <Logo />
      <Footer />
    </div>
  );
}

export default App;
