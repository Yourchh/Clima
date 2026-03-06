import React from 'react';
import { View, Text, StyleSheet, FlatList, useWindowDimensions } from 'react-native';
import { WeatherIcon } from './WeatherIcon';

interface ForecastItem {
  time: string;
  temp: number;
  code: number;
}

export const ForecastScroll = ({ forecast }: { forecast: ForecastItem[] }) => {
  const { width } = useWindowDimensions();
  const cardWidth = width * 0.22; // Layout adaptativo exacto

  return (
    <View style={styles.container}>
      <Text style={styles.title}>PRONÓSTICO POR HORA</Text>
      <FlatList
        data={forecast}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20 }}
        keyExtractor={(item) => item.time}
        renderItem={({ item }) => (
          <View style={[styles.card, { width: cardWidth }]}>
            <Text style={styles.cardTime}>{item.time}</Text>
            <WeatherIcon code={item.code} size={28} />
            <Text style={styles.cardTemp}>{Math.round(item.temp)}°</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginTop: 20 },
  title: { fontSize: 12, fontWeight: '700', color: '#888', marginLeft: 20, marginBottom: 10 },
  card: { backgroundColor: '#fff', borderRadius: 20, padding: 15, marginRight: 12, alignItems: 'center', elevation: 3 },
  cardTime: { fontSize: 13, color: '#666', marginBottom: 5 },
  cardTemp: { fontSize: 18, fontWeight: 'bold' }
});