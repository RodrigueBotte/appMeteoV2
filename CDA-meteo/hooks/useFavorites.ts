import { useWeather } from "@/context/WeatherContext";
import { useCallback } from "react";
import { FavoriteCity } from "./types/weather";

export function useFavorites() {
    const {
        favorites,
        addToFavorites,
        removeFromFavorites,
        loadFavorites,
        currentLocation,
        cityName,
        setError
    } = useWeather();

    const handleAddCurrentLocation = useCallback(async () => {
        if (!currentLocation || !cityName) {
            setError('Aucune ville selectionnée')
            return false;
        }

        const exists = favorites.some(city =>
            Math.abs(city.latitude - currentLocation.latitude) < 0.01 && Math.abs(city.longitude - currentLocation.longitude) < 0.01
        );

        if (exists) {
            setError('Cette ville est déjà dans vos favoris')
            return false;
        }

        const newFavorite: FavoriteCity = {
            id: Date.now().toString(),
            name: cityName,
            latitude: currentLocation.latitude,
            longitude: currentLocation.longitude,
            addedAt: Date.now(),
        }

        try {
            await addToFavorites(newFavorite);
            setError('Ville ajoutée aux favoris');
            setTimeout(() => setError(null), 2000)
            return true;
        } catch (error) {
            setError('Impossible d\'ajouter aux favoris');
            return false;
        }
    }, [currentLocation, cityName, favorites, addToFavorites, setError]);

    const handleRemoveFavorite = useCallback(async (cityId: string) => {
        try {
            await removeFromFavorites(cityId);
            return true;
        } catch (error) {
            setError('Impossible de supprimer le favoris');
            return false
        }
    }, [removeFromFavorites, setError]);

    const isCurrentLocationInFavorites = useCallback(() => {
        if (!currentLocation) {
            return false
        }
        return favorites.some(
            (city) =>
                Math.abs(city.latitude - currentLocation.latitude) < 0.01 &&
                Math.abs(city.longitude - currentLocation.longitude) < 0.01
        );
    }, [currentLocation, favorites]);

    return {
        favorites,
        addCurrentLocation: handleAddCurrentLocation,
        removeFavorite: handleRemoveFavorite,
        loadFavorites,
        isCurrentLocationInFavorites: isCurrentLocationInFavorites(),
    }
}