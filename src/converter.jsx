import { useMemo } from "react";
import { useState } from "react";

const rates = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.78,
  JPY: 156.7,
  NGN: 1601.5,
  CAD: 1.36,
}

const currencySymbols ={
  USD: "$",
  EUR: "€",
  GBP: "£",
  JPY: "¥",
  NGN: "₦",
  CAD: "C$",
}

const currencyNames = {
  USD: "US Dollar",
  EUR: "Euro",
  GBP: "British Pound",
  JPY: "Japanese Yen",
  NGN: "Nigerian Naira",
  CAD: "Canadian Dollar",
}
export function CurrencyConverter() {
  const [amount, setAmount]=useState("")
  const [fromCurrency, setFromCurrency]=useState("USD")
  const [toCurrency, setToCurrency]=useState("EUR")

  const convertedAmount = useMemo(() =>{
    const result ={}
    const numericAmount = parseFloat(amount)
    if(!isNaN(numericAmount) && amount > 0){
      const baseAmount = numericAmount / rates[fromCurrency]
      Object.keys(rates).forEach((currency) =>{
        result[currency] = baseAmount * rates[currency]
      })
    }
    return result 
  }, [amount, fromCurrency])

  const convertedValue = convertedAmount[toCurrency]
  const hasResulted = convertedValue !== undefined && !isNaN(convertedValue) && amount !== "";

  return(
    <div className="converterForm">
      <div className="card">
        <div className="header">
          <h2 >Currency Converter App</h2>
          <p> Fast . Accurate . Simple</p>
        </div>

        <div className="field">
          <label className="label">Amount</label>

          <div className="inputWrapper">
            <span>{currencySymbols[fromCurrency]}</span>
            <input
            className="userInput"
            type="number"
            value = {amount}
            onChange={(e) =>setAmount(e.target.value)}
            min="0"
            placeholder="0.00"/>
          </div>
        </div>

        <div className="row">
          <div className="field">
            <label className="label"> From </label>
            <select
              value={fromCurrency}
              className="select"
              onChange={(e) =>setFromCurrency(e.target.value)}
            >
              {Object.keys(rates).map((currency)=>(
                <option key={currency} value={currency}>
                  {currency} — {currencyNames[currency]}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>To</label>
            <select
              className="select"
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
            >
              {Object.keys(rates).map((currency)=>(
                <option Key={currency} value={currency}>
                  {currency} - {currencyNames[currency]}
                </option>
              ))}
            </select>
          </div>
        </div>

        

        <div className="resultBox">
          {hasResulted ? (
            <>
              <p className="resultLabel">Converted Amount</p>
              <p className="resultAmount">
                {currencySymbols[toCurrency]}
                {convertedValue.toFixed(2)}
              </p>
              <p className="resultCode">
                {convertedValue.toFixed(2)} {toCurrency}
              </p>
              <p className="resultRate">
                {fromCurrency} ={" "}
                {(rates[toCurrency] / rates[fromCurrency]).toFixed(4)}{" "}
                {toCurrency}

              </p>
            </>
          ) : (
            <div className="placeHolder">
              <p className="placeholderIcon">💱</p>
              <p className="placeholderText">Enter an amount above to see the conversion</p>
            </div>
          )}
        </div>
      </div> 
    </div>
  )
}