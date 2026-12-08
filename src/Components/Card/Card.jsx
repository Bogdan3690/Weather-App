import deleteIcon from "../../images/delete.png"
import { WeatherCard } from './Card.styled'


export const Card = ({ city, showDetails, deleteCity }) => {
    return(
        <WeatherCard>
            <h2>{city.name}</h2>

            <p>Description: {city.weather[0].description}</p>

            <h2>Temperature: {city.main.temp}°C</h2>

            <button onClick={() => showDetails(city)}>
              See more
              </button>

            <img src={deleteIcon} alt="Delete" onClick={() => deleteCity(city.name)} />
        </WeatherCard>
    )
}