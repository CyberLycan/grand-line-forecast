// ========== Custom Cursor Logic ==========
const cursor = document.querySelector(".custom-cursor");

document.addEventListener("mousemove", (e) => {
  cursor.style.left = `${e.clientX}px`;
  cursor.style.top = `${e.clientY}px`;
});

const hoverTargets = document.querySelectorAll("button, a, .section");
hoverTargets.forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursor.style.transform = "translate(-50%, -50%) scale(1.5)";
  });
  el.addEventListener("mouseleave", () => {
    cursor.style.transform = "translate(-50%, -50%) scale(1)";
  });
});

// ========== Weather Fetch & UI Update ==========
const coords = JSON.parse(localStorage.getItem("coords"));

if (coords) {
  const apiKey = "fa5626f4c5e14e0e86b75328251204"; // Replace with your actual WeatherAPI key
  const currentWeatherUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${coords.lat},${coords.lon}`;
  const forecastUrl = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${coords.lat},${coords.lon}&days=5&hours=6`;

  const conditionToIcon = {
    "Sunny": "assets/icons/sunny.svg",
    "Clear": "assets/icons/clear.svg",
    "Partly cloudy": "assets/icons/partly-cloudy.svg",
    "Cloudy": "assets/icons/cloudy.svg",
    "Overcast": "assets/icons/overcast.svg",
    "Mist": "assets/icons/mist.svg",
    "Patchy rain possible": "assets/icons/patchy-rain.svg",
    "Light rain": "assets/icons/light-rain.svg",
    "Moderate rain": "assets/icons/moderate-rain.svg",
    "Heavy rain": "assets/icons/heavy-rain.svg",
    "Thunderstorm": "assets/icons/thunderstorm.svg",
    "Snow": "assets/icons/snow.svg",
    "Fog": "assets/icons/fog.svg",
    // Add more as needed
  };

  // ========== Fetch Current Weather ==========
  fetch(currentWeatherUrl)
    .then((res) => res.json())
    .then((data) => {
      const temp = data.current.temp_c;
      const condition = data.current.condition.text;
      const humidity = data.current.humidity;
      const wind = data.current.wind_kph;

      document.getElementById("temp").textContent = `It's currently ${temp} °C. A comfortable day for sailing!`;
      document.getElementById("condition").textContent = `Skies are showing: ${condition}.`;
      document.getElementById("humidity").textContent = `Humidity is at ${humidity}%. Pack accordingly!`;
      document.getElementById("wind").textContent = `Winds blowing at ${wind} km/h. Adjust your sails!`;

      const conditionLower = condition.toLowerCase();
      let weatherClass = "", advice = "";

      if (conditionLower.includes("cloud")) {
        weatherClass = "cloudy";
        advice = "Cloudy skies ahead. Keep a lookout for sudden showers!";
      } else if (conditionLower.includes("rain")) {
        weatherClass = "rainy";
        advice = "Rain incoming! Better take a raincoat and a warm drink.";
      } else if (conditionLower.includes("clear")) {
        weatherClass = "clear";
        advice = "Clear skies—perfect day for a voyage!";
      } else if (conditionLower.includes("snow")) {
        weatherClass = "snow";
        advice = "Snowfall detected. Bundle up and watch your step.";
      } else if (conditionLower.includes("storm")) {
        weatherClass = "storm";
        advice = "Stormy weather detected! Stay indoors and steer clear of open waters.";
      } else if (conditionLower.includes("mist") || conditionLower.includes("fog")) {
        weatherClass = "misty";
        advice = "Visibility is low due to mist. Navigate with caution.";
      } else if (conditionLower.includes("drizzle")) {
        weatherClass = "drizzle";
        advice = "Light drizzle in the air—perfect time for a cozy moment below deck.";
      } else if (conditionLower.includes("thunderstorm")) {
        weatherClass = "thunderstorm";
        advice = "Thunderstorms nearby! Drop anchor and wait it out, says Nami.";
      } else {
        weatherClass = "default";
        advice = "Weather is unpredictable right now. Nami says stay alert!";
      }

      document.body.classList.remove("cloudy", "rainy", "clear", "snow", "storm", "misty", "drizzle", "thunderstorm", "default");
      document.body.classList.add(weatherClass);
      document.getElementById("advice").textContent = advice;
    })
    .catch((err) => console.error("Error fetching weather:", err));

  // ========== 5-Day Forecast ==========
  fetch(forecastUrl)
    .then((res) => res.json())
    .then((data) => {
      const dailyData = data.forecast.forecastday;

      const fiveDayForecastContainer = document.getElementById("five-day-forecast");
      fiveDayForecastContainer.innerHTML = "";

      dailyData.forEach((day) => {
        const dayElement = document.createElement("div");
        dayElement.classList.add("forecast-item");

        const date = new Date(day.date).toLocaleDateString(undefined, { weekday: "long" });
        const conditionText = day.day.condition.text;
        const iconSrc = conditionToIcon[conditionText] || "assets/icons/default.svg";

        dayElement.innerHTML = `
          <img src="${iconSrc}" alt="${conditionText}" class="weather-icon" />
          <div class="details">
            <span>Day: ${date}</span>
            <span>High: ${day.day.maxtemp_c}°C / Low: ${day.day.mintemp_c}°C</span>
            <span>Condition: ${conditionText}</span>
          </div>
        `;
        fiveDayForecastContainer.appendChild(dayElement);
      });
    })
    .catch((err) => console.error("Error fetching forecast:", err));
}
