# ASE Practical No. 7

## Title
Fetch data from a public REST API and display it in a list using FlatList (Pune Weather API).

---

## Aim
To develop a React Native application that fetches live weather data for Pune from a public REST API and displays the retrieved weather parameters in a list using the `FlatList` component, keeping a 2-second loading screen.

---

## Objectives
1. To understand the concept of REST APIs and JSON data format.
2. To learn how to fetch data from an external REST API using `fetch()`.
3. To display dynamic weather parameters using the `FlatList` component.
4. To handle loading states (`ActivityIndicator`) with an enforced 2-second display for smooth UX.
5. To understand `useState` and `useEffect` for API state management.

---

## Theory

### 1. REST API
- **Endpoint Used:** Open-Meteo REST API
  `https://api.open-meteo.com/v1/forecast?latitude=18.5204&longitude=73.8567&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&timezone=Asia/Kolkata`
- Returns real-time weather information for Pune (Latitude: 18.52°N, Longitude: 73.85°E) in JSON format.

### 2. Enforced 2-Second Loading Screen
To show the loading state clearly:
```javascript
const startTime = Date.now();
// ... fetch data ...
const elapsed = Date.now() - startTime;
if (elapsed < 2000) {
  await new Promise((resolve) => setTimeout(resolve, 2000 - elapsed));
}
```

### 3. FlatList Component
`FlatList` renders each weather attribute (Condition, Temperature, Humidity, Wind Speed, etc.) in a styled card:
```jsx
<FlatList
  data={weatherItems}
  renderItem={renderItem}
  keyExtractor={(item) => item.id}
  ListHeaderComponent={renderListHeader}
/>
```

---

## Expected Output

### Initial Screen (Displayed for 2 seconds):
```text
[ActivityIndicator Spinner]
Fetching Pune Weather...
Loading data from REST API (2s delay)
```

### Loaded Screen:
```text
Pune Weather
Live REST API Data (Open-Meteo)

[Pune, Maharashtra - 24.8°C Hero Card]

Weather Parameters (FlatList):
- Condition: Mainly Clear / Partly Cloudy ⛅
- Temperature: 24.8 °C
- Feels Like: 28.7 °C
- Relative Humidity: 77 %
- Wind Speed: 0.9 km/h
- Precipitation: 0 mm
- City & Coordinates: Pune (Lat: 18.52°N, Lon: 73.85°E)
```
Pull-down to refresh is also supported and shows the 2-second loading animation again.


---

## Expected Output

### Initial State:
```text
Loading data...
[ActivityIndicator Spinner]
```

### Successful Retrieval:
```text
Posts from REST API
1. sunt aut facere repellat provident occaecati...
Lorem ipsum-style sample post content...

2. qui est esse...
Sample post content...
```
Scrollable list of 100 posts with pull-to-refresh support.

---

## How to Run

1. Navigate to the project directory:
   ```bash
   cd ase_practical_7
   ```

2. Start the development server:
   ```bash
   npx expo start
   ```

3. Scan the QR code using the **Expo Go** mobile app or press `w` (Web) / `a` (Android Emulator).



