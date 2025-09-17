import React from "react";
import { FlatList, ListRenderItem, StyleSheet } from "react-native";
import DayForecastCard from "./DayForescastCard";

interface ForecastItem {
  id: string;
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  sunrise: string;
  sunset: string;
}

interface ForecastListProps {
  forecastData: ForecastItem[];
}

export default function ForecastList({ forecastData }: ForecastListProps) {
  const renderItem: ListRenderItem<ForecastItem> = ({ item }) => (
    <DayForecastCard
      date={item.date}
      weatherCode={item.weatherCode}
      tempMax={item.tempMax}
      tempMin={item.tempMin}
      sunrise={item.sunrise}
      sunset={item.sunset}
    />
  );

  return (
    <FlatList
      data={forecastData}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      style={styles.list}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
});
