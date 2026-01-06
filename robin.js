document.addEventListener('DOMContentLoaded', function () {
    const uvValueSpan = document.querySelector('#uv-value span');
    const riskLevel = document.getElementById('risk-level');
    const protectionTip = document.getElementById('protection-tip');
    const tempSpan = document.getElementById('temp');
    const humiditySpan = document.getElementById('humidity');
    const timeSpan = document.getElementById('current-time');

    // Set your API key here
    const apiKey = 'fa5626f4c5e14e0e86b75328251204'; // Replace with your WeatherAPI key
    const location = 'Bareilly'; // You can replace this with the desired location

    // Fetch current weather data from WeatherAPI
    function fetchWeatherData() {
        const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}`;
        
        fetch(apiUrl)
            .then(response => response.json())
            .then(data => {
                // Update UV value and related information
                const currentUV = data.current.uv;
                uvValueSpan.textContent = currentUV;

                // Risk level and tips
                const [risk, tip] = getRiskInfo(currentUV);
                riskLevel.textContent = risk;
                protectionTip.textContent = tip;

                // Mock temperature, humidity, and time from API response
                tempSpan.textContent = data.current.temp_c;
                humiditySpan.textContent = data.current.humidity;
                timeSpan.textContent = new Date().toLocaleTimeString();
            })
            .catch(error => console.error('Error fetching weather data:', error));
    }

    // Function to determine risk and protection tip based on UV index
    function getRiskInfo(uv) {
        if (uv <= 2) return ['Low', 'Enjoy the sunshine! Minimal protection required.'];
        if (uv <= 5) return ['Moderate', 'Wear sunglasses and use SPF 30+ sunscreen.'];
        if (uv <= 7) return ['High', 'Reduce sun exposure between 10 a.m. and 4 p.m.'];
        if (uv <= 10) return ['Very High', 'Wear protective clothing and stay in shade.'];
        return ['Extreme', 'Avoid the sun. Use high SPF sunscreen and cover up.'];
    }

    // Mock temperature, humidity, and time (use values from API response)
    function updateWeatherInfo() {
        const currentDate = new Date();
        const formattedTime = currentDate.toLocaleTimeString();
        timeSpan.textContent = formattedTime;
    }

    // Chart.js setup (mock data for now)
    const uvData = [2, 4, 6, 5, 7, 3, 8];
    const timeLabels = ['8 AM', '10 AM', '12 PM', '2 PM', '4 PM', '6 PM', '8 PM'];

    const ctx = document.getElementById('uvChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: timeLabels,
            datasets: [{
                label: 'UV Index Throughout the Day',
                data: uvData,
                borderColor: '#bc6c25',
                backgroundColor: 'rgba(188, 108, 37, 0.2)',
                borderWidth: 2,
                tension: 0.3
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 11
                }
            }
        }
    });

    // Fetch weather data immediately on page load
    fetchWeatherData();
    setInterval(fetchWeatherData, 60000); // Update weather every minute

    // Custom cursor follow
    const cursor = document.getElementById('custom-cursor');
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
    });

    // Floating character flair
    const characterFlair = document.getElementById('character-flair');
    const characterFlairAnimation = () => {
        characterFlair.style.transform = `translateY(${Math.sin(Date.now() / 500) * 10}px)`;
    };
    setInterval(characterFlairAnimation, 16);
});
