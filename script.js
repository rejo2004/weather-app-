const apiKey = "abca3e707ee5e823820f893640b43a53";

const toggleBtn = document.getElementById("themeToggle");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const cityInput = document.getElementById("city");
const loadingText = document.getElementById("loading");


const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
    document.body.classList.remove("light", "dark");
    document.body.classList.add(savedTheme);
    toggleBtn.innerText = savedTheme === "dark" ? "☀ Light Mode" : "🌙 Dark Mode";
}


toggleBtn.addEventListener("click", () => {
    if (document.body.classList.contains("dark")) {
        document.body.classList.replace("dark", "light");
        toggleBtn.innerText = "🌙 Dark Mode";
        localStorage.setItem("theme", "light");
    } else {
        document.body.classList.replace("light", "dark");
        toggleBtn.innerText = "☀ Light Mode";
        localStorage.setItem("theme", "dark");
    }
});


searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city) {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
        fetchWeather(url);
    } else {
        alert("mumbai");
    }
});


cityInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        searchBtn.click();
    }
});


locationBtn.addEventListener("click", () => {
    if (navigator.geolocation) {
        loadingText.innerText = "Detecting location...";
        navigator.geolocation.getCurrentPosition(
            position => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;

                const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
                fetchWeather(url);
            },
            () => {
                loadingText.innerText = "";
                alert("Location access denied!");
            }
        );
    } else {
        alert("Geolocation not supported.");
    }
});


async function fetchWeather(url) {
    try {
        loadingText.innerText = "Loading weather...";
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod !== 200) {
            loadingText.innerText = "";
            alert("City not found!");
            return;
        }

        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temperature").innerText = `🌡 Temp: ${data.main.temp} °C`;
        document.getElementById("description").innerText = `☁ Condition: ${data.weather[0].description}`;
        document.getElementById("humidity").innerText = `💧 Humidity: ${data.main.humidity}%`;
        document.getElementById("wind").innerText = `💨 Wind: ${data.wind.speed} km/h`;

        changeBackground(data.weather[0].main);

        loadingText.innerText = "";

    } catch (error) {
        loadingText.innerText = "";
        alert("Something went wrong!");
    }
}


function changeBackground(weatherType) {
    const type = weatherType.toLowerCase();

    if (type.includes("cloud")) {
        document.body.style.background = "linear-gradient(to right, #757f9a, #d7dde8)";
    }
    else if (type.includes("rain") || type.includes("drizzle")) {
        document.body.style.background = "linear-gradient(to right, #314755, #26a0da)";
    }
    else if (type.includes("clear")) {
        document.body.style.background = "linear-gradient(to right, #f7971e, #ffd200)";
    }
    else if (type.includes("snow")) {
        document.body.style.background = "linear-gradient(to right, #e6dada, #274046)";
    }
    else if (type.includes("thunderstorm")) {
        document.body.style.background = "linear-gradient(to right, #232526, #414345)";
    }
}

   