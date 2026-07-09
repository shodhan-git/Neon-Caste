weatherForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const city = cityInput.value.trim();

    if(city === ""){
        showError("Please enter a city.");
        return;
    }

    const weatherData = await getWeatherData(city);

    if(weatherData){
        displayWeather(weatherData);
    }
});
locationBtn.addEventListener("click", () => {

    if(!navigator.geolocation){

        showError("Geolocation is not supported.");

        return;

    }

    navigator.geolocation.getCurrentPosition(
        successLocation,
        errorLocation,
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );

});
async function successLocation(position){

    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    // console.log(position.coords.latitude);
    // console.log(position.coords.longitude);
    // console.log(position.coords);

    const weatherData =
    await getWeatherByLocation(lat, lon);

    if(weatherData){

        displayWeather(weatherData);

    }

}

function errorLocation(){

    showError("Location access denied.");

}