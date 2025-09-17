import React from "react";
import { Text, TouchableOpacity } from "react-native";
import { styles } from '../styles/FavoritesButton.styles';

interface AddToFavotritesButtonProps{
    onPress: () => void;
    isDisabled?: boolean;
    isInFavorites?: boolean;
}

export default function AddToFavotritesButton({onPress, isDisabled= false, isInFavorites= false, }:AddToFavotritesButtonProps) {
    return (
      <TouchableOpacity
        style={[
          styles.button,
          isDisabled && styles.disabled,
          isInFavorites && styles.inFavorites,
        ]}
        onPress={onPress}
        disabled={isDisabled}
      >
            <Text style={styles.icon}>{isInFavorites ? "★" : "☆"}</Text>
            <Text style={styles.text}>
                {isInFavorites? 'En favoris': 'Ajouter en favoris'}
            </Text>
      </TouchableOpacity>
    );
}