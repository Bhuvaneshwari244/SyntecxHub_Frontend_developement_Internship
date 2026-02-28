// Replace 'YOUR_API_KEY' with your actual key from OpenWeatherMap
const apiKey = "7e89a2a66ecafbdc486d2570dd341789"; 
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherInfo = document.getElementById("weatherInfo");
const errorMsg = document.getElementById("errorMsg");

async function checkWeather(city) {
    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        
        if (response.status == 404) {
            errorMsg.style.display = "block";
            weatherInfo.style.display = "none";
        } else {
            var data = await response.json();

            document.getElementById("cityName").innerHTML = data.name;
            document.getElementById("temp").innerHTML = Math.round(data.main.temp) + "°C";
            document.getElementById("humidity").innerHTML = data.main.humidity + "%";
            document.getElementById("wind").innerHTML = data.wind.speed + " km/h";

            // Updating icon dynamically
            const iconCode = data.weather[0].icon;
            document.getElementById("icon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

            weatherInfo.style.display = "block";
            errorMsg.style.display = "none";
        }
    } catch (err) {
        console.error("Fetch error:", err);
    }
}

searchBtn.addEventListener("click", () => {
    checkWeather(cityInput.value);
});

// Allow 'Enter' key to trigger search
cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") checkWeather(cityInput.value);
});