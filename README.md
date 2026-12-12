
# 💱 Currency Converter (REST API Integration)

A currency converter that gets exchange rates from a REST API using JavaScript `fetch()` and `async/await`, reads the JSON response and shows the converted amount.

## 🔌 API Integration

**API used:** [fawazahmed0 Exchange API](https://github.com/fawazahmed0/exchange-api) (free, no API key, updated daily)

**Method:** `GET`

**Endpoint:**
```
https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/{from}.json
```

**Sample response** for `usd.json` (shortened):
```json
{
  "date": "2026-12-11",
  "usd": { "inr": 92.39606052, "eur": 0.92570158 }
}
```

**Request flow:**

1. Read the selected currencies and convert the codes to lowercase.
2. Call the endpoint with `fetch()` and `await` the response.
3. Parse the JSON with `response.json()`.
4. Read the rate with `data[from][to]` and multiply it by the amount.
5. Show the result and the rate date.

**Handling problems:** a loading spinner blocks repeat requests, `try...catch` shows a message if the request fails, and a missing rate shows "Rate not available".

## ✨ Features

- Convert between many currencies
- Country flags for the selected currencies
- One-click swap button
- Quick amount buttons (10, 100, 500, 1000)
- Loading spinner and error messages
- Animated background and result effects
- Mobile-friendly design

## 🛠️ Tech Stack

- HTML5
- CSS3
- JavaScript (Fetch API, async/await)
- [fawazahmed0 currency-api](https://github.com/fawazahmed0/exchange-api) for exchange rates
- [FlagsAPI](https://flagsapi.com) for flags
- [Font Awesome](https://fontawesome.com) for icons

## 📁 Project Structure

```
currency-converter-api-integration/
├── index.html          # Page structure
├── style.css           # Design and animations
├── app.js              # Conversion logic
├── codes.js            # Currency and country codes
├── Documentation.pdf   # Detailed code explanation
└── README.md
```

## 🚀 How to Run

1. Download or clone this repository:
   ```bash
   git clone https://github.com/Meet-ux/currency-converter-api-integration.git
   ```
2. Open `index.html` in your browser.

An internet connection is needed for rates, flags and icons.

## 📖 How It Works

1. Enter an amount.
2. Choose the "From" and "To" currencies.
3. Click **Get Exchange Rate** or press Enter.

Rates are updated daily, so they may differ from live market rates.

## 👤 Author

**Meet Prajapat**

- GitHub: [Meet-ux](https://github.com/Meet-ux)
- LinkedIn: [meet-prajapat](https://www.linkedin.com/in/meet-prajapat-327796272/)
