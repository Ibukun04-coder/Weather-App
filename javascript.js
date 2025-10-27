const apiKey = "517ae04c75dfd62c2e937a1b7caa379e";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(location) {
    const response = await fetch(apiUrl + location + `&appid=${apiKey}`);

    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    } 

    else {
    
    let data = await response.json();

    const city = document.querySelector(".city");
    city.textContent = data.name;

    const temp = document.querySelector(".temp");
    temp.textContent = Math.round(data.main.temp) + "°C";

    const humidity = document.querySelector(".humidity");
    humidity.textContent = data.main.humidity + "%";

    const wind = document.querySelector(".wind");
    wind.textContent = data.wind.speed + "Km/hr";


    if (data.weather[0].main === "Clouds") {
        weatherIcon.src = "images/clouds.png";
    } 
    else if (data.weather[0].main === "Clear") {
        weatherIcon.src = "images/clear.png";
    } 
    else if (data.weather[0].main === "Drizzle") {
        weatherIcon.src = "images/drizzle.png";
    } 
    else if (data.weather[0].main === "Snow") {
        weatherIcon.src = "images/snow.png";
    } 
    else if (data.weather[0].main === "Mist") {
        weatherIcon.src = "images/mist.png";
    } 
    else if (data.weather[0].main === "Rain") {
        weatherIcon.src = "images/rain.png";
    } 

    const weather = document.querySelector(".weather");
    weather.style.display = "block";
    document.querySelector(".error").style.display = "none";
    }
}

searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});