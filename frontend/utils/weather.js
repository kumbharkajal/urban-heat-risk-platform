import axios from "axios"

const API_KEY = "ad1117eb5247d2d5250980b3805a21d4"

console.log("API KEY:", API_KEY)

export async function fetchWeather(lat, lon) {
  const response = await axios.get(
    `https://api.openweathermap.org/data/2.5/weather`,
    {
      params: {
        lat,
        lon,
        appid: API_KEY,
        units: "metric"
      }
    }
  )

  const data = response.data

  return {
    temperature: data.main.temp,
    humidity: data.main.humidity,
    wind_speed: data.wind.speed,
    cloud: data.clouds.all,
    feels_like: data.main.feels_like,
    uv_index: 5
  }
}