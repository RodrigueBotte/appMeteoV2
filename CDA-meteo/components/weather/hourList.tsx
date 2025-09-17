import React from "react";
import { FlatList, ListRenderItem, StyleSheet } from "react-native";
import HourListCard from "./HourListCard";

interface HourListItem {
  id: string;
  time: string;
  weatherCode: number;
  tempMax: number;
  precipitationProb: number;
}

interface HourListPros {
  hourListData: HourListItem[];
}

export default function HourList({ hourListData }: HourListPros) {
  const renderItem: ListRenderItem<HourListItem> = ({ item }) => {
    return(<HourListCard
      time={item.time}
      weatherCode={item.weatherCode}
      tempMax={item.tempMax}
      precipitationProb={item.precipitationProb}
    />)
  };

  return (
    <FlatList
      data={hourListData}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      style={styles.list}
      horizontal
      showsHorizontalScrollIndicator={false}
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
