interface WeatherGiftProps {
  weatherCode: number;
}

const getWeatherGift = (code: number): string => {
  const weatherCodes: { [key: number]: string } = {
    0: require("@/assets/images/soleil.gif"),
    1: require("@/assets/images/cielDegage.gif"),
    2: require("@/assets/images/nuageux.gif"),
    3: require("@/assets/images/couvert.gif"),
    45: require("@/assets/images/brouillard.gif"),
    48: require("@/assets/images/givrant.gif"),
    51: require("@/assets/images/bruine.gif"),
    53: require("@/assets/images/bruineM.gif"),
    55: require("@/assets/images/bruineH.gif"),
    61: require("@/assets/images/rain.gif"),
    63: require("@/assets/images/rainM.gif"),
    65: require("@/assets/images/rainH.gif"),
    71: require("@/assets/images/snowL.gif"),
    73: require("@/assets/images/snowM.gif"),
    75: require("@/assets/images/snowH.gif"),
    95: require("@/assets/images/twister.gif"),
  };
  return weatherCodes[code] || "Conditions inconnues";
};
export default function WeatherGift({weatherCode}: WeatherGiftProps) {
    const fond = getWeatherGift(weatherCode);
    return fond;
}
