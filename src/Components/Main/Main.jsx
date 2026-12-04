import { fetchWeather } from "../../servises/service";
import { MainStyled } from "./Main.styled";
import { useState, useEffect } from "react";
import { SearchForm } from "../SearchForm/SearchForm";

export const Main = () => {
  const [cities, setCities] = useState([]);
  const [searchQuary, setSearchQuary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [weather, setWeather] = useState([]);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);


  useEffect(() => {

    const fetchWeatherList = async () => {
    setIsLoading(true);

      const promises = cities.map(async (city) => {
        const data = await fetchWeather(city)
        return data
      } )

    try {
      const result = await Promise.allSettled(promises)
      // filter result, if response, status "fulfilled", if ok made a [] with data(is value)
      const fulfilled = result.filter((item) => item.status === "fulfilled").map((item) => item.value)


      setWeather(fulfilled);

     //  then add to new massive to setWeather
    } catch (err) {
      setError(err.message);
      console.log(err)
    } finally {
      setIsLoading(false);
    }
    }

    fetchWeatherList()
  }, [cities]);


  const handleSubmit = async (query) => {
    console.log(query);
    // filter out duplicate cities and do return
    setCities((prevCities) => [...prevCities, query]);
  };


  return (
    <MainStyled>
      <section className="hero">
        <div className="container">
          <h1>Weather dashboard</h1>
          <div className="hero-info">
            <p>
              Create your personal list of favorite cities and always be aware
              of the weather.
            </p>
            <p>
              {new Date().toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              })}
            </p>
            <p>
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                day: "numeric",
              })}
            </p>
          </div>
          <SearchForm onSubmit={handleSubmit} />
        </div>
      </section>
      <section>
        {isLoading && <p>Loading...</p>}
        {error && <p>{error}</p>}
        <ul>

 //made a city card, in the card, show the name of the city, temperature, weather description, and an icon representing the weather condition.
 // in each card must be button "Details" and delete button, when click on the "Details" button, show detail info about weather, when click on the delete button, remove the city from the list.
         
         {weather.length > 0 &&
            weather.map((city) => {
              return (
                <li key={city.id} className="city-card">
                  <div className="city-info">
                    <h2>{city.name}</h2>

                    {isDetailsOpen && <Details city={city} />}
                    <p>{city.main.temp}°C</p>
                    <p>{city.weather[0].description}</p>
                    <img
                      src={deleteIcon}
                      alt="Delete"
                    />
                  </div>
                </li>
              );
            })}
        </ul>
      </section>
    </MainStyled>
  );
};
