document.addEventListener("DOMContentLoaded", () => {
    // 💀 Usopp’s Quote Rotator
    const quotes = [
      "A sniper never misses, but the fog might!",
      "I can't see anything in this mist, but I can shoot through it!",
      "The sky may be blurry, but my aim isn’t!",
      "Fog or no fog, my shots are as clear as ever!"
    ];
    let quoteIndex = 0;
    const quoteEl = document.getElementById("usopp-quote");
  
    if (quoteEl) {
      quoteEl.innerText = quotes[quoteIndex]; // Initial quote
      setInterval(() => {
        quoteIndex = (quoteIndex + 1) % quotes.length;
        quoteEl.innerText = quotes[quoteIndex];
      }, 5000);
    }
  
    // 🖱️ Custom Cursor Movement
    const cursor = document.getElementById("custom-cursor");
    if (cursor) {
      document.addEventListener("mousemove", (e) => {
        cursor.style.left = `${e.pageX}px`;
        cursor.style.top = `${e.pageY}px`;
      });
    }
  
    // 🌍 WeatherAPI Integration
    const apiKey = "fa5626f4c5e14e0e86b75328251204"; // Replace if needed
  
    function getLocation() {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(fetchWeatherData, showError);
      } else {
        alert("Geolocation is not supported by this browser.");
      }
    }
  
    function showError(error) {
      alert("Error fetching location data: " + error.message);
    }
  
    async function fetchWeatherData(position) {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${lat},${lon}`;
  
      try {
        const response = await fetch(url);
        const data = await response.json();
  
        const visibility = data.current.vis_km;
        const humidity = data.current.humidity;
        const windSpeed = data.current.wind_kph;
  
        const conditionText = data.current.condition?.text?.toLowerCase() || "";
        const isFoggy = conditionText.includes("fog") || conditionText.includes("mist") ? "Yes" : "No";
  
        updateVisibility(visibility);
        updateWeatherDetails(humidity, windSpeed, isFoggy);
        renderVisibilityChart(visibility);
      } catch (err) {
        console.error("Error fetching weather data:", err);
        alert("Failed to load weather data. Please try again.");
      }
    }
  
    function updateVisibility(visibility) {
      const valueEl = document.getElementById("visibility-value");
      const iconEl = document.getElementById("visibility-icon");
  
      if (valueEl && iconEl) {
        valueEl.innerText = `${visibility} km Visibility`;
  
        if (visibility > 10) {
          iconEl.innerText = "👁️"; // Clear
        } else if (visibility > 5) {
          iconEl.innerText = "🌫️"; // Mist
        } else {
          iconEl.innerText = "🕳️"; // Poor
        }
      }
    }
  
    function updateWeatherDetails(humidity, windSpeed, isFoggy) {
      const humidityEl = document.getElementById("humidity-value");
      const windEl = document.getElementById("wind-speed-value");
      const fogEl = document.getElementById("fog-conditions");
  
      if (humidityEl) humidityEl.innerText = `${humidity}%`;
      if (windEl) windEl.innerText = `${windSpeed} km/h`;
      if (fogEl) fogEl.innerText = isFoggy;
    }
  
    let visibilityChartInstance = null;
  
    function renderVisibilityChart(visibility) {
      const chartCanvas = document.getElementById("visibility-chart");
  
      if (!chartCanvas) return;
  
      const ctx = chartCanvas.getContext("2d");
  
      // Destroy previous chart instance if exists
      if (visibilityChartInstance) {
        visibilityChartInstance.destroy();
      }
  
      visibilityChartInstance = new Chart(ctx, {
        type: "line",
        data: {
          labels: ["Visibility"],
          datasets: [{
            label: "Visibility (km)",
            data: [visibility],
            borderColor: "#60a5fa",
            backgroundColor: "rgba(96, 165, 250, 0.2)",
            borderWidth: 2,
            fill: true,
            tension: 0.4,
          }]
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: true,
              max: 20
            }
          }
        }
      });
    }
  
    // 🚀 Start everything
    getLocation();
  });
  