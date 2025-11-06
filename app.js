
const API_KEY = 'beccf75315f374d7af1c1b575bbfe79b';

const weatherIcon = document.querySelector('.image');
const bodyElement = document.getElementById('body');

const handleSubmit = () =>{
    const input = document.getElementById('cityName').value;
    axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${API_KEY}&units=metric`)
    .then(function (response) {
                    document.getElementById('temp').innerText = `Temp: ${Math.round(response.data.main.temp)}°C`;
                    document.getElementById('weather').innerText = `Status: ${response.data.weather[0].description}`;
                    console.log(response.data)
                    if(response.data.weather[0].main == "Clear"){
                        weatherIcon.src = "image/clear.png";
                        bodyElement.style.backgroundImage = "url('image/clear.gif')";
                        console.log(body.background);                        
                    }else if(response.data.weather[0].main == "Clouds"){
                        weatherIcon.src = "image/cloud.png";
                        bodyElement.style.backgroundImage = "url('image/clouds.gif')";
                    }else if(response.data.weather[0].main == "Rain"){
                        weatherIcon.src = "image/rain.png";
                        bodyElement.style.backgroundImage = "url('image/rain.gif')";
                    }else if(response.data.weather[0].main == "snow"){
                        weatherIcon.src = "image/snow.png";
                        bodyElement.style.backgroundImage = "url('image/snow.gif')";
                    }else if(response.data.weather[0].main == "Mist"){
                        weatherIcon.src = "image/mist.png";
                        bodyElement.style.backgroundImage = "url('image/mist.gif')";
                    }else if(response.data.weather[0].main == "Haze"){
                        weatherIcon.src = "image/haze.png";
                        bodyElement.style.backgroundImage = "url('image/haze.gif')";
                    }else if(response.data.weather[0].main == "Smoke"){
                        weatherIcon.src = "image/smoke.png";
                        bodyElement.style.backgroundImage = "url('image/haze.gif')";
                    }else{
                        bodyElement.style.backgroundImage = "";
                    }
})                   

                .catch(function (error) {
                        let errorMessage = error.response.data.message;
                        weatherIcon.src = "image/noimage.png";
                        bodyElement.style.backgroundImage = "url('image/nocable.gif')";
                        document.getElementById('temp').innerText = errorMessage;
                        document.getElementById('weather').innerText = errorMessage;
                })
}
