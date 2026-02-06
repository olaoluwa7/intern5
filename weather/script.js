const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('searchbtn');

const locationEl = document.getElementById('city-name');
const temperatureEl = document.getElementById('temperature');
const descriptionEl = document.getElementById('weather-description');

const apiKey = 'efdf7c80864d222ad8810c82c1c50d9a';

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();

    if (city === '') {
        alert('Please enter a city name');
        return;
    }

    fetchWeatherData(city);
});

function fetchWeatherData(city) {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;

    
    locationEl.textContent = 'Loading...';
    temperatureEl.textContent = '';
    descriptionEl.textContent = '';

    fetch(apiUrl)
        .then(response => {
            if (!response.ok) {
                if (response.status === 401) {
                    throw new Error('Invalid API key');
                }
                if (response.status === 404) {
                    throw new Error('City not found');
                }
                throw new Error('Something went wrong');
            }
            return response.json();
        })
        .then(data => {
            locationEl.textContent = `${data.name}, ${data.sys.country}`;
            temperatureEl.textContent = `${Math.round(data.main.temp)}°C`;
            descriptionEl.textContent = data.weather[0].description;
        })
        .catch(error => {
            locationEl.textContent = 'Error';
            temperatureEl.textContent = '';
            descriptionEl.textContent = error.message;
            console.error(error);
        });
}


cityInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});
