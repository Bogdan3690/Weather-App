import { fetchWeather } from "../../servises/service";
import { MainStyled } from "./Main.styled";
import { useState } from "react";
import { SearchForm } from "../SearchForm/SearchForm";

export const Main = () => {
  const [searchQuary, setSearchQuary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [weather, setWeather] = useState([]);

  const handleSubmit = async (query) => {
    setSearchQuary(query);
    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchWeather(query);

      console.log(searchQuary);
      console.log(data);

      setWeather([...data]);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <MainStyled>
      <section className="hero">
        <div className="container">
          <h1>Weather dashboard</h1>
          <div clsassName="hero-info">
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
          {weather.length > 0 &&
            weather.map((city) => {
              return <li key={city.id}>{city.name}</li>;
            })}
        </ul>
      </section>
    </MainStyled>
  );
};
