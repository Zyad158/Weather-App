let canvas = document.getElementById("logo"),
    ctx = canvas.getContext("2d"),
    theGradient = ctx.createLinearGradient(0, 0, 70, 0),
    w = canvas.width,
    h = canvas.height;
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const weatherInfo = document.getElementById("weather-info");
const apiKey = "7ef365e743074d86954174419260506";

//Draw the Logo
theGradient.addColorStop(0, "#f00")
theGradient.addColorStop(1, "#00f")
ctx.fillStyle = "#eee";
ctx.fillRect(0, 0, w, h);
ctx.strokeStyle = theGradient;
ctx.font = "60px Arial"
ctx.strokeText("WA", 3, 55)





searchBtn.addEventListener("click", async () => {
    const city = cityInput.value;

    try {
        if (city.trim() === "") {
    weatherInfo.innerHTML = "<h2>❗ Please enter a city name</h2>";
    return;
    }
        const response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`
        );

        const data = await response.json();

        if (data.error) {
            weatherInfo.innerHTML = `<h2>❌ City not found</h2>`;
            return;
        }

        weatherInfo.innerHTML = `
        <div class="weather-header">
            <h2>City: ${data.location.name}</h2>
            <img src="${data.current.condition.icon}" alt="Weather Icon">
        </div>
        <hr>
        <p>🌡 Temperature: ${data.current.temp_c}°C</p>
        <hr>
        <p>☀ Condition: ${data.current.condition.text}</p>
        <hr>
        <p>💦 Humidity: ${data.current.humidity}%</p>
        <hr>
        <p>💨 Wind Speed: ${data.current.wind_kph} km/h</p>
        `;

    } catch (error) {
        weatherInfo.innerHTML = `<h2>⚠️ Something went wrong</h2>`;
        console.error(error);
    }
});

cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        searchBtn.click();
    }
})