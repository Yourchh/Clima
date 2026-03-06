import React, { useEffect, useState } from 'react';
import { StyleSheet, ActivityIndicator, View } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';
import { CurrentWeather } from './components/CurrentWeather';
import { ForecastScroll } from './components/ForecastScroll';

export default function App() {
  const [weatherData, setWeatherData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      let lat = 19.4833, lon = -104.6333; // La Huerta, Jalisco

      if (status === 'granted') {
        try {
          let location = await Location.getCurrentPositionAsync({});
          lat = location.coords.latitude; lon = location.coords.longitude;
        } catch (error) {
          console.error("Error de ubicación, usando La Huerta:", error);
        }
      }

      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&hourly=temperature_2m,weather_code&timezone=auto`;
      try {
        const response = await fetch(url);
        const data = await response.json();
        const forecast = data.hourly.time.slice(0, 12).map((time: string, index: number) => ({
          time: new Date(time).getHours() + ':00',
          temp: data.hourly.temperature_2m[index],
          code: data.hourly.weather_code[index]
        }));
        setWeatherData({ current: data.current, forecast });
      } catch (error) {
        console.error("Error API:", error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return (
    <View style={styles.loader}><ActivityIndicator size="large" color="#2196F3" /></View>
  );

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <LinearGradient colors={['#E0F7FA', '#F5F5F5']} style={{ flex: 1 }}>
          <SafeAreaView style={styles.container}>
            <CurrentWeather 
              temperature={weatherData.current.temperature_2m} 
              weatherCode={weatherData.current.weather_code}
              city="La Huerta" 
            />
            <ForecastScroll forecast={weatherData.forecast} />
          </SafeAreaView>
        </LinearGradient>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#E0F7FA' }
});