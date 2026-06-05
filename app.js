// Weather Widget Functionality
const weatherWidget = document.getElementById('weatherWidget');

// Map weather codes to emojis and conditions
const weatherMap = {
    0: { emoji: '☀️', condition: 'Clear' },
    1: { emoji: '🌤️', condition: 'Mostly Clear' },
    2: { emoji: '⛅', condition: 'Partly Cloudy' },
    3: { emoji: '☁️', condition: 'Cloudy' },
    45: { emoji: '🌫️', condition: 'Foggy' },
    48: { emoji: '🌫️', condition: 'Foggy' },
    51: { emoji: '🌧️', condition: 'Light Drizzle' },
    53: { emoji: '🌧️', condition: 'Drizzle' },
    55: { emoji: '🌧️', condition: 'Heavy Drizzle' },
    61: { emoji: '🌧️', condition: 'Light Rain' },
    63: { emoji: '🌧️', condition: 'Rain' },
    65: { emoji: '⛈️', condition: 'Heavy Rain' },
    71: { emoji: '❄️', condition: 'Light Snow' },
    73: { emoji: '❄️', condition: 'Snow' },
    75: { emoji: '❄️', condition: 'Heavy Snow' },
    77: { emoji: '❄️', condition: 'Snow Grains' },
    80: { emoji: '🌧️', condition: 'Light Showers' },
    81: { emoji: '🌧️', condition: 'Showers' },
    82: { emoji: '⛈️', condition: 'Heavy Showers' },
    85: { emoji: '❄️', condition: 'Light Snow Showers' },
    86: { emoji: '❄️', condition: 'Snow Showers' },
    95: { emoji: '⛈️', condition: 'Thunderstorm' },
    96: { emoji: '⛈️', condition: 'Thunderstorm with Hail' },
    99: { emoji: '⛈️', condition: 'Thunderstorm with Hail' }
};

function getWeatherEmoji(code) {
    return weatherMap[code] || { emoji: '🌤️', condition: 'Unknown' };
}

function celsiusToFahrenheit(celsius) {
    return Math.round((celsius * 9/5) + 32);
}

function updateWeatherWidget(latitude, longitude) {
    // Fetch weather data from Open-Mateo API
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=weather_code,temperature_2m&temperature_unit=celsius`)
        .then(response => response.json())
        .then(data => {
            const current = data.current;
            const weatherCode = current.weather_code;
            const tempCelsius = current.temperature_2m;
            const tempFahrenheit = celsiusToFahrenheit(tempCelsius);
            
            const weatherInfo = getWeatherEmoji(weatherCode);
            
            // Update widget
            weatherWidget.innerHTML = `
                <span class="weather-emoji">${weatherInfo.emoji}</span>
                <div class="weather-info">
                    <span class="weather-temp">${tempFahrenheit}°F</span>
                    <span class="weather-condition">${weatherInfo.condition}</span>
                </div>
            `;
            weatherWidget.style.cursor = 'default';
        })
        .catch(error => {
            console.error('Weather fetch error:', error);
            weatherWidget.innerHTML = `
                <span class="weather-emoji">🌐</span>
                <div class="weather-info">
                    <span class="weather-temp">N/A</span>
                    <span class="weather-condition">Unable to load</span>
                </div>
            `;
        });
}

// Get user's location
if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
        position => {
            const { latitude, longitude } = position.coords;
            updateWeatherWidget(latitude, longitude);
        },
        error => {
            console.error('Geolocation error:', error);
            // Fallback message if location access denied
            weatherWidget.innerHTML = `
                <span class="weather-emoji">📍</span>
                <div class="weather-info">
                    <span class="weather-temp">--°F</span>
                    <span class="weather-condition">I need your location</span>
                </div>
            `;
        }
    );
} else {
    weatherWidget.innerHTML = `
        <span class="weather-emoji">⚠️</span>
        <div class="weather-info">
            <span class="weather-temp">--°F</span>
            <span class="weather-condition">Unsupported</span>
        </div>
    `;
}
