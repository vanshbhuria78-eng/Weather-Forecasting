const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const message = document.getElementById("message");
const currentBox = document.getElementById("current");
const forecastBox = document.getElementById("forecast");

const weatherText = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Fog",
  51: "Light drizzle",
  53: "Drizzle",
  55: "Dense drizzle",
  61: "Light rain",
  63: "Rain",
  65: "Heavy rain",
  71: "Light snow",
  73: "Snow",
  75: "Heavy snow",
  80: "Rain showers",
  81: "Rain showers",
  82: "Heavy rain showers",
  95: "Thunderstorm"
};

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const city = cityInput.value.trim();
  if (!city) return;

  message.textContent = "Loading weather...";
  currentBox.classList.add("hidden");
  forecastBox.innerHTML = "";

  try {
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
    );

    const geoData = await geoResponse.json();

    if (!geoData.results?.length) {
      throw new Error("City not found!");
    }

    const place = geoData.results[0];

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=5&timezone=auto`;

    const response = await fetch(url);
    const data = await response.json();

    const now = data.current;

    currentBox.innerHTML = `
      <h2>${place.name}, ${place.country}</h2>
      <p class="temperature">${Math.round(now.temperature_2m)}°C</p>
      <h3>${weatherText[now.weather_code] || "Current Weather"}</h3>
      <div class="details">
        <span>Feels like: ${now.apparent_temperature}°C</span>
        <span>Humidity: ${now.relative_humidity_2m}%</span>
        <span>Wind: ${now.wind_speed_10m} km/h</span>
      </div>
    `;

    currentBox.classList.remove("hidden");

    data.daily.time.forEach((date, i) => {
      const day = document.createElement("article");
      day.className = "day";

      day.innerHTML = `
        <strong>${date}</strong>
        <p>${weatherText[data.daily.weather_code[i]] || "Weather"}</p>
        <b>${Math.round(data.daily.temperature_2m_max[i])}° /
        ${Math.round(data.daily.temperature_2m_min[i])}°</b>
      `;

      forecastBox.appendChild(day);
    });

    message.textContent = "";

  } catch (error) {
    message.textContent = error.message || "Something went wrong!";
  }
});

cityInput.value = "Kangra";
form.requestSubmit();
