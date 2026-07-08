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