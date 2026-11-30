import { fetchWeather } from '../../servises/service';
import { MainStyled } from './Main.styled';
import { useState } from "react";
import {SearchForm} from "../SearchForm/SearchForm";

export const Main = () => {

  const [searchQuary, setSearchQuary] = useState("")
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [weather, setWeather] = useState([])

  const handleSubmit = async (query) => {
    setSearchQuary(query)
    console.log(searchQuary)
    const data = await fetchWeather(searchQuary)
    console.log(data)
    setWeather([...data])
  }
  return (
    <MainStyled>
      <section className="hero">
        <div className="container">
        <h1>Weather dashboard</h1>
        <div>
          <p>
            Create your personal list of favorite cities and always be aware of
            the weather.
          </p>
          <p>Date</p>
          </div>
          <SearchForm onSubmit={handleSubmit} />
        </div>
      </section>
      <section>
        <ul>

          
        {/* {images.length > 0 && <ImageGallery images={images} />} */}

        
          {weather.map((city) => {
            return (<li>
              {city.name}
            </li>)
          })}
        </ul>
      </section>
    </MainStyled>
  );
};
