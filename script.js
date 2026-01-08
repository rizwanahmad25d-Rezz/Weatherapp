const apikey = "767848eabb236c4a4372d751405c9c03";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".child input");
const searchBtn = document.querySelector(".child button");
const weatherIcon = document.querySelector(".weatherIcon");
const loader = document.querySelector(".loader");

async function checkWeather(city) {
  loader.style.display = "block";
  document.querySelector(".error").style.display = "none";
  document.querySelector(".weather").style.display = "none";

  try {
    const response = await fetch(apiurl + city + `&appid=${apikey}`);

    if (response.status == 404) {
      document.querySelector(".error").style.display = "block";
      loader.style.display = "none";
      return;
    }

    const data = await response.json();

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".tem").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    if (data.weather[0].main == "Clouds") {
      weatherIcon.src = "New folder/images/clouds.png";
    } else if (data.weather[0].main == "Clear") {
      weatherIcon.src = "New folder/images/clear.png";
    } else if (data.weather[0].main == "Rain") {
      weatherIcon.src = "New folder/images/rain.png";
    } else if (data.weather[0].main == "Drizzle") {
      weatherIcon.src = "New folder/images/drizzle.png";
    } else if (data.weather[0].main == "Mist") {
      weatherIcon.src = "New folder/images/mist.png";
    }

    loader.style.display = "none";
    document.querySelector(".weather").style.display = "block";
  } catch (error) {
    console.error("Error:", error);
    document.querySelector(".error").style.display = "block";
    loader.style.display = "none";
  }
}

// ✅ Search button click
searchBtn.addEventListener("click", () => {
  if (searchBox.value.trim() !== "") {
    checkWeather(searchBox.value);
  }
});

// ✅ Allow Enter key to trigger search
searchBox.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    if (searchBox.value.trim() !== "") {
      checkWeather(searchBox.value);
    }
  }
});
