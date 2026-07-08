function clearEffects(){

    effects.innerHTML = "";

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

            createClouds();

            createRain();

            createStorm();

            break;

        case "Clear":

            if(icon.endsWith("n")){
                createStars();
                createMoon();
            }
            else{
                createSunGlow();
            }
    break;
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

    function lightning(){

        flash.style.opacity=.6;

        setTimeout(()=>{
            flash.style.opacity=0;
        },80);

        // sometimes a second flash
        if(Math.random()>.5){

            setTimeout(()=>{

                flash.style.opacity=.4;

                setTimeout(()=>{
                    flash.style.opacity=0;
                },60);

            },150);

        }

        setTimeout(
            lightning,
            3000 + Math.random()*5000
        );

    }

    lightning();

}
function createStars(){

    for(let i = 0; i < 150; i++){

        const star = document.createElement("div");

        star.className = "star";

        star.style.left = Math.random() * 100 + "vw";
        star.style.top = Math.random() * 100 + "vh";

        const size = Math.random() * 3 + 1;

        star.style.width = size + "px";
        star.style.height = size + "px";

        star.style.animationDelay = Math.random() * 4 + "s";

        effects.appendChild(star);

    }
}
function createMoon(){

    const moon = document.createElement("div");

    moon.className = "moon";

    effects.appendChild(moon);

}