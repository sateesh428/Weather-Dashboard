const apiKey = "b5311fe1813b37f234f50176f6a11c10";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherCard = document.getElementById("weatherCard");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if(city !== ""){
        getWeather(city);
    }
});

async function getWeather(city){

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        weatherCard.innerHTML = "Loading...";

       const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        displayWeather(data);

    }

    catch (error) {
    console.error(error);
    weatherCard.innerHTML = `<p class="error">${error.message}</p>`;
}

}

function displayWeather(data){

    const city = data.name;
    const country = data.sys.country;

    const temperature = data.main.temp;
    const humidity = data.main.humidity;
    const windSpeed = data.wind.speed;

    weatherCard.innerHTML = `
        <h2>${city}, ${country}</h2>

        <p>🌡 Temperature: ${temperature} °C</p>

        <p>💧 Humidity: ${humidity}%</p>

        <p>🌬 Wind Speed: ${windSpeed} m/s</p>

        <p>☁ Weather: ${data.weather[0].description}</p>
    `;
}