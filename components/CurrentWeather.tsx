import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { WeatherIcon } from './WeatherIcon';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';

interface CurrentWeatherProps {
  temperature: number;
  weatherCode: number;
  city: string;
}

export const CurrentWeather = ({ temperature, weatherCode, city }: CurrentWeatherProps) => {
  const scale = useSharedValue(1);

  const tap = Gesture.Tap()
    .onBegin(() => { scale.value = withSpring(1.2); })
    .onFinalize(() => { scale.value = withSpring(1); });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <GestureDetector gesture={tap}>
      <View style={styles.container}>
        <Text style={styles.city}>{city}</Text>
        <Animated.View style={animatedStyle}>
          <WeatherIcon code={weatherCode} size={120} />
        </Animated.View>
        <Text style={styles.temp}>{Math.round(temperature)}°</Text>
      </View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', marginVertical: 30 },
  city: { fontSize: 32, fontWeight: '300', color: '#1a1a1a' },
  temp: { fontSize: 100, fontWeight: '100', color: '#000' },
});