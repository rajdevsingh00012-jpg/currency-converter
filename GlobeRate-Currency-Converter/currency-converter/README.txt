# GlobeRate Currency Converter

## Run locally
1. Extract the ZIP.
2. Open the `currency-converter` folder in VS Code.
3. Install the VS Code **Live Server** extension (recommended).
4. Right-click `index.html` and choose **Open with Live Server**.
   Alternatively, double-click `index.html` to open it in a browser.

## Features
- Currency conversion using Frankfurter's public API (no API key required).
- Country flag images for both selected currencies.
- Historical exchange-rate chart with 1M, 3M, 6M and 1Y ranges.
- Swap currencies and automatic rate refresh every five minutes.

## Notes
This is a client-side website built with HTML, CSS and JavaScript. It uses public APIs:
- https://api.frankfurter.app — exchange rates and historical data.
- https://flagcdn.com — country flag images.
- Chart.js via jsDelivr CDN — chart rendering.

The Frankfurter API is based on reference exchange-rate data and may not update tick-by-tick. It is not a trading or payment quote.
