import React from "react";
import { StyleSheet, Text, View } from "react-native";
import WeatherIcon from "./WeatherIcon";

interface HourListCardProps {
  time: string;
  weatherCode: number;
  tempMax: number;
  precipitationProb: number;
}

export default function HourListCard({
  time,
  weatherCode,
  tempMax,
  precipitationProb,
}: HourListCardProps) {
  const formattedTime = new Date(time).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <View style={styles.card}>
      <Text style={styles.time}>{formattedTime}</Text>

      <WeatherIcon weatherCode={weatherCode} size="large" />

      <Text style={styles.temp}>{Math.round(tempMax)}°C</Text>
      <Text style={styles.precip}>{precipitationProb}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 80,
    marginHorizontal: 8,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: "rgba(66, 66, 66, 0.589)", // un effet "frosted glass"
    alignItems: "center",
    justifyContent: "space-between",
  },
  time: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 8,
    color: "#fff",
  },
  temp: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 4,
    color: "#fff",
  },
  precip: {
    fontSize: 12,
    color: "#87CEFA", // bleu clair = pluie
    marginTop: 2,
  },
});