import deleteIcon from "../../images/delete.png"


export const Card = ({ city, showDetails, deleteCity }) => {
    return(
        <div>
            <h2>{city.name}</h2>

            <p>Description: {city.weather[0].description}</p>

            <h2>Temperature: {city.main.temp}°C</h2>

            <button onClick={() => showDetails(city)}>
              See more
              </button>

            <img src={deleteIcon} alt="Delete" onClick={() => deleteCity(city.name)} />
        </div>
    )
}