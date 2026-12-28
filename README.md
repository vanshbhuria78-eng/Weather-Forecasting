# Weather Forecasting Project

**Author:** Vansh Bhuria  
**Type:** Academic / learning project  
**Technologies:** HTML, CSS, JavaScript, Fetch API

## Overview
A responsive weather application that lets a user search for a city and view current weather conditions plus a five-day forecast.

## Features
- Search for a city by name.
- Displays temperature, apparent temperature, humidity and wind speed.
- Shows a five-day forecast with daily high/low temperatures.
- Responsive layout for mobile and desktop.
- Handles unknown cities and network errors.

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern browser. If your browser restricts local requests, run a local server:
   - Python: `python -m http.server 8000`
   - Then visit `http://localhost:8000`.
3. Search for a city such as Kangra, Delhi or Jalandhar.

## Data source
Weather and geocoding data are fetched from the free [Open-Meteo API](https://open-meteo.com/). No API key is required for this learning demo. Please review the provider's terms before production use.

## Project learning outcomes
- DOM selection and event handling
- Working with asynchronous JavaScript (`async` / `await`)
- Fetching and displaying JSON from public APIs
- Basic responsive UI design
- Handling errors and empty search results

## Notes
This is a student learning project, not a professional weather-warning service. Forecast availability and accuracy depend on the external data provider.
