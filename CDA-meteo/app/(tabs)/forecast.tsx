import Container from "@/components/ui/Container";
import LoadingState from "@/components/ui/LoadingState";
import ForecastHeader from "@/components/weather/ForecastHeader";
import ForecastList from "@/components/weather/ForecastList";
import { useWeather } from "@/context/WeatherContext";
import React, { useMemo } from "react";

const fond = require("../../assets/images/guildposterizzet.webp");

export default function ForecastScreen() {
  const { weatherData, cityName, isLoading } = useWeather();

  const forecastData = useMemo(() => {
    if (!weatherData?.daily) {
      return [];
    }
    return weatherData.daily.time.map((date, index) => ({
      id: date,
      date,
      weatherCode: weatherData.daily!.weathercode[index],
      tempMax: weatherData.daily!.temperature_2m_max[index],
      tempMin: weatherData.daily!.temperature_2m_min[index],
      sunrise: String(weatherData.daily!.sunrise[index]),
      sunset: String(weatherData.daily!.sunset[index]),
    }));
  }, [weatherData]);

  if (isLoading) {
    return (
      <Container backgroundImage={fond}>
        <LoadingState message="Chargement des prévisions..." />
      </Container>
    );
  }

  if (!weatherData?.daily || forecastData.length === 0) {
    <Container backgroundImage={fond}>
      <LoadingState message="Aucune donnée de prévision disponible." />
    </Container>;
  }

  return (
    <Container backgroundImage={fond}>
      <ForecastHeader cityName={cityName || "ville inconnue"} />
      <ForecastList forecastData={forecastData} />
    </Container>
  );
}
