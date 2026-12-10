var latitude
var longitude

var time = [];
var high = [];
var low = [];
var sunrise = [];
var sunset = [];
var sunrise = [];


var index = 0

var displayDate =document.getElementById("Date")
var displayHigh = document.getElementById("High")
var displayLow = document.getElementById("Low")
var displaySunrise = document.getElementById("Sunrise")
var displaySunset = document.getElementById("Sunset")



var BackButton = document.getElementById("backButton")
var NextButton = document.getElementById("nextButton")

BackButton.addEventListener("click", () => back())
NextButton.addEventListener("click", () => next())





function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(success, error);
    } else {
        error();
    }
}

function success(position) {
    latitude = position.coords.latitude;
    longitude = position.coords.longitude;
    fetchWeather(latitude, longitude);
}

function error() {
    alert("No position available.");
}

async function fetchWeather(lat, lon) {
    const url =
        `https://api.open-meteo.com/v1/forecast` +
        `?latitude=${lat}` +
        `&longitude=${lon}` +
        `&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset` +
        `&temperature_unit=fahrenheit` +
        `&timezone=auto`;

    const response = await fetch(url);
    const data = await response.json();
    console.log(data.daily);
    time = data.daily.time
    high = data.daily.temperature_2m_max
    low = data.daily.temperature_2m_min
    sunrise = data.daily.sunrise
    sunset = data.daily.sunset
    updateDisplay()

}

function next()
{
    if(index + 1 < 7 ) index++
    else index = 0


    updateDisplay()
}
function back()
{
    if (index - 1 >= 0) index--
    else index = 6
    updateDisplay()
}

function updateDisplay()
{
    displayDate.innerHTML = "Date: "+ time[index] 
    displayHigh.innerHTML = "High: " + high[index] + " F"
    displayLow.innerHTML = "Low: " + low[index] + " F"
    displaySunset.innerHTML = "Sunset at "+ sunset[index].split("T")[1]
    displaySunrise.innerHTML = "Sunrise at " + sunrise[index].split("T")[1]

    if (index == 0) BackButton.setAttribute("class","is-hidden")
    else BackButton.removeAttribute("class")
    if (index == 6) NextButton.setAttribute("class","is-hidden")
    else NextButton.removeAttribute("class")
 

}

getLocation()


