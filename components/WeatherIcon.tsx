import React from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface WeatherIconProps {
  code: number;
  size?: number;
  color?: string;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({ code, size = 24, color = "#607D8B" }) => {
  // Mapeo profesional de códigos WMO a iconos de Material
  if (code === 0) return <MaterialCommunityIcons name="weather-sunny" size={size} color="#FFB300" />;
  if (code >= 1 && code <= 3) return <MaterialCommunityIcons name="weather-partly-cloudy" size={size} color={color} />;
  if (code === 45 || code === 48) return <MaterialCommunityIcons name="weather-fog" size={size} color={color} />;
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return <MaterialCommunityIcons name="weather-rainy" size={size} color={color} />;
  if (code >= 71 && code <= 77) return <MaterialCommunityIcons name="weather-snowy" size={size} color={color} />;
  if (code >= 95 && code <= 99) return <MaterialCommunityIcons name="weather-lightning" size={size} color={color} />;
  return <MaterialCommunityIcons name="weather-cloudy" size={size} color={color} />;
};