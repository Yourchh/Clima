# Clima

Esta es una aplicación de clima desarrollada en React Native utilizando Expo que permite visualizar el clima actual y el pronóstico.

## Características

- 📍 Seguimiento de ubicación en tiempo real.
- 🎨 Diseño moderno con degradados y animaciones fluidas.
- 📱 Soporte multiplataforma (iOS y Android).
- ☀️ Visualización detallada del clima actual y pronóstico futuro.

## Tecnologías Utilizadas

- **[React Native](https://reactnative.dev/)**
- **[Expo](https://expo.dev/)**
- **TypeScript**: Para un desarrollo más robusto.
- **Reanimated**: Para animaciones de alto rendimiento.
- **Lucide React Native**: Biblioteca de iconos moderna y ligera.
- **Expo Location**: Geolocation API para obtener la ubicación del dispositivo.
- **Expo Linear Gradient**: Para fondos degradados estéticos.

## Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:
- [Node.js](https://nodejs.org/) (Versión LTS recomendada)
- [npm](https://www.npmjs.com/) o [Yarn](https://yarnpkg.com/)
- Un simulador (iOS/Android) o la app [Expo Go](https://expo.dev/client) en tu dispositivo físico.

## Instalación

1. Clona el repositorio:
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd Clima
   ```

2. Instala las dependencias:
   ```bash
   npm install
   # o si usas yarn
   yarn install
   ```

## Ejecución

Para iniciar el servidor de desarrollo:

```bash
npm start
# o
npx expo start
```

### Ejecutar en Android

```bash
npm run android
```

### Ejecutar en iOS

```bash
npm run ios
```

## Estructura del Proyecto

- `/components`: Componentes reutilizables de la UI (CurrentWeather, ForecastScroll, WeatherIcon).
- `/assets`: Imágenes y recursos estáticos.
- `App.tsx`: Punto de entrada principal de la aplicación.
- `app.json`: Configuración de Expo.
