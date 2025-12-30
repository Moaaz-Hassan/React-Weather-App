# Weather App

## Project Overview
This project is a **dynamic Weather Application** built using **React.js**.  
It allows users to check the **current weather conditions** either by:

- Automatically detecting their **current location**
- Searching by **city name**

The app fetches real-time weather data from the **OpenWeather API** and displays it using a clean, responsive, and visually dynamic UI.

---

## Technologies Used
- **React.js**
  - useState
  - useEffect
- **Axios** – HTTP requests
- **OpenWeather API**
- **Tailwind CSS** – Styling
- **Browser Geolocation API**

---

## Project Structure
```
src/
│
├── assets/
│   ├── sunny.png
│   ├── cloudy.png
│   ├── rainy.png
│   └── snowy.png
│
├── Services/
│   └── ApiServices.js
│
└── Components/
    └── MineWeatherAppComponent.jsx
```

---

## Features

### 1️⃣ Get Weather by Current Location
- On first load, the app requests access to the user's location.
- If permission is granted → fetches weather using latitude & longitude.
- If permission is denied → defaults to **Cairo, Egypt**.


---

### 2️⃣ Search Weather by City Name
- User can enter a city name.
- Pressing **Enter** triggers a new API request.
- Input field is cleared automatically after search.

---

### 3️ Loading State
- A spinner appears while data is being fetched.
- Controlled by setting weather data to `null`.

---

### 4️⃣ Error Handling
- If an invalid city name is entered:
  - A clear error message is shown:
    **“Not Found Name 😒”**
- API response status is checked using:
```js
data.RequestStatus !== 200
```

---

##  Dynamic Weather Handling

### Weather Images
Weather conditions are mapped to images dynamically:

- Clear → Sunny image
- Clouds / Mist / Haze → Cloudy image
- Rain / Drizzle → Rainy image
- Snow → Snowy image

---

### Dynamic Backgrounds
The background gradient changes depending on weather conditions, creating a more immersive experience.

---

## Displayed Weather Information
The app displays:

- 🌡️ Temperature (°C)
- ☁️ Weather Status
- 💧 Humidity
- 🌬️ Wind Speed (km/h)
- 📍 City Name
- 📅 Current Date (formatted)

---

##  Date Formatting
A custom utility function formats the date as:
```
Sunday, 12 January
```

---

## API Service (ApiServices.js)

### fetchCurrentWeatherData()
This function:
- Fetches weather data by city name **or** coordinates
- Handles geolocation logic
- Returns a clean, structured object ready for UI usage
- Handles API errors safely

Returned object example:
```js
{
  Temperature,
  Location,
  windSpeed,
  weatherStatus,
  humidity,
  Date,
  RequestStatus
}
```
---
## Live Demo

You can try the live version of the Weather App here:  
[🌤️ Open Weather App Live Demo](https://react-weather-app-black-nine.vercel.app/)

--- 
<img src="./iPhone-14-Plus-localhost (1).png" width="200" />
<img src="./iPhone-14-Plus-localhost.png" width="200" />
<img src="./Macbook-Air-localhost.png" width="700" />




