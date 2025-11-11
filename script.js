let cityName=document.getElementById("cityName");
let temp=document.createElement("p");
let feelLike=document.createElement("p");
let humidity=document.createElement("p");
let pressure=document.createElement("p");
let div=document.getElementById("div");

function searchWeather(){
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName.value}&appid=9a09f2b22d8d412ddedb4f68099670cb&units=metric`)
    .then((response)=>{
        if(!response.ok){
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json()
    })
    .then((data)=>{
        console.log(data);
        temp.textContent=`Temperature: ${data.main.temp} C`
        feelLike.textContent=`Feel Like: ${data.main.feels_like} C`
        humidity.textContent=`Humidity: ${data.main.humidity} `
        pressure.textContent=`Pressure: ${data.main.pressure} `
        div.append(temp,feelLike,humidity,pressure);
    })
    .catch((error)=>{
        console.log("Error :",error)
        div.innerHTML='';
        temp.textContent="City Not Found"
        div.appendChild(temp)
    })
}