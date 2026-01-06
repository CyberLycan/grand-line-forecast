// Storm Glass API Key and Endpoint
const stormGlassAPIKey = '11ff231f4-18cc-11f0-a364-0242ac130003-1ff2324e-18cc-11f0-a364-0242ac130003';
const stormGlassEndpoint = 'https://api.stormglass.io/v2/weather/point';

// DOM Elements
const seaConditionMessage = document.getElementById('sea-condition-message');
const customCursor = document.getElementById('custom-cursor');
const characterFlair = document.getElementById('character-flair');

// Function to fetch sea condition data
async function getSeaConditions(lat, lng) {
  const params = ['waveHeight', 'waterTemperature', 'windSpeed'];
  const url = `${stormGlassEndpoint}?lat=${lat}&lng=${lng}&params=${params.join(',')}&source=noaa`;

  try {
    const response = await fetch(url, {
      headers: {
        'Authorization': stormGlassAPIKey
      }
    });

    const data = await response.json();
    if (data && data.hours && data.hours.length > 0) {
      return data.hours[0]; // Get the first hour's data
    } else {
      throw new Error('No sea condition data available.');
    }
  } catch (error) {
    console.error('Error fetching sea conditions:', error);
    displaySeaCondition("Unable to fetch sea condition data. Please try again later.");
  }
}

// Function to display sea condition message
function displaySeaConditionMessage(conditions) {
  const waveHeight = conditions.waveHeight?.noaa || 0;
  const waterTemp = conditions.waterTemperature?.noaa || 0;
  const windSpeed = conditions.windSpeed?.noaa || 0;

  let seaMessage = `<p><strong>Jinbei's Report:</strong></p>`;
  seaMessage += `<p>🌊 Wave Height: ${waveHeight.toFixed(2)} meters</p>`;
  seaMessage += `<p>🌡️ Water Temperature: ${waterTemp.toFixed(1)}°C</p>`;
  seaMessage += `<p>💨 Wind Speed: ${windSpeed.toFixed(1)} m/s</p>`;

  // Custom condition-based message
  if (waveHeight > 2) {
    seaMessage += `<p>⚠️ The waves are rough. Stay safe and avoid deep waters.</p>`;
  } else if (waveHeight < 0.5) {
    seaMessage += `<p>✅ Calm seas today! Great for sailing or fishing.</p>`;
  }

  if (waterTemp < 15) {
    seaMessage += `<p>❄️ The water is quite cold. Be cautious if you're swimming.</p>`;
  } else if (waterTemp > 25) {
    seaMessage += `<p>🔥 Warm waters today, perfect for a dive!</p>`;
  }

  seaConditionMessage.innerHTML = seaMessage;
}

// Custom Cursor Movement
document.addEventListener('mousemove', (e) => {
  customCursor.style.left = `${e.pageX - 30}px`;
  customCursor.style.top = `${e.pageY - 30}px`;
});

// Character Flair Interaction
characterFlair.addEventListener('click', () => {
  alert("Jinbei, the First Son of the Sea, is watching the waves for you!");
});

// Initialize: Use geolocation to fetch user's location for sea condition
function init() {
  if ('geolocation' in navigator) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        getSeaConditions(lat, lng).then((conditions) => {
          if (conditions) {
            displaySeaConditionMessage(conditions);
          }
        });
      },
      (error) => {
        console.error('Geolocation error:', error);
        displaySeaCondition("Location access denied. Using default sea location (Mumbai Coast).");

        // Default to Mumbai coordinates
        const defaultLat = 19.0760;
        const defaultLng = 72.8777;

        getSeaConditions(defaultLat, defaultLng).then((conditions) => {
          if (conditions) {
            displaySeaConditionMessage(conditions);
          }
        });
      }
    );
  } else {
    console.warn('Geolocation not supported. Using default location.');
    const defaultLat = 19.0760;
    const defaultLng = 72.8777;

    getSeaConditions(defaultLat, defaultLng).then((conditions) => {
      if (conditions) {
        displaySeaConditionMessage(conditions);
      }
    });
  }
}

// Start on window load
window.onload = init;
