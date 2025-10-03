let inputBox = document.querySelector(".input-box");
let searchBtn = document.querySelector("#searchBtn");
let weatherBox = document.querySelector(".weather-box");
let weatherImg = document.querySelector(".weather-img");
let weatherTemp = document.querySelector(".weather-temp");
let description = document.querySelector(".description");
let humdity = document.querySelector("#humdity ");
let windspeed = document.querySelector("#wind-speed");
let locationNotFound = document.querySelector(".location-not-found");
let weatherBody = document.querySelector(".weather-body");
let checkWeather = async (city) => {
  const apiKey = "8bd7345beedee6513bac80ff3f2874e7";
  const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

  let weatherData = await fetch(`${URL}`).then((response) => response.json());
  //   console.log(weatherData);
  if (weatherData.cod === "404") {
    locationNotFound.style.display = "flex";
    weatherBody.style.display = "none";
    console.log("error");

    return;
  }
   locationNotFound.style.display = "none";
  weatherBody.style.display = "flex";
  weatherTemp.innerHTML = `${Math.round(weatherData.main.temp - 273.15)}°C`;
  description.innerHTML = `${weatherData.weather[0].description}`;
  humdity.innerHTML = `${weatherData.main.humidity}%`;
  windspeed.innerHTML = `${weatherData.wind.speed}km/H`;
  switch (weatherData.weather[0].main.toLowerCase()) {
    case ("clouds"):
      weatherImg.src = "/cloud.png";
      break;
    case ("clear"):
      weatherImg.src = "/clear.png";
      break;
    case ("mist"):
      weatherImg.src = "/mist.png";
      break;
    case ("rain"):
      weatherImg.src = "/rain.png";
      break;
    case ("snow"):
      weatherImg.src = "/snow.png";
      break;
      default:
         weatherImg.src = "/404.png";
  }
  console.log(weatherData);
};
searchBtn.addEventListener("click", () => {
  checkWeather(inputBox.value);
});
