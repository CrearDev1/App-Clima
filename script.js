// ?q={city name}&appid={API key}
const urlBase = 'https://api.openweathermap.org/data/2.5/weather';
let API_KEY = 'a6a78fef5f73375ecbf80d51b9d9fd7f';
const lang ='es'
const diffKelvin =273.15;




const btnBuscar = document.getElementById('searchButton').addEventListener('click', ()=>{
    const cityInput = document.getElementById('cityInput').value;
    if (cityInput){
        //Llamar API para que devuelva la informacion del clima
        fetchWeather(cityInput)
    }else{
        alert('Ingrese una ciudad valida');
    };
    
});


function fetchWeather(city){
    fetch(`${urlBase}?q=${city}&appid=${API_KEY}&lang=${lang}`)
    .then(res => res.json())
    .then(res => showWeatherDara(res) )
}

function showWeatherDara(data){
    const divResponseData = document.getElementById('responseData')
    divResponseData.innerHTML = ''

    const cityName = data.name;
    const countryName = data.sys.country
    const temp = data.main.temp
    const humidity = data.main.humidity
    const descripcion = data.weather[0].description
    const icon = data.weather[0].icon

    const cityInfo = document.createElement('h2')
    cityInfo.textContent = `${cityName}, ${countryName}`

    const tempInfo = document.createElement('p')
    tempInfo.textContent = `La temperatura es: ${Math.floor(temp-diffKelvin)}°C`

    const humidityInfo = document.createElement('p')
    humidityInfo.textContent = `La humedad es del: ${humidity}%`

    const iconInfo = document.createElement('img')
    iconInfo.src = `https://openweathermap.org/img/wn/${icon}@2x.png` // Verificar en la documentacion como mostrar una imagen

    const descripcionInfo = document.createElement('p')
    descripcionInfo.textContent = `La descripcion meteorologia es:${descripcion}`

    divResponseData.appendChild(cityInfo)
    divResponseData.appendChild(tempInfo)
    divResponseData.appendChild(humidityInfo)
    divResponseData.appendChild(iconInfo)
    divResponseData.appendChild(descripcionInfo)
}

