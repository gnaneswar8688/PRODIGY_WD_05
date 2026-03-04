const apiKey = "12adaa5b96a3c67621ec72f83247737d";

/* HOME DAY NIGHT BACKGROUND */

window.onload = function(){

let hour = new Date().getHours();

let sky = document.getElementById("sky");

sky.innerHTML = "";

if(hour >= 6 && hour < 18){

document.body.style.background = "#87ceeb";

let sun = document.createElement("div");
sun.className = "sun";
sky.appendChild(sun);

}

else{

document.body.style.background = "#0b1d3a";

let moon = document.createElement("div");
moon.className = "moon";
sky.appendChild(moon);

}

};


/* SEARCH WEATHER */

function getWeather(){

let city = document.getElementById("city").value;

fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
.then(res => res.json())
.then(data => showWeather(data));

}


/* LOCATION WEATHER */

function getLocationWeather(){

navigator.geolocation.getCurrentPosition(position => {

let lat = position.coords.latitude;
let lon = position.coords.longitude;

fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
.then(res => res.json())
.then(data => showWeather(data));

});

}


/* DISPLAY WEATHER */

function showWeather(data){

document.getElementById("cityName").innerText = data.name;

document.getElementById("temp").innerText =
"Temperature: " + data.main.temp + " °C";

document.getElementById("condition").innerText =
"Weather: " + data.weather[0].main;

document.getElementById("humidity").innerText =
"Humidity: " + data.main.humidity + "%";

document.getElementById("wind").innerText =
"Wind Speed: " + data.wind.speed + " m/s";

document.getElementById("icon").src =
`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;


/* DAY NIGHT */

let current = data.dt;
let sunrise = data.sys.sunrise;
let sunset = data.sys.sunset;

let isDay = current > sunrise && current < sunset;

document.getElementById("dayNight").innerText =
isDay ? "☀️ Daytime" : "🌙 Nighttime";


/* WEATHER MOOD */

let weather = data.weather[0].main;

let mood = "";

if(weather === "Clear"){
mood = data.main.temp > 30 ? "☀️ Hot" : "🌤 Pleasant";
}
else if(weather === "Clouds"){
mood = "☁️ Cloudy";
}
else if(weather === "Rain"){
mood = "🌧 Rainy";
}
else{
mood = "🌡 Weather Update";
}

document.getElementById("weatherMood").innerText = mood;


/* BACKGROUND CHANGE */

let sky = document.getElementById("sky");

sky.innerHTML = "";

if(!isDay){

document.body.style.background = "#0b1d3a";

let moon = document.createElement("div");
moon.className = "moon";
sky.appendChild(moon);

}

else if(weather === "Clear"){

document.body.style.background = "#87ceeb";

let sun = document.createElement("div");
sun.className = "sun";
sky.appendChild(sun);

}

else if(weather === "Clouds"){

document.body.style.background = "#b0c4de";

let cloud = document.createElement("div");
cloud.className = "cloud";
sky.appendChild(cloud);

}

else if(weather === "Rain"){

document.body.style.background = "#5f9ea0";

let cloud = document.createElement("div");
cloud.className = "cloud";
sky.appendChild(cloud);

}

}