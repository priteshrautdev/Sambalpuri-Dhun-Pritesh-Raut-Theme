// Weather Dashboard API Configuration
const API_KEY = 'demo'; // Replace with your actual OpenWeatherMap API key
const API_BASE = 'https://api.openweathermap.org/data/2.5';
const GEO_API_BASE = 'https://api.openweathermap.org/geo/1.0';

// DOM Elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const errorMessage = document.getElementById('errorMessage');
const currentWeatherSection = document.getElementById('currentWeatherSection');
const forecastSection = document.getElementById('forecastSection');

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});

// Main search handler
async function handleSearch() {
    const city = cityInput.value.trim();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }

    clearError();
    await fetchWeatherData(city);
}

// Fetch weather data
async function fetchWeatherData(city) {
    try {
        // Get coordinates from city name
        const geoResponse = await fetch(
            `${GEO_API_BASE}/direct?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`
        );

        if (!geoResponse.ok) {
            throw new Error('City not found');
        }

        const geoData = await geoResponse.json();
        
        if (geoData.length === 0) {
            throw new Error('City not found');
        }

        const { lat, lon, name, country } = geoData[0];

        // Fetch current weather
        const weatherResponse = await fetch(
            `${API_BASE}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );

        if (!weatherResponse.ok) {
            throw new Error('Failed to fetch weather data');
        }

        const weatherData = await weatherResponse.json();

        // Fetch forecast
        const forecastResponse = await fetch(
            `${API_BASE}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );

        const forecastData = await forecastResponse.json();

        // Display data
        displayCurrentWeather(weatherData, name, country);
        displayForecast(forecastData);

    } catch (error) {
        console.error('Error:', error);
        showError(error.message || 'An error occurred while fetching weather data');
        currentWeatherSection.classList.add('hidden');
        forecastSection.classList.add('hidden');
    }
}

// Display current weather
function displayCurrentWeather(data, cityName, country) {
    const { main, weather, wind, clouds, visibility, sys } = data;
    const currentDate = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Update weather header
    document.getElementById('cityName').textContent = `${cityName}, ${country}`;
    document.getElementById('date').textContent = currentDate;

    // Update weather icon and description
    const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@4x.png`;
    document.getElementById('weatherIcon').src = iconUrl;
    document.getElementById('weatherDescription').textContent = weather[0].description;

    // Update temperature and details
    document.getElementById('temp').textContent = Math.round(main.temp);
    document.getElementById('feelsLike').textContent = `${Math.round(main.feels_like)}°C`;
    document.getElementById('humidity').textContent = `${main.humidity}%`;
    document.getElementById('pressure').textContent = `${main.pressure} hPa`;
    document.getElementById('windSpeed').textContent = `${(wind.speed * 3.6).toFixed(1)} km/h`;
    document.getElementById('visibility').textContent = `${(visibility / 1000).toFixed(1)} km`;
    document.getElementById('uvIndex').textContent = 'N/A'; // Would need separate API call

    currentWeatherSection.classList.remove('hidden');
}

// Display forecast
function displayForecast(data) {
    const forecastContainer = document.getElementById('forecastContainer');
    forecastContainer.innerHTML = '';

    const dailyForecasts = {};

    // Group forecasts by day
    data.list.forEach(forecast => {
        const date = new Date(forecast.dt * 1000);
        const day = date.toLocaleDateString();

        if (!dailyForecasts[day]) {
            dailyForecasts[day] = forecast;
        }
    });

    // Display only next 5 days
    Object.keys(dailyForecasts).slice(0, 5).forEach(day => {
        const forecast = dailyForecasts[day];
        const date = new Date(forecast.dt * 1000);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
        const iconUrl = `https://openweathermap.org/img/wn/${forecast.weather[0].icon}@2x.png`;

        const forecastHTML = `
            <div class="forecast-item">
                <div class="date">${dayName}</div>
                <img src="${iconUrl}" alt="${forecast.weather[0].description}">
                <div class="temp">${Math.round(forecast.main.temp)}°C</div>
                <div class="temp-range">
                    ${Math.round(forecast.main.temp_min)}° - ${Math.round(forecast.main.temp_max)}°
                </div>
            </div>
        `;

        forecastContainer.innerHTML += forecastHTML;
    });

    forecastSection.classList.remove('hidden');
}

// Error handling
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
    setTimeout(() => {
        errorMessage.classList.remove('show');
    }, 4000);
}

function clearError() {
    errorMessage.classList.remove('show');
}

// Initialize with default city
window.addEventListener('load', () => {
    cityInput.value = 'London';
    handleSearch();
});