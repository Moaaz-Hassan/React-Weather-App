import axios from "axios"

// Returns the current date formatted as: DayName, MonthNumber MonthName
function getCurrentDate(){

    const daysOfWeek = [ "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday" ];
    const monthsOfYear = [ "January", "February", "March", "April", "May", 
                        "June", "July", "August", "September", "October", "November", "December"];

    const CurrentDate = new Date() ;
    const DayName = daysOfWeek[CurrentDate.getDay()] ;
    const MonthName = monthsOfYear[CurrentDate.getMonth()]

    return `${DayName}, ${CurrentDate.getMonth()+1} ${MonthName}`

}



// Gets user's location (latitude & longitude) using the browser's Geolocation API or returns a default location if permission is denied
function getTheLocation() {
  return new Promise((resolve) => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
      },
      () => {
        // Default location (Cairo) if user denies permission
        resolve({
          latitude: 30.0444,
          longitude: 31.2357
        });
      }
    );
  });
}




/*
 * Fetches current weather data from OpenWeather API.
      - If a location name is provided, it fetches weather data by city name.
      - If no location is provided, it fetches weather data using user's current coordinates from getTheLocation() .
*/
export async function fetchCurrentWeatherData(Location){
    
    const api_key = '9e9f8fd03d7557803fd9d9646d8818e0'
    let url = "" ;
    
    try {
        
        if(Location){
            url = `https://api.openweathermap.org/data/2.5/weather?q=${Location}&units=Metric&appid=${api_key}`
        }else{
            const {latitude , longitude } =  await getTheLocation();
            url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${api_key}`

        }

        const {data} = await axios.get(url) ;

        return { "Temperature": Math.floor(data.main.temp) , 
            "Location": data.name , 
            "windSpeed" : data.wind.speed , 
            "weatherStatus": data.weather[0].main , 
            "humidity" : data.main.humidity ,
            "Date" : getCurrentDate() ,
            "RequestStatus" : data.cod 
        }

    }catch (error) {
        
        return {"RequestStatus" : 500}

    }
    

}








