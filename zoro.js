const aqiValueElement = document.getElementById('aqi-value');
const aqiChartCanvas = document.getElementById('aqiChart');
const zoroQuoteElement = document.getElementById('zoro-quote');
const customCursor = document.getElementById('custom-cursor');

// ========== AQI LEVELS ==========
const aqiLevels = [
  { max: 50, label: 'Good', color: '#4CAF50', emoji: '🌿' },
  { max: 100, label: 'Moderate', color: '#FFEB3B', emoji: '🍂' },
  { max: 150, label: 'Unhealthy for Sensitive Groups', color: '#FF9800', emoji: '🍁' },
  { max: 200, label: 'Unhealthy', color: '#FF5722', emoji: '🔥' },
  { max: 300, label: 'Very Unhealthy', color: '#D32F2F', emoji: '☠️' },
  { max: 500, label: 'Hazardous', color: '#9C27B0', emoji: '💀' }
];

// ========== CUSTOM CURSOR ==========
document.addEventListener('mousemove', (e) => {
  if (customCursor) {
    customCursor.style.display = 'block';
    const cursorSize = 25;
    customCursor.style.left = `${e.pageX - cursorSize / 2}px`;
    customCursor.style.top = `${e.pageY - cursorSize / 2}px`;
  }
});

// Hide cursor if mouse leaves screen
document.addEventListener('mouseleave', () => {
  if (customCursor) {
    customCursor.style.display = 'none';
  }
});

// ========== GET LOCATION ==========
function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(fetchAQIData, showError);
  } else {
    aqiValueElement.textContent = 'Geolocation not supported.';
  }
}

// ========== LOCATION ERROR ==========
function showError(error) {
  const errorMessages = {
    1: 'Zoro got lost – permission denied.',
    2: 'Location unavailable – even Zoro can’t find it.',
    3: 'Request timed out – Zoro’s sleeping.',
    0: 'Unknown error – Zoro swung too hard.'
  };
  aqiValueElement.textContent = errorMessages[error.code] || 'Something went wrong.';
}

// ========== FETCH AQI DATA ==========
async function fetchAQIData(position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;
  const apiKey = '53b0df5eddd106e90e3166cc79ad7495243ba6cb';
  const url = `https://api.waqi.info/feed/geo:${lat};${lon}/?token=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    console.log('API Response:', data);

    if (data && data.data && data.data.aqi !== undefined) {
      const aqi = data.data.aqi;
      updateAQI(aqi);
      renderAQIChart(aqi);
    } else {
      aqiValueElement.textContent = 'AQI data not available.';
    }
  } catch (err) {
    console.error('Error fetching AQI:', err);
    aqiValueElement.textContent = 'Unable to retrieve AQI.';
  }
}

// ========== UPDATE AQI DISPLAY ==========
function updateAQI(aqi) {
  let level = aqiLevels.find(lvl => aqi <= lvl.max) || aqiLevels[aqiLevels.length - 1];
  aqiValueElement.textContent = `${level.emoji} ${aqi} – ${level.label}`;
  aqiValueElement.style.color = level.color;
}

// ========== RENDER AQI CHART ==========
function renderAQIChart(aqi) {
  const level = aqiLevels.find(lvl => aqi <= lvl.max) || aqiLevels[aqiLevels.length - 1];

  if (window.aqiChartInstance) {
    window.aqiChartInstance.destroy();
  }

  window.aqiChartInstance = new Chart(aqiChartCanvas, {
    type: 'bar',
    data: {
      labels: ['AQI Level'],
      datasets: [{
        label: 'Air Quality Index (PM2.5)',
        data: [aqi],
        backgroundColor: level.color,
        borderColor: '#000000',
        borderWidth: 1.5
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 500,
          ticks: {
            stepSize: 50,
            color: '#e2e8f0'
          },
          grid: {
            color: 'rgba(255,255,255,0.1)'
          }
        },
        x: {
          ticks: { color: '#e2e8f0' },
          grid: { display: false }
        }
      }
    }
  });
}

// ========== ZORO QUOTES ==========
function rotateQuotes() {
  const quotes = [
    '"The air may be polluted, but it won’t stop me from fighting!" – Zoro',
    '"There is no such thing as a bad air day for me!" – Zoro',
    '"I’ll fight for clean air just like I fight my enemies!" – Zoro',
    '"Even the wind fears my sword." – Zoro',
    '"Air quality? I slice through smog like butter." – Zoro'
  ];

  let index = 0;
  setInterval(() => {
    zoroQuoteElement.style.opacity = 0;
    setTimeout(() => {
      zoroQuoteElement.textContent = quotes[index];
      zoroQuoteElement.style.opacity = 1;
      index = (index + 1) % quotes.length;
    }, 500);
  }, 10000);
}

// ========== INIT ==========
function initializePage() {
  getLocation();
  rotateQuotes();
}

document.addEventListener('DOMContentLoaded', initializePage);
