const API_KEY = "5bec53f6fd93766dbb452ae6dbac04b9";

const btn = document.getElementById("btn");
const input = document.getElementById("city");
const result = document.getElementById("result");

function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    return fetch(url)
        .then(response => {
            if (!response.ok) throw new Error("City not found ❌");
            return response.json();
        })
        .then(data => {
            return {
                city: data.name,
                temp: data.main.temp,
                feels: data.main.feels_like,
                condition: data.weather[0].description,
                icon: data.weather[0].icon,
                wind: data.wind.speed,
                humidity: data.main.humidity
            };
        });
}


function setTempColor(temp) {
    if (temp <= 10) {
        result.style.background = "linear-gradient(to right, #00c6ff, #0072ff)";
    } else if (temp <= 25) {
        result.style.background = "linear-gradient(to right, #f7971e, #ffd200)";
    } else {
        result.style.background = "linear-gradient(to right, #ff512f, #dd2476)";
    }
}

btn.addEventListener("click", () => {
    const city = input.value.trim();

    if (!city) {
        result.innerHTML = "⚠ Please enter city name";
        return;
    }

    result.innerHTML = "Loading... ⏳";

    getWeather(city)
        .then(weather => {
            const iconUrl = `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;

            result.innerHTML = `
                <h3>${weather.city}</h3>
                <img src="${iconUrl}">
                <p>🌡 Temp: ${weather.temp} °C</p>
                <p>🤒 Feels like: ${weather.feels} °C</p>
                <p>🌥 Condition: ${weather.condition}</p>
                <p>💨 Wind: ${weather.wind} m/s</p>
                <p>💧 Humidity: ${weather.humidity}%</p>
            `;

            
            setTempColor(weather.temp);
        })
        .catch(err => {
            result.innerHTML = `<span style="color:red">${err.message}</span>`;
        });
});


input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        btn.click();
    }
});