// 💀 Brook’s Quote Rotator
const quotes = [
  "Yohohoho~ I can feel the moisture in my bones!",
  "Would you like to hear a soulful tune while it's humid?",
  "Even the fog can't hide your beauty. Yohohoho~",
  "Brook's tip: Don't let your soul get damp!",
];
let quoteIndex = 0;
setInterval(() => {
  document.getElementById("brook-quote").innerText = quotes[quoteIndex];
  quoteIndex = (quoteIndex + 1) % quotes.length;
}, 5000);

// 💧 Get User's Location and Fetch Weather Data
function getLocationAndFetchWeather() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(fetchWeatherData, showError);
  } else {
    document.getElementById("humidity-value").innerText = "Geolocation not supported.";
  }
}

// Handle Location Error
function showError(error) {
  const errorMessages = {
    1: "Zoro got lost – permission denied.",
    2: "Location unavailable – even Zoro can’t find it.",
    3: "Request timed out – Zoro’s sleeping.",
    0: "Unknown error – Zoro swung too hard."
  };
  document.getElementById("humidity-value").innerText = errorMessages[error.code] || "Something went wrong.";
}

// Fetch Weather Data from Weather API
async function fetchWeatherData(position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;
  const apiKey = 'fa5626f4c5e14e0e86b75328251204'; // Your Weather API Key
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${lat},${lon}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data && data.current && data.current.humidity !== undefined) {
      const humidity = data.current.humidity;
      updateHumidity(humidity);
      renderHumidityChart(humidity);
    } else {
      document.getElementById("humidity-value").innerText = "Humidity data not available.";
    }
  } catch (err) {
    console.error("Error fetching weather data:", err);
    document.getElementById("humidity-value").innerText = "Unable to retrieve humidity data.";
  }
}

// Update Humidity Value Display
function updateHumidity(humidity) {
  document.getElementById("humidity-value").innerText = `${humidity}%`;
}

// Render Humidity Chart using Chart.js
function renderHumidityChart(humidity) {
  // Dummy Data for the sake of example, but will be replaced with real-time data in the future.
  const labels = [
    "1am", "2am", "3am", "4am", "5am", "6am", "7am", "8am", "9am", "10am", "11am", "12pm"
  ];
  const humidityData = new Array(12).fill(humidity); // Using the current humidity for all data points
  
  const ctx = document.getElementById("humidityChart").getContext("2d");
  const humidityChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Humidity %",
          data: humidityData,
          borderColor: "#60a5fa",
          backgroundColor: "rgba(96, 165, 250, 0.2)",
          borderWidth: 2,
          fill: true,
          tension: 0.4,
        },
      ],
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
        },
      },
    },
  });
}

// 🖱️ Custom Cursor
const cursorImagePath = "/assets/brook-cursor.png"; // Placeholder for the custom cursor image path
const cursor = document.createElement("div");
cursor.id = "custom-cursor";
cursor.style.position = "fixed";
cursor.style.width = "55px";
cursor.style.height = "55px";
cursor.style.pointerEvents = "none";
cursor.style.backgroundImage = `url('${cursorImagePath}')`;
cursor.style.backgroundSize = "contain";
cursor.style.backgroundRepeat = "no-repeat";
cursor.style.zIndex = "9999";
cursor.style.transition = "transform 0.1s ease-out";
cursor.style.transform = "translate(-50%, -50%)";
document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.pageX + "px";
  cursor.style.top = e.pageY + "px";
});

// 👑 Character Flair (Top-Right Corner with Floating Effect)
const flairImagePath = "/assets/Brook.png"; // Placeholder for the character flair icon path
const flair = document.createElement("img");
flair.src = flairImagePath;
flair.alt = "Brook Flair";
flair.style.position = "fixed";
flair.style.top = "20px";
flair.style.right = "20px";
flair.style.width = "70px";
flair.style.opacity = "0.9";
flair.style.zIndex = "9999";
flair.style.filter = "drop-shadow(0 0 5px white)";
flair.style.animation = "float 3s ease-in-out infinite";
document.body.appendChild(flair);

// 🎨 Floating Animation for Flair
const style = document.createElement("style");
style.innerHTML = `
    @keyframes float {
      0% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-10px);
      }
      100% {
        transform: translateY(0);
      }
    }
  `;
document.head.appendChild(style);

// Call the function to get user's location and fetch weather data
getLocationAndFetchWeather();
