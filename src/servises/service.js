import axios from "axios"


const API_KEY = import.meta.env.VITE_API_KEY

export const fetchWeather = (city) => {

        const response =  axios.get('https://api.openweathermap.org/data/2.5/weather', {
        params: {
            q: city,
            appid: API_KEY,
            units: 'metric',
        }
    })
    
    return response.data
}
'https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}&units={metric}'