import React from "react";
import { Text, View } from "react-native";
import WeatherIcon from "./WeatherIcon";
import { styles } from "../styles/DayForecastCard.styles";

interface DayForecastCardProps {
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  sunrise: string;
  sunset: string;
  formatTime(): void;
}

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  if (date.toDateString() === today.toDateString()) {
    return "Aujourd'hui";
  } else if (date.toDateString() === tomorrow.toDateString()) {
    return "Demain";
  } else {
    return date.toLocaleDateString("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  }
};

const formatTime = (isoString: string): string => {
  return new Date(isoString).toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function DayForecastCard({
  date,
  weatherCode,
  tempMax,
  tempMin,
  sunrise,
  sunset,
}: DayForecastCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.date}>{formatDate(date)}</Text>
      <View style={styles.weather}>
        <WeatherIcon weatherCode={weatherCode} size="medium" />
      </View>
      <View style={styles.temperatures}>
        <View style={styles.test}>
          <Text style={styles.tempMax}>Max: {Math.round(tempMax)}°C</Text>
          <Text style={styles.tempMin}>Min: {Math.round(tempMin)}°C</Text>
        </View>
        <View style={styles.test}>
          <Text style={styles.tempMax}>Lever de soleil: {formatTime(sunrise)}</Text>
          <Text style={styles.tempMin}>Coucher de soleil: {formatTime(sunset)}</Text>
        </View>
      </View>
    </View>
  );
}
