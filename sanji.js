// Function to fetch wind data from Weather API using geolocation
async function fetchWindData(lat, lon) {
    const apiKey = 'fa5626f4c5e14e0e86b75328251204';  // Use your Weather API key here
    const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${lat},${lon}`;
  
    try {
      const response = await fetch(apiUrl);
      const data = await response.json();
  
      if (data.error) {
        throw new Error('Error fetching weather data');
      } else {
        displayWindData(data);
      }
    } catch (error) {
      console.error('Error:', error);
      document.getElementById('wind-speed').textContent = 'Error loading data';
    }
  }
  
  // Function to display the wind data on the page
  function displayWindData(data) {
    const windSpeed = data.current.wind_kph; // Wind speed in km/h
    const windDirection = data.current.wind_dir; // Wind direction (e.g., "North")
    const windGusts = data.current.gust_kph || 'N/A'; // Wind gusts (if available)
    const advice = getSanjiAdvice(windSpeed, windDirection, windGusts);
  
    // Update the page with the fetched wind data
    document.getElementById('wind-speed').textContent = `${windSpeed} km/h`;
    document.getElementById('wind-direction').textContent = windDirection;
    document.getElementById('wind-gusts').textContent = `${windGusts} km/h`;
  
    // Update Sanji's wind tips
    document.getElementById('wind-tips').textContent = advice;
  }
  
  // Function to generate Sanji's wind advice based on wind data
  function getSanjiAdvice(windSpeed, windDirection, windGusts) {
    let advice = "Sanji is cooking up some tips...";
  
    if (windSpeed < 20) {
      advice = "The wind is gentle. Perfect for a nice cook or a peaceful meal!";
    } else if (windSpeed < 50) {
      advice = "A moderate breeze. Maybe it's time to test out those wind-powered kitchen gadgets!";
    } else if (windSpeed < 80) {
      advice = "The wind is picking up! Be cautious, your kitchen might get a little chaotic!";
    } else {
      advice = "Strong winds ahead! Hold on to your pots and pans, or they'll blow away!";
    }
  
    if (windGusts > 50) {
      advice += " Be ready for some powerful gusts, Sanji might need to chase after his ingredients!";
    }
  
    return advice;
  }
  
  // Function to get the user's location and fetch wind data
  function getLocationAndFetchData() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(position => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        fetchWindData(lat, lon); // Fetch wind data using the location
      }, () => {
        alert("Unable to access location. Please enable location services.");
      });
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  }
  
  // Fetch wind data once location access is granted
  document.addEventListener('DOMContentLoaded', getLocationAndFetchData);
  
  // Custom Cursor Logic
  const customCursor = document.querySelector('.custom-cursor'); // Get the custom cursor element
  
  // Show the cursor and make it follow the mouse position
  document.addEventListener('mousemove', (event) => {
    customCursor.style.display = 'block'; // Show the cursor when the mouse moves
    customCursor.style.left = `${event.pageX}px`; // Set the X position
    customCursor.style.top = `${event.pageY}px`; // Set the Y position
  });
  
  // Hide the cursor when the user is not moving the mouse
  document.addEventListener('mouseleave', () => {
    customCursor.style.display = 'none'; // Hide the cursor when the mouse leaves the page
  });
  