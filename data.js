const options = {
  method: 'GET',
  headers: {Authorization: 'Bearer zpka_ad0a09e2c41b4763a939255e59f9578a_bf7fbaab'
  }
};
async function getWeatherDetails(locationKey) {
    const response = await fetch(`https://dataservice.accuweather.com/currentconditions/v1/${locationKey}`, options);
    const weatherConditions = await response.json();
    return weatherConditions[0]; 
}
async function getLocationDetails(cityName) {
    const response = await fetch(`https://dataservice.accuweather.com/locations/v1/cities/search?q=${cityName}`, options);
    const locationData = await response.json();
    return locationData[0];
}