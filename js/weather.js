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
async function getAQIData(lat, lon){

    const apiUrl =
    `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`;

    try{

        const response = await fetch(apiUrl);

        if(!response.ok){
            throw new Error("Couldn't fetch AQI");
        }

        return await response.json();

    }

    catch(error){

        console.error(error);

    }

}
function getAQILabel(aqi){

    switch(aqi){

        case 1:
            return "Good";

        case 2:
            return "Fair";

        case 3:
            return "Moderate";

        case 4:
            return "Poor";

        case 5:
            return "Very Poor";

        default:
            return "Unknown";
    }

}
async function displayWeather(data){

    updateWeatherEffects(
        data.weather[0].main,
        data.weather[0].icon
    );

    errorCard.classList.add("hidden");
    weatherCard.classList.remove("hidden");

    cityName.textContent = data.name;

    const airData = await getAQIData(
        data.coord.lat,
        data.coord.lon
    );
    // console.log(airData);
    const airQuality = airData.list[0].main.aqi;

    aqi.textContent = getAQILabel(airQuality);

    updateAQIBox(airQuality);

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

    weatherIcon.src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    date.textContent =
    new Date().toDateString();

}
function updateAQIBox(aqi){

    aqiBox.className = "detail-box aqi-box";

    switch(aqi){

        case 1:
            aqiBox.classList.add("good");
            break;

        case 2:
            aqiBox.classList.add("fair");
            break;

        case 3:
            aqiBox.classList.add("moderate");
            break;

        case 4:
            aqiBox.classList.add("poor");
            break;

        case 5:
            aqiBox.classList.add("very-poor");
            break;
    }

}
function showError(message){

    weatherCard.classList.add("hidden");

    errorCard.classList.remove("hidden");

    errorCard.textContent = `❌ ${message}`;

}
