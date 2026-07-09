const API_BASE_URL = "https://neon-ast.onrender.com";

async function getWeatherData(city){

    const apiUrl = `${API_BASE_URL}/weather?city=${city}`;

    showLoading();

    try{

        const response = await fetch(apiUrl);

        if(!response.ok){

            const error = await response.json();
            throw new Error(error.detail);

        }

        return await response.json();

    }

    catch(error){

        showError(error.message);

    }

    finally{

        hideLoading();

    }

}
async function getWeatherByLocation(lat, lon){

    const apiUrl =
    `${API_BASE_URL}/weather/location?lat=${lat}&lon=${lon}`;

    showLoading();

    try{

        const response = await fetch(apiUrl);

        if(!response.ok){

            const error = await response.json();
            throw new Error(error.detail);

        }

        const data = await response.json();

        hideLoading();

        return data;

    }

    catch(error){

        showError(error.message);

    }

    finally{

        hideLoading();

    }
}
// function getAQILabel(aqi){

//     switch(aqi){

//         case 1:
//             return "Good";

//         case 2:
//             return "Fair";

//         case 3:
//             return "Moderate";

//         case 4:
//             return "Poor";

//         case 5:
//             return "Very Poor";

//         default:
//             return "Unknown";
//     }

// }
async function displayWeather(data){

    updateWeatherEffects(
        data.weather,
        data.icon
    );

    errorCard.classList.add("hidden");
    weatherCard.classList.remove("hidden");

    cityName.textContent =
    `${data.city}, ${data.country}`;

    aqi.textContent = data.aqi_label;

    updateAQIBox(data.aqi);

    temperature.textContent =
    `${Math.round(data.temperature)}°C`;

    description.textContent =
    data.description;

    humidity.textContent =
    `${data.humidity}%`;

    wind.textContent =
    `${data.wind_speed} m/s`;

    feelsLike.textContent =
    `${Math.round(data.feels_like)}°C`;

    weatherIcon.src =
    `https://openweathermap.org/img/wn/${data.icon}@2x.png`;

    date.textContent =
    new Date().toDateString();

}
function showLoading(){

    loading.classList.remove("hidden");

    weatherCard.classList.add("hidden");

    errorCard.classList.add("hidden");

}

function hideLoading(){

    console.log("Hiding spinner");

    loading.classList.add("hidden");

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
