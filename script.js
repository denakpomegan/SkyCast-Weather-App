const apiKey = "99e7cb4622fb5dd2350109a4511d953b"; //An API is an Application Programming Interface and is the bridge that allows me to take all the information from the weatherMapOrg that I need 
//The API key is my Personal Entry Pass kind of my ID  it's specific to me and be careful to add the paying one while pushing the project
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const input = document.getElementById("input");
const searchBtn = document.getElementById("searchBtn");
const weatherIcon = document.querySelector(".weather-icon");

//The async function ensures that the "waiting" for the weather info via the API happens in the background so the user doesn't think the website has crashed or frozen.  

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    console.log(response);

    // response.status == 404 happens when the city is not found, so when that happens this if statement enables a invalid input msg and doesn't show any weather info
    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none"
    } else {
        // This line unpack the information that we have fetch because those info comes as a JSON data type 
        let data = await response.json();
        console.log(data);
        input.value = "";

        document.querySelector(".city").textContent = data.name;
        document.querySelector(".temp").textContent = `${Math.round(data.main.temp)}°C`;
        document.querySelector(".humidity").textContent = `${data.main.humidity}%`;
        document.querySelector(".wind").textContent = `${data.wind.speed}km/h`;

        // This line statement is for changing the weather Icon depending of the actual weather
        if (data.weather[0].main == "clear") {
            weatherIcon.src = "images/weather/clear.png"
        } else if (data.weather[0].main == "clouds") {
            weatherIcon.src = "images/weather/clouds.png"
        } else if (data.weather[0].main == "drizzle") {
            weatherIcon.src = "images/weather/drizzle.png"
        } else if (data.weather[0].main == "humidity") {
            weatherIcon.src = "images/weather/humidity.png"
        } else if (data.weather[0].main == "mist") {
            weatherIcon.src = "images/weather/mist.png"
        } else if (data.weather[0].main == "rain") {
            weatherIcon.src = "images/weather/rain.png"
        }

        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";
    }




















}

searchBtn.addEventListener("click", () => checkWeather(input.value));
