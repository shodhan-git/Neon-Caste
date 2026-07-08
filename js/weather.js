async function getWeatherData(city){

    const apiUrl =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(apiUrl);

        if(!response.ok){
            throw new Error("City not found");
        }

        return await response.json();

    }
    catch(error){

        showError(error.message);

    }

}
function displayWeather(data){

    updateWeatherEffects(
        data.weather[0].main,
        data.weather[0].icon
    );

    errorCard.classList.add("hidden");
    weatherCard.classList.remove("hidden");

    cityName.textContent = data.name;

    temperature.textContent =
    `${Math.round(data.main.temp)}°C`;

    description.textContent =
    data.weather[0].description;

    humidity.textContent =
    `${data.main.humidity}%`;

    wind.textContent =
    `${data.wind.speed} m/s`;

    feelsLike.textContent =
    `${Math.round(data.main.feels_like)}°C`;

    visibility.textContent =
    `${(data.visibility/1000).toFixed(1)} km`;

    weatherIcon.src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    date.textContent =
    new Date().toDateString();

}
function showError(message){

    weatherCard.classList.add("hidden");

    errorCard.classList.remove("hidden");

    errorCard.textContent = `❌ ${message}`;

}
