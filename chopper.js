// Fetch the weather data from the Weather API
const weatherAPIKey = 'fa5626f4c5e14e0e86b75328251204';  // Replace with your actual Weather API key
const weatherAPIURL = 'https://api.weatherapi.com/v1/current.json';  // Weather API endpoint

const customCursor = document.getElementById('custom-cursor');
const healthTipMessage = document.getElementById('health-tip-message');

// Function to get the weather data based on location
async function getWeatherData(location) {
  try {
    const response = await fetch(`${weatherAPIURL}?key=${weatherAPIKey}&q=${location}`);
    const data = await response.json();

    if (data && data.current) {
      return data.current;
    } else {
      throw new Error('Invalid data');
    }
  } catch (error) {
    console.error('Error fetching weather data:', error);
    displayHealthTip('Unable to fetch weather data. Please try again later.');
  }
}

// Display health tips based on weather conditions
function displayHealthTip(healthTip) {
  healthTipMessage.innerHTML = `<p>${healthTip}</p>`;
}

// Dynamic Health Tip Message based on weather conditions
function generateHealthTip(weather) {
  const condition = weather.condition.text.toLowerCase();
  
  let healthTip = "Stay healthy, no matter the weather!";

  if (condition.includes("sunny")) {
    healthTip = "It's a sunny day! Make sure to wear sunscreen and stay hydrated.";
  } else if (condition.includes("rain")) {
    healthTip = "It's raining! Carry an umbrella and avoid getting wet to prevent illness.";
  } else if (condition.includes("snow")) {
    healthTip = "It's snowy! Stay warm, and keep your immune system strong.";
  } else if (condition.includes("cloudy")) {
    healthTip = "It's cloudy. A good day for light activity outdoors, but don't forget to dress warmly!";
  } else if (condition.includes("storm")) {
    healthTip = "Stormy weather ahead! Stay indoors, stay safe, and avoid exposure to harsh conditions.";
  }

  displayHealthTip(healthTip);
}

// Mouse Cursor Animation
document.addEventListener('mousemove', (e) => {
  const mouseX = e.pageX;
  const mouseY = e.pageY;
  customCursor.style.left = `${mouseX - 30}px`;  // Adjust to center cursor
  customCursor.style.top = `${mouseY - 30}px`;
});

// Initialize Weather Data
function init() {
  const defaultLocation = 'Bareilly'; // Replace with the user's location if you have geolocation functionality
  getWeatherData(defaultLocation).then(weatherData => {
    if (weatherData) {
      generateHealthTip(weatherData);
    }
  });
}

// Initialize the page on load
window.onload = init;

// Event listener for floating character flair
const characterFlair = document.getElementById('character-flair');
characterFlair.addEventListener('click', () => {
  alert("Doctor Chopper is here to help you stay healthy!");
});

// Event listener for the Back to Homepage button
const backToHomeBtn = document.querySelector('.back-home-btn');
backToHomeBtn.addEventListener('click', () => {
  window.location.href = '/';  // Redirect to the homepage (adjust the URL path as needed)
});
