
export const Details = ({ city, closeDetails }) => {
    return(
        <div className="details">
            <p>Time: {city.dt}</p>

      <p>Feels like: {city.main.feels_like}°C</p>
      <p>Pressure: {city.main.pressure} hPa</p>
      <p>Humidity: {city.main.humidity}%</p>
      <p>Visibility: {city.visibility} m</p>
      <p>Wind speed: {city.wind.speed} m/s</p>

            <button onClick={closeDetails}> X </button>
        </div>
    )
}
  const showDetails = (data) => {
    setIsDetailsOpen(true);
  }
