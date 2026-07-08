const glow = document.querySelector(".cursor-glow");
const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");

const weatherCard = document.querySelector(".weatherCard");
const errorCard = document.querySelector(".errorCard");

const cityName = document.querySelector(".cityName");
const date = document.querySelector(".date");
const weatherIcon = document.querySelector(".weatherIcon");
const temperature = document.querySelector(".temperature");
const description = document.querySelector(".description");

const humidity = document.querySelector(".humidity");
const wind = document.querySelector(".wind");
const feelsLike = document.querySelector(".feelsLike");
const visibility = document.querySelector(".visibility");

const apiKey = "29b46b282e2e11cbf4d133f7f31139c3";

const effects = document.querySelector(".effects");


let mouseX = 0;
let mouseY = 0;

let currentX = 0;
let currentY = 0;

document.addEventListener("mousemove", e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function clearEffects(){

    effects.innerHTML = "";

}

function updateWeatherEffects(weather, icon){

    clearEffects();

    updateBackground(weather, icon);

    switch(weather){

        case "Rain":
            createRain();
            break;

        case "Snow":
            createSnow();
            break;

        case "Clouds":
            createClouds();
            break;

        case "Thunderstorm":
            createStorm();
            break;

        case "Clear":

            if(icon.endsWith("n"))
                createStars();
            else
                createSunGlow();

            break;
    }

}

function animate(){

    currentX += (mouseX - currentX) * 0.08;
    currentY += (mouseY - currentY) * 0.08;

    glow.style.left = currentX + "px";
    glow.style.top = currentY + "px";

    requestAnimationFrame(animate);
}

animate();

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

function updateBackground(weatherMain, icon){

    document.body.classList.remove(
        "sunny",
        "clouds",
        "rain",
        "drizzle",
        "thunderstorm",
        "snow",
        "mist",
        "clear-night"
    );

    if(weatherMain === "Clear"){

        if(icon.endsWith("n")){
            document.body.classList.add("clear-night");
        }
        else{
            document.body.classList.add("sunny");
        }

    }

    else if(weatherMain === "Clouds"){
        document.body.classList.add("clouds");
    }

    else if(weatherMain === "Rain"){
        document.body.classList.add("rain");
    }

    else if(weatherMain === "Drizzle"){
        document.body.classList.add("drizzle");
    }

    else if(weatherMain === "Thunderstorm"){
        document.body.classList.add("thunderstorm");
    }

    else if(weatherMain === "Snow"){
        document.body.classList.add("snow");
    }

    else if(
        weatherMain === "Mist" ||
        weatherMain === "Fog" ||
        weatherMain === "Haze"
    ){
        document.body.classList.add("mist");
    }

}

function createSunGlow(){

    const sun=document.createElement("div");

    sun.className="sun";

    effects.appendChild(sun);

}
function createRain(){

    for(let i=0;i<150;i++){

        const drop=document.createElement("div");

        drop.className="raindrop";

        drop.style.left=Math.random()*100+"vw";

        drop.style.animationDelay=Math.random()*2+"s";

        drop.style.animationDuration=
        .5+Math.random()+"s";

        effects.appendChild(drop);

    }

}

function createSnow(){

    for(let i=0;i<80;i++){

        const snow=document.createElement("div");

        snow.className="snowflake";

        snow.style.left=Math.random()*100+"vw";

        snow.style.animationDelay=Math.random()*5+"s";

        snow.style.animationDuration=
        4+Math.random()*4+"s";

        effects.appendChild(snow);

    }

}

function createClouds(){

    for(let i=0;i<6;i++){

        const cloud=document.createElement("div");

        cloud.className="cloud";

        cloud.style.top=
        Math.random()*35+"%";

        cloud.style.animationDelay=
        (-Math.random()*30)+"s";

        effects.appendChild(cloud);

    }

}

function createStorm(){

    const flash=document.createElement("div");

    flash.className="lightning";

    effects.appendChild(flash);

    setInterval(()=>{

        flash.style.opacity=.8;

        setTimeout(()=>{

            flash.style.opacity=0;

        },120);

    },4000+Math.random()*5000);

}