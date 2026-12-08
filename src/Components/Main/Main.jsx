import { fetchWeather } from "../../servises/service";
import { MainStyled } from "./Main.styled";
import { useState, useEffect } from "react";
import { SearchForm } from "../SearchForm/SearchForm";
import { Card } from "../Card/Card";
import { Details } from "../Details/Details";

export const Main = () => {
  const [cities, setCities] = useState(() => {
  return JSON.parse(localStorage.getItem("cities")) || [];
});
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [weather, setWeather] = useState([]);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState(null);

  useEffect(() => {
    const fetchWeatherList = async () => {
      setIsLoading(true);

      const promises = cities.map(async (city) => {
        const data = await fetchWeather(city);
        return data;
      });

      try {
        const result = await Promise.allSettled(promises);
        // filter result, if response, status "fulfilled", if ok made a [] with data(is value)
        const fulfilled = result
          .filter((item) => item.status === "fulfilled")
          .map((item) => item.value);

        setWeather(fulfilled);

        const rejected = result.some((item) => item.status === "rejected");

if (rejected) {
  setError("Some cities could not be loaded");
}

        //  then add to new massive to setWeather
      } catch (err) {
        setError(err.message);
        console.log(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchWeatherList();
  }, [cities]);

  useEffect(() => {
  localStorage.setItem("cities", JSON.stringify(cities));
}, [cities]);

const handleSubmit = async (query) => {
    if (!query.trim()) return;
    
  setCities((prevCities) => {
    const duplicate = prevCities.some(
      (city) => city.toLowerCase() === query.toLowerCase()
    );

    if (duplicate) return prevCities;

    return [...prevCities, query];
  });
};

  const showDetails = (data) => {
    setSelectedCity(data);
    setIsDetailsOpen(true);
  };

  const closeDetails = () => {
    setIsDetailsOpen(false);
    setSelectedCity(null);
  };

  const deleteCity = (cityName) => {
    setCities((prevCities) => prevCities.filter((city) => city !== cityName));

    if (selectedCity?.name === cityName) {
      closeDetails();
    }
  };

  const currentMonth = new Date().toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const currentDay = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
  });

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
            <p>{currentMonth}</p>
            <p>{currentDay}</p>
          </div>
          <SearchForm onSubmit={handleSubmit} />
        </div>
      </section>

      <section>
        {isLoading && <p>Loading...</p>}
        {error && <p>{error}</p>}
        <ul>
          {weather.length > 0 &&
            weather.map((city) => {

    if (!city) return null;

              return (
                <li key={city.id}>
                  <Card
                    city={city}
                    showDetails={showDetails}
                    deleteCity={deleteCity}
                  />

                  {isDetailsOpen && selectedCity?.id === city.id && (
                      <Details
                        city={selectedCity}
                        closeDetails={closeDetails}
                      />
                    )}
                </li>
              );
            })}
        </ul>
      </section>
    </MainStyled>
  );
};
