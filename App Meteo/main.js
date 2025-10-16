const API_KEY = "b94f50615863f5d5ec4edce3892b3212";

const majorCities = {
  // --- ITALIA ---
  Roma: { lat: 41.9028, lon: 12.4964, country: "IT" },
  Milano: { lat: 45.4642, lon: 9.19, country: "IT" },
  Napoli: { lat: 40.8518, lon: 14.2681, country: "IT" },
  Torino: { lat: 45.0703, lon: 7.6869, country: "IT" },
  Palermo: { lat: 38.1157, lon: 13.3615, country: "IT" },
  Genova: { lat: 44.4056, lon: 8.9463, country: "IT" },
  Bologna: { lat: 44.4949, lon: 11.3426, country: "IT" },
  Firenze: { lat: 43.7696, lon: 11.2558, country: "IT" },
  Bari: { lat: 41.1171, lon: 16.8719, country: "IT" },
  Catania: { lat: 37.5079, lon: 15.083, country: "IT" },
  Venezia: { lat: 45.4408, lon: 12.3155, country: "IT" },
  Verona: { lat: 45.4384, lon: 10.9916, country: "IT" },
  Cagliari: { lat: 39.2238, lon: 9.1217, country: "IT" },

  // --- EUROPA ---
  Londra: { lat: 51.5074, lon: -0.1278, country: "GB" },
  Parigi: { lat: 48.8566, lon: 2.3522, country: "FR" },
  Madrid: { lat: 40.4168, lon: -3.7038, country: "ES" },
  Barcellona: { lat: 41.3851, lon: 2.1734, country: "ES" },
  Berlino: { lat: 52.52, lon: 13.405, country: "DE" },
  Mosca: { lat: 55.7558, lon: 37.6173, country: "RU" },
  Amsterdam: { lat: 52.3676, lon: 4.9041, country: "NL" },
  Bruxelles: { lat: 50.8503, lon: 4.3517, country: "BE" },
  Vienna: { lat: 48.2082, lon: 16.3738, country: "AT" },
  Zurigo: { lat: 47.3769, lon: 8.5417, country: "CH" },
  Atene: { lat: 37.9838, lon: 23.7275, country: "GR" },
  Lisbona: { lat: 38.7223, lon: -9.1393, country: "PT" },
  Dublino: { lat: 53.3498, lon: -6.2603, country: "IE" },
  Stoccolma: { lat: 59.3293, lon: 18.0686, country: "SE" },
  Oslo: { lat: 59.9139, lon: 10.7522, country: "NO" },
  Copenaghen: { lat: 55.6761, lon: 12.5683, country: "DK" },
  Varsavia: { lat: 52.2297, lon: 21.0122, country: "PL" },
  Praga: { lat: 50.0755, lon: 14.4378, country: "CZ" },

  // --- AMERICHE ---
  "New York": { lat: 40.7128, lon: -74.006, country: "US" },
  "Los Angeles": { lat: 34.0522, lon: -118.2437, country: "US" },
  Chicago: { lat: 41.8781, lon: -87.6298, country: "US" },
  "San Francisco": { lat: 37.7749, lon: -122.4194, country: "US" },
  Toronto: { lat: 43.6532, lon: -79.3832, country: "CA" },
  Vancouver: { lat: 49.2827, lon: -123.1207, country: "CA" },
  "Città del Messico": { lat: 19.4326, lon: -99.1332, country: "MX" },
  "San Paolo": { lat: -23.5505, lon: -46.6333, country: "BR" },
  "Rio de Janeiro": { lat: -22.9068, lon: -43.1729, country: "BR" },
  "Buenos Aires": { lat: -34.6037, lon: -58.3816, country: "AR" },
  Lima: { lat: -12.0464, lon: -77.0428, country: "PE" },
  Bogotà: { lat: 4.711, lon: -74.0721, country: "CO" },

  // --- ASIA ---
  Tokyo: { lat: 35.6895, lon: 139.6917, country: "JP" },
  Pechino: { lat: 39.9042, lon: 116.4074, country: "CN" },
  Shanghai: { lat: 31.2304, lon: 121.4737, country: "CN" },
  "Hong Kong": { lat: 22.3193, lon: 114.1694, country: "HK" },
  Singapore: { lat: 1.3521, lon: 103.8198, country: "SG" },
  Seoul: { lat: 37.5665, lon: 126.978, country: "KR" },
  Delhi: { lat: 28.7041, lon: 77.1025, country: "IN" },
  Mumbai: { lat: 19.076, lon: 72.8777, country: "IN" },
  Bangkok: { lat: 13.7563, lon: 100.5018, country: "TH" },
  Dubai: { lat: 25.2048, lon: 55.2708, country: "AE" },
  Istanbul: { lat: 41.0082, lon: 28.9784, country: "TR" },

  // --- AFRICA e OCEANIA ---
  "Il Cairo": { lat: 30.0444, lon: 31.2357, country: "EG" },
  Lagos: { lat: 6.5244, lon: 3.3792, country: "NG" },
  Johannesburg: { lat: -26.2041, lon: 28.0473, country: "ZA" },
  "Città del Capo": { lat: -33.9249, lon: 18.4241, country: "ZA" },
  Sydney: { lat: -33.8688, lon: 151.2093, country: "AU" },
  Melbourne: { lat: -37.8136, lon: 144.9631, country: "AU" },
  Auckland: { lat: -36.8485, lon: 174.7633, country: "NZ" },
};

async function getWeather() {
  const cityInput = document.getElementById("cityInput").value.trim();
  const result = document.getElementById("weatherResult");

  if (!cityInput) {
    result.innerHTML = '<p style="color: #c53030;">Inserisci una città</p>';
    return;
  }

  result.innerHTML = "<p>Caricamento...</p>";

  try {
    let lat, lon, name, country;

    const cityKey = Object.keys(majorCities).find(
      (key) => key.toLowerCase() === cityInput.toLowerCase()
    );

      if (cityKey) {
        
      lat = majorCities[cityKey].lat;
      lon = majorCities[cityKey].lon;
      name = cityKey;
      country = majorCities[cityKey].country;
    } else {

      const geoRes = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${cityInput}&limit=1&appid=${API_KEY}`
      );
      const geoData = await geoRes.json();

      if (geoData.length === 0) {
        result.innerHTML = '<p style="color: #c53030;">Città non trovata</p>';
        return;
      }

      lat = geoData[0].lat;
      lon = geoData[0].lon;
      name = geoData[0].name;
      country = geoData[0].country;
    }

    const weatherRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=it`
    );
    const weather = await weatherRes.json();

    result.innerHTML = `
        <div class="weather-card">
            <h2>${name}, ${country}</h2>
            <div class="temp">${Math.round(weather.main.temp)}°C</div>
            <p>${weather.weather[0].description}</p>
            <div class="details">
                <span>💧 ${weather.main.humidity}%</span>
                <span>💨 ${weather.wind.speed} m/s</span>
            </div>
        </div>
    `;
  } catch (error) {
    console.error("Errore:", error);
    result.innerHTML =
      '<p style="color: #c53030;">Errore nel caricamento dei dati. Controlla la chiave API o la connessione.</p>';
  }
}

document.getElementById("getWeatherBtn").addEventListener("click", getWeather);
document.getElementById("cityInput").addEventListener("keypress", (e) => {
  if (e.key === "Enter") getWeather();
});
