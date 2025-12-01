const citySelect = document.getElementById('city-select');
const getWeatherBtn = document.getElementById('get-weather-btn');
const weatherDisplay = document.getElementById('weather-display');

async function getWeather(city) {
  try {
    const response = await fetch(`https://weather-proxy.freecodecamp.rocks/api/city/${city}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch weather data');
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    return null;
  }
}

async function showWeather(city) {
  const weatherData = await getWeather(city);
  
  if (!weatherData) {
    alert('Something went wrong, please try again later');
    return;
  }
  
  const weatherIcon = document.getElementById('weather-icon');
  const mainTemperature = document.getElementById('main-temperature');
  const feelsLike = document.getElementById('feels-like');
  const humidity = document.getElementById('humidity');
  const wind = document.getElementById('wind');
  const windGust = document.getElementById('wind-gust');
  const weatherMain = document.getElementById('weather-main');
  const location = document.getElementById('location');
  
  weatherIcon.src = weatherData.weather?.[0]?.icon || '';
  weatherIcon.alt = weatherData.weather?.[0]?.description || 'Weather icon';
  
  mainTemperature.textContent = weatherData.main?.temp !== undefined 
    ? `${weatherData.main.temp}°C` 
    : 'N/A';
  
  feelsLike.textContent = weatherData.main?.feels_like !== undefined 
    ? `${weatherData.main.feels_like}°C` 
    : 'N/A';
  
  humidity.textContent = weatherData.main?.humidity !== undefined 
    ? `${weatherData.main.humidity}%` 
    : 'N/A';
  
  wind.textContent = weatherData.wind?.speed !== undefined 
    ? `${weatherData.wind.speed} m/s` 
    : 'N/A';
  
  windGust.textContent = weatherData.wind?.gust !== undefined 
    ? `${weatherData.wind.gust} m/s` 
    : 'N/A';
  
  weatherMain.textContent = weatherData.weather?.[0]?.main || 'N/A';
  
  location.textContent = weatherData.name || 'N/A';
  
  weatherDisplay.style.display = 'block';
}

getWeatherBtn.addEventListener('click', () => {
  const selectedCity = citySelect.value;
  
  if (!selectedCity) {
    return;
  }
  
  showWeather(selectedCity);
});