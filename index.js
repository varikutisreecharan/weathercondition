const weatherForm=document.querySelector(".weatherForm");
const cityinput=document.querySelector(".cityinput");
const card=document.querySelector(".card");
const api="bfa97bf20a06d124a8203ff882e36a44";
weatherForm.addEventListener("submit", async event=>{

event.preventDefault();
const city=cityinput.value;
if(city){
try{
const weatherData=await getWeatherData(city);
displayWeatherInfo(weatherData);
}
catch(error){
  console.error(error);
  displayError(error);
}
}
else{
  displayError("please enter a city");
}

});
async function getWeatherData(city){

  const apiurl=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api}`;
  const response=await fetch(apiurl);
  console.log(response);
  if(!response.ok){
    throw new Error("could not fetch weather data");
  }
  return await response.json();
}
function displayWeatherInfo(data){
const {name:city,
  main:{temp,humidity},
  weather:[{description,id}]}=data;
  card.textContent="";
  card.style.display="flex";
  const cityDisplay=document.createElement("h1");
    const tempDisplay=document.createElement("p");
      const humidityDisplay=document.createElement("p");
        const descDisplay=document.createElement("p");
          const weatheremoji=document.createElement("p");
          cityDisplay.textContent=city;
          tempDisplay.textContent=`${((temp-273.15)*(9/5)+32).toFixed(1)}°F`;
          humidityDisplay.textContent=`Humidity: ${humidity}%`;
          descDisplay.textContent=description;
          weatheremoji.textContent=getWeatherEmoji(id);

          cityDisplay.classList.add("cityDisplay");
          tempDisplay.classList.add("tempDisplay");
          humidityDisplay.classList.add("humidityDisplay");
          descDisplay.classList.add("descDisplay");
          weatheremoji.classList.add("weatheremoji");


          card.appendChild(cityDisplay);
          card.appendChild(tempDisplay);
          card.appendChild(humidityDisplay);
          card.appendChild(descDisplay);
          card.appendChild(weatheremoji);
}
function getWeatherEmoji(weatherId){

  switch(true){
    case(weatherId>=200&&weatherId<300):
    return "⛈️";
     case(weatherId>=300&&weatherId<400):
    return "🌧️";
    case(weatherId>=500&&weatherId<600):
    return "🌧️";
    case(weatherId>=600&&weatherId<700):
    return "🌨️";
    case(weatherId>=700&&weatherId<800):
    return "🌫️";
    case(weatherId===800):
    return "☀️";
    case(weatherId>=801&&weatherId<810):
    return "☁️";
    default:return "?";
  }

}
function displayError(message){
const errorEl=document.createElement("p");
errorEl.textContent=message;
errorEl.classList.add("errorEl");
card.textContent="";
card.style.display="flex";
card.appendChild(errorEl);
}