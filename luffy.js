// WeatherAPI Key and Endpoint
const weatherAPIKey = 'fa5626f4c5e14e0e86b75328251204';
const weatherAPIEndpoint = 'https://api.weatherapi.com/v1/current.json';

// DOM Elements
const weatherContainer = document.getElementById('weather-summary');
const customCursor = document.getElementById('custom-cursor');
const characterFlair = document.getElementById('character-flair');

// Fetch current weather data from WeatherAPI
async function getWeatherData(lat, lon) {
  const url = `${weatherAPIEndpoint}?key=${weatherAPIKey}&q=${lat},${lon}`;

  try {
    const response = await fetch(url);

    // Check if response is okay
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    // Check if necessary data exists
    if (!data || !data.current || !data.location) {
      throw new Error('Incomplete weather data received.');
    }

    return data;
  } catch (err) {
    console.error('Error fetching weather data:', err.message);
    weatherContainer.innerHTML = `<p class="error">Failed to load weather data. Please try again later.</p>`;
  }
}

// Create summary card using WeatherAPI fields
function createSummaryCard(title, data) {
  const card = document.createElement('div');
  card.classList.add('summary-card');

  const cardTitle = `<h3>${title}</h3>`;
  let cardDetails = '';

  const fieldsToShow = {
    'Location': `${data.location?.name}, ${data.location?.country}`,
    'Condition': data.current?.condition?.text,
    'Temperature': `${data.current?.temp_c} °C`,
    'Feels Like': `${data.current?.feelslike_c} °C`,
    'Humidity': `${data.current?.humidity}%`,
    'Wind Speed': `${data.current?.wind_kph} kph`,
    'Wind Direction': data.current?.wind_dir,
    'Pressure': `${data.current?.pressure_mb} mb`,
    'UV Index': data.current?.uv,
    'Visibility': `${data.current?.vis_km} km`,
    'Cloud Cover': `${data.current?.cloud}%`
  };

  for (const [label, value] of Object.entries(fieldsToShow)) {
    if (value !== undefined && value !== 'undefined °C') {
      cardDetails += `<p><strong>${label}:</strong> ${value}</p>`;
    }
  }

  card.innerHTML = cardTitle + cardDetails;
  return card;
}

// Display weather summary
async function displayWeatherSummary(lat, lon) {
  const weatherData = await getWeatherData(lat, lon);
  if (!weatherData) return;

  const summaryCard = createSummaryCard('Weather Summary', weatherData);
  weatherContainer.innerHTML = '';
  weatherContainer.appendChild(summaryCard);
}

// Custom cursor movement
document.addEventListener('mousemove', (e) => {
  if (customCursor) {
    customCursor.style.left = `${e.pageX - 35}px`;
    customCursor.style.top = `${e.pageY - 35}px`;
  }
});

// Flair interaction
if (characterFlair) {
  characterFlair.addEventListener('click', () => {
    alert("Luffy’s weather instinct says it’s time to check the skies!");
  });
}

// Init with geolocation
function init() {
  if ('geolocation' in navigator) {
    navigator.geolocation.getCurrentPosition(
      (pos) => displayWeatherSummary(pos.coords.latitude, pos.coords.longitude),
      (err) => {
        console.warn('Geolocation failed. Using default location.');
        displayWeatherSummary(19.0760, 72.8777);
      }
    );
  } else {
    console.warn('Geolocation not supported. Using default location.');
    displayWeatherSummary(19.0760, 72.8777);
  }
}

window.onload = init;
