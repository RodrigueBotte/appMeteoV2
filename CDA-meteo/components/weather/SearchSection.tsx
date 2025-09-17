import { useGeocode } from "@/hooks/useGeocode";
import { LocationResult, useLocation } from "@/hooks/useLocation";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import CitySearchInput from "../forms/CitySearchInput";
import LocationButton from "../forms/LocationButton";

interface SearchSectionProps {
  onLocationFound: (location: LocationResult, cityName: string) => void;
  onError: (error: string) => void;
}

export default function SearchSection({
  onLocationFound,
  onError,
}: SearchSectionProps) {
  const [searchText, setSearchText] = useState("");
  const { getCurrentLocation, isLoading: locationLoading } = useLocation();
  const { searchCity, isLoading: searchLoading } = useGeocode();

  const isLoading = locationLoading || searchLoading;

  const handleSearch = async () => {
    if (!searchText.trim()) {
      onError("Veillez saisir un nom de ville");
      return;
    }
    try {
      const cityResult = await searchCity(searchText);
      if (cityResult) {
        const location: LocationResult = {
          latitude: cityResult.latitude,
          longitude: cityResult.longitude,
        };
        onLocationFound(location, `${cityResult.name}, ${cityResult.country}`);
        setSearchText("");
      } else {
        onError("Ville non trouvée, vérifiez l'ortigraphe.");
      }
    } catch (error) {
      console.error("Erreur de rechercher: ", error);
      onError("Erreur lors de la recherche, Réessayez.");
    }
  };

  const HandleLocationPress = async () => {
    try {
      const location = await getCurrentLocation();
      if (location) {
        onLocationFound(location, "Ma position");
      } else {
        onError("Impossible dobtenir la position.");
      }
    } catch (error) {
      console.error("Erreur de geolocalisation: ", error);
      onError("Errueur lors de la geolocalisation");
    }
  };

  return (
    <View style={styles.container}>
      <CitySearchInput
        value={searchText}
        onValueChange={setSearchText}
        onSearch={handleSearch}
        isLoading={isLoading}
          />
          <LocationButton onPress={HandleLocationPress} isLoading={locationLoading} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
});