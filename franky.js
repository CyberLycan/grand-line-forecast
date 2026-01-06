// Config for fetching weather data from WeatherAPI
const API_KEY = 'fa5626f4c5e14e0e86b75328251204'; // Get it from WeatherAPI
const LATITUDE = 35.6895; // Example latitude for Tokyo
const LONGITUDE = 139.6917; // Example longitude for Tokyo

const pressureValueElement = document.getElementById('pressure-value').querySelector('span');
const pressureStatusElement = document.getElementById('pressure-status');
const pressureImpactElement = document.getElementById('pressure-impact');
const tempElement = document.getElementById('temp');
const humidityElement = document.getElementById('humidity');
const currentTimeElement = document.getElementById('current-time');
const pressureChartElement = document.getElementById('pressureChart');

// Function to fetch data from WeatherAPI
async function fetchWeatherData() {
  try {
    const response = await fetch(`http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${LATITUDE},${LONGITUDE}`);
    const data = await response.json();

    // Extract values
    const pressure = data.current.pressure_mb; // Pressure in millibars
    const temp = data.current.temp_c; // Temperature in Celsius
    const humidity = data.current.humidity; // Humidity in percentage
    const status = determinePressureStatus(pressure);

    // Update pressure info
    pressureValueElement.textContent = pressure;
    pressureStatusElement.textContent = status.status;
    pressureImpactElement.textContent = status.impact;

    // Update temperature and humidity
    tempElement.textContent = temp;
    humidityElement.textContent = humidity;

    // Update time
    const date = new Date();
    currentTimeElement.textContent = date.toLocaleTimeString();

    // Update chart with the latest data
    updatePressureChart(pressure);
  } catch (error) {
    console.error('Error fetching weather data:', error);
  }
}

// Function to determine the pressure status and impact
function determinePressureStatus(pressure) {
  if (pressure > 1015) {
    return { status: 'High Pressure', impact: 'Clear and calm weather' };
  } else if (pressure < 1005) {
    return { status: 'Low Pressure', impact: 'Stormy or rainy weather likely' };
  } else {
    return { status: 'Normal Pressure', impact: 'Stable weather conditions' };
  }
}

// Initialize chart for atmospheric pressure
const pressureChart = new Chart(pressureChartElement, {
  type: 'line',
  data: {
    labels: [], // Time labels
    datasets: [{
      label: 'Pressure (hPa)',
      data: [], // Pressure values
      borderColor: '#0078d7',
      backgroundColor: 'rgba(0, 120, 215, 0.2)',
      borderWidth: 2,
      fill: true
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      x: {
        type: 'linear',
        position: 'bottom'
      },
      y: {
        beginAtZero: false,
        ticks: {
          stepSize: 10,
          min: 980,
          max: 1050
        }
      }
    }
  }
});

// Update chart data with the new pressure value
function updatePressureChart(pressure) {
  const now = new Date();
  const currentTime = now.getTime();
  
  // Add new pressure data to the chart
  pressureChart.data.labels.push(currentTime);
  pressureChart.data.datasets[0].data.push(pressure);
  
  // Keep the chart size limited to the last 20 points
  if (pressureChart.data.labels.length > 20) {
    pressureChart.data.labels.shift();
    pressureChart.data.datasets[0].data.shift();
  }

  // Update chart
  pressureChart.update();
}

// Auto-refresh weather data every 10 minutes
setInterval(fetchWeatherData, 600000); // 10 minutes interval

// Initial fetch
fetchWeatherData();

// Custom Cursor Logic (floating)
const cursor = document.getElementById('custom-cursor');
document.addEventListener('mousemove', (e) => {
  cursor.style.left = `${e.pageX - cursor.offsetWidth / 2}px`;
  cursor.style.top = `${e.pageY - cursor.offsetHeight / 2}px`;
});
