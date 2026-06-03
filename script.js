const API_KEY = "05f848bf620c04ea6620f59759c6677c";
const searchBtn =
document.getElementById("searchBtn");

const themeBtn =
document.getElementById("themeBtn");

const locationBtn =
document.getElementById("locationBtn");

const unitBtn =
document.getElementById("unitBtn");

let unit = "metric";

searchBtn.addEventListener(
"click",
getWeather
);

themeBtn.addEventListener(
"click",
() => {

document.body.classList.toggle("dark");

}
);

unitBtn.addEventListener(
"click",
() => {

if(unit==="metric"){

unit="imperial";

unitBtn.innerText="°C";

}
else{

unit="metric";

unitBtn.innerText="°F";

}

}
);

locationBtn.addEventListener(
"click",
getLocationWeather
);

async function getWeather(){

const city =
document.getElementById("cityInput").value;

const result =
document.getElementById("weatherResult");

if(city===""){

result.innerHTML =
"Please Enter City";

return;
}

try{

const response =
await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=${unit}`
);

const data =
await response.json();

if(data.cod=="404"){

result.innerHTML =
"<h3>City Not Found</h3>";

return;
}

displayWeather(data);

}
catch(error){

result.innerHTML =
"Error Fetching Weather";
}

}

async function getLocationWeather(){

navigator.geolocation.getCurrentPosition(

async position => {

const lat =
position.coords.latitude;

const lon =
position.coords.longitude;

const response =
await fetch(
`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${unit}`
);

const data =
await response.json();

displayWeather(data);

}

);

}

function displayWeather(data){

const result =
document.getElementById("weatherResult");

const icon =
`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

result.innerHTML =

`
<h2>${data.name}</h2>

<img src="${icon}">

<p>
Temperature :
${data.main.temp}
${unit==="metric" ? "°C" : "°F"}
</p>

<p>
Weather :
${data.weather[0].main}
</p>

<p>
Humidity :
${data.main.humidity}%
</p>

<p>
Wind Speed :
${data.wind.speed}
</p>
`;

}