async function getWeather() {
    let city = document.getElementById("cityInput").value;
    let result = document.getElementById("weatherResult");

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    result.innerHTML = "⏳ Loading...";

    let apiKey = "db21b916c4351de7eba8ee140af2dac4";
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        let response = await fetch(url);
        let data = await response.json();

        if (data.cod != 200) {
            result.innerHTML = "City not found";
            return;
        }

        let temp = data.main.temp;

        // 🎨 Background change
        if (temp > 30) {
            document.body.style.background = "linear-gradient(135deg, #ff9a9e, #fad0c4)";
        } else {
            document.body.style.background = "linear-gradient(135deg, #a1c4fd, #c2e9fb)";
        }

        let weather = data.weather[0].description.toLowerCase();
        let name = data.name;

        // ✅ Declare icon FIRST
        let icon = "☀️";

        if (weather.includes("cloud")) icon = "☁️";
        else if (weather.includes("rain")) icon = "🌧️";
        else if (weather.includes("snow")) icon = "❄️";

        console.log(data);

        result.innerHTML = `
        <div class="card mt-3 p-4 shadow-lg text-center border-0 rounded-4">
            <h4>${name}</h4>
            <h5>${icon} ${weather}</h5>
            <p class="mb-0">🌡️ ${temp}°C</p>
        </div>
        `;

    } catch (error) {
        console.log(error);
        result.innerHTML = "Error fetching Data";
    }
}