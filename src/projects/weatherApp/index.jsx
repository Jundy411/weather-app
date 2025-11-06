import { useState, useEffect } from "react";
import SearchForm from "./search";
import background from "../../assets/background.jpg";



const Weather = () => {
  const [weather, setWeather] = useState(null);
  const [search, setSearch] = useState("");

  const fetchWeather = async (params) => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${params}&appid=f321002d5972e87705d4ac257ea610a6`
      );
      const data = await response.json();
      console.log(data)
      setWeather(data);
    } catch (e) {
      console.log(e);
    } finally {
      console.log("success");
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchWeather(search);
    setSearch("")
  };

  const handleKeyPress = (e) => {
    if(event.key === "Enter"){
      e.preventDefault();
      fetchWeather(search)
      setSearch("")
    }
  }

  const fahToCel = (f) => {
    let cel = ((f - 32) * 5) / 9;
    let result = cel / 4.5 
    return Math.round(result);
  };

  useEffect((f) => {
    fetchWeather("jakarta");
    fahToCel(f);
  }, []);

  function getCurrentDate() {
    return new Date().toLocaleDateString("id-ID", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }

  const backgroundImage = {
    backgroundImage: `url(${background})`,
    height: "100vh",
    width: "100%",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
  };

  return (
    <>
      <div style={backgroundImage}>
        <SearchForm
          search={search}
          setSearch={setSearch}
          handleSearch={handleSearch}
          keyPress={handleKeyPress}
          // sunny, rainy, windy, stormy, and cloudy
        />
        <div className=" flex justify-center items-center">
          <div className=" bg-white bg-opacity-30 p-3 rounded-xl">
            <div className=" text-center">
              <h4 className=" text-white font-semibold text-3xl">
                {weather?.weather[0].main}
              </h4>
              <h1 className=" text-white font-semibold text-7xl flex items-start justify-center">
                {fahToCel(weather?.main?.temp)}
                <span className=" text-[50px]">&deg;c</span>
              </h1>
              <h3 className=" text-white text-2xl font-semibold">
                {weather?.name}
              </h3>
              <h3 className=" text-white text-md">{getCurrentDate()}</h3>
              <div className=" flex justify-center items-center gap-5 mt-5">
                <div className=" text-white">
                  <h1 className=" font-semibold text-xl">
                    {weather?.wind?.speed} km/h
                  </h1>
                  <h3>Wind</h3>
                </div>
                <div className=" w-[1px] h-10 bg-white"></div>
                <div className=" text-white">
                  <h1 className=" font-semibold text-xl">
                    {weather?.main?.humidity}%
                  </h1>
                  <h3>Humidity</h3>
                </div>
                <div className=" w-[1px] h-10 bg-white"></div>
                <div className=" text-white">
                  <h1 className=" font-semibold text-xl">
                    {weather?.main?.pressure} hPa
                  </h1>
                  <h3>Pressure</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Weather;
